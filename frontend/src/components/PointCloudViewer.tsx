import { useEffect, useRef, useState } from 'react';
import { ArrowsClockwise, Cube, Plus, Minus, HandGrabbing } from '@phosphor-icons/react';

interface PointCloudData {
  count: number;
  scale: number;
  points: number[];
}

type ColorMode = 'laser' | 'mba';

export default function PointCloudViewer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointsRef = useRef<Float32Array | null>(null);
  const yRangeRef = useRef<{ min: number; max: number }>({ min: -1, max: 1 });

  const [pointCount, setPointCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [colorMode, setColorMode] = useState<ColorMode>('laser');
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Camera state in refs for 60fps loop
  const rotYRef = useRef<number>(0.65);
  const rotXRef = useRef<number>(0.42);
  const zoomRef = useRef<number>(1.15);
  const autoRotateRef = useRef<boolean>(true);
  const dragStartRef = useRef<{ x: number; y: number; rotY: number; rotX: number } | null>(null);
  const colorModeRef = useRef<ColorMode>(colorMode);

  useEffect(() => {
    colorModeRef.current = colorMode;
  }, [colorMode]);

  // Load point cloud JSON once
  useEffect(() => {
    let cancelled = false;
    fetch('/media/grosseto-pointcloud.json')
      .then((res) => res.json())
      .then((data: PointCloudData) => {
        if (cancelled) return;
        const scale = data.scale || 1000;
        const arr = new Float32Array(data.points.length);
        let minY = Infinity;
        let maxY = -Infinity;
        for (let i = 0; i < data.points.length; i += 3) {
          const x = data.points[i] / scale;
          const y = data.points[i + 1] / scale;
          const z = data.points[i + 2] / scale;
          arr[i] = x;
          arr[i + 1] = y;
          arr[i + 2] = z;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
        pointsRef.current = arr;
        yRangeRef.current = { min: minY, max: maxY === minY ? minY + 1 : maxY };
        setPointCount(data.count);
        setIsLoading(false);
      })
      .catch(() => {
        if (!cancelled) setIsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // 60fps render loop
  useEffect(() => {
    let animId = 0;

    const getColor = (t: number, depthAlpha: number, mode: ColorMode) => {
      const clamped = Math.max(0, Math.min(1, t));
      if (mode === 'mba') {
        if (clamped > 0.78) {
          return `rgba(245, 196, 0, ${Math.min(1, depthAlpha * 1.05)})`;
        }
        const r = Math.round(135 + clamped * 110);
        const g = Math.round(165 + clamped * 85);
        const b = Math.round(210 + clamped * 45);
        return `rgba(${r}, ${g}, ${b}, ${depthAlpha})`;
      }

      // Laser / Elevation heatmap (CloudCompare / Leica Cyclone style)
      let r = 0, g = 0, b = 0;
      if (clamped < 0.33) {
        const k = clamped / 0.33;
        r = Math.round(35 + k * 25);
        g = Math.round(115 + k * 105);
        b = Math.round(220 + k * 25);
      } else if (clamped < 0.68) {
        const k = (clamped - 0.33) / 0.35;
        r = Math.round(60 + k * 145);
        g = Math.round(220 + k * 10);
        b = Math.round(245 - k * 155);
      } else {
        const k = (clamped - 0.68) / 0.32;
        r = Math.round(205 + k * 45);
        g = Math.round(230 - k * 34);
        b = Math.round(90 - k * 90);
      }
      return `rgba(${r}, ${g}, ${b}, ${depthAlpha})`;
    };

    const render = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      const pts = pointsRef.current;

      if (canvas && container) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const width = container.clientWidth;
        const height = container.clientHeight;
        if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
          canvas.width = Math.floor(width * dpr);
          canvas.height = Math.floor(height * dpr);
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          // Deep architectural navy background
          ctx.fillStyle = '#0f1b33';
          ctx.fillRect(0, 0, width, height);

          // Subtle technical crosshair grid
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
          ctx.lineWidth = 1;
          const step = 48;
          for (let x = step; x < width; x += step) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
          }
          for (let y = step; y < height; y += step) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
          }

          if (pts && pts.length > 0) {
            if (autoRotateRef.current && !dragStartRef.current) {
              rotYRef.current += 0.0032;
            }

            const cosY = Math.cos(rotYRef.current);
            const sinY = Math.sin(rotYRef.current);
            const cosX = Math.cos(rotXRef.current);
            const sinX = Math.sin(rotXRef.current);

            const cx = width / 2;
            const cy = height / 2 + 12;
            const fov = Math.min(width, height) * 0.76 * zoomRef.current;
            const camDist = 2.95;

            const { min: minY, max: maxY } = yRangeRef.current;
            const ySpan = maxY - minY || 1;
            const mode = colorModeRef.current;

            for (let i = 0; i < pts.length; i += 3) {
              const x0 = pts[i];
              const y0 = pts[i + 1];
              const z0 = pts[i + 2];

              // Rotate around Y
              const x1 = x0 * cosY - z0 * sinY;
              const z1 = x0 * sinY + z0 * cosY;

              // Rotate around X
              const y2 = y0 * cosX - z1 * sinX;
              const z2 = y0 * sinX + z1 * cosX;

              const depth = camDist + z2;
              if (depth <= 0.25) continue;

              const proj = fov / depth;
              const sx = cx + x1 * proj;
              const sy = cy - y2 * proj;

              if (sx < -4 || sx > width + 4 || sy < -4 || sy > height + 4) continue;

              const t = (y0 - minY) / ySpan;
              const alpha = Math.max(0.28, Math.min(0.95, 1.35 - depth * 0.22));
              const ptSize = depth < 2.3 ? 1.85 : 1.35;

              ctx.fillStyle = getColor(t, alpha, mode);
              ctx.fillRect(sx, sy, ptSize, ptSize);
            }
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    autoRotateRef.current = false;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rotY: rotYRef.current,
      rotX: rotXRef.current,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    rotYRef.current = dragStartRef.current.rotY + dx * 0.007;
    rotXRef.current = Math.max(-1.1, Math.min(1.25, dragStartRef.current.rotX + dy * 0.007));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const handleReset = () => {
    rotYRef.current = 0.65;
    rotXRef.current = 0.42;
    zoomRef.current = 1.15;
    autoRotateRef.current = true;
  };

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        className="relative w-full h-[360px] sm:h-[460px] md:h-[520px] rounded-[2px] overflow-hidden border border-[#1B2A4A]/20 bg-[#0f1b33] shadow-sm select-none"
      >
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`w-full h-full block touch-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        />

        {/* Loading overlay */}
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0f1b33] text-white/80 gap-2">
            <Cube size={28} className="animate-pulse text-[#F5C400]" />
            <span className="text-xs uppercase tracking-[0.2em]">Caricamento nuvola di punti 3D...</span>
          </div>
        )}

        {/* Top-left Technical HUD */}
        <div className="absolute top-3.5 left-3.5 sm:top-5 sm:left-5 pointer-events-none flex flex-col gap-1">
          <div className="inline-flex items-center gap-2 bg-[#1B2A4A]/85 backdrop-blur-xs border border-white/15 px-3 py-1.5 rounded-[2px]">
            <span className="w-2 h-2 rounded-full bg-[#F5C400] animate-pulse" />
            <span className="text-white text-[11px] font-semibold uppercase tracking-[0.18em]">
              ANTEPRIMA NUVOLA DI PUNTI 3D
            </span>
          </div>
          {pointCount > 0 && (
            <span className="text-white/60 text-[11px] font-medium tracking-[0.12em] uppercase pl-1 tabular-nums">
              {pointCount.toLocaleString('it-IT')} PUNTI CAMPIONATI · RILIEVO INTERATTIVO
            </span>
          )}
        </div>

        {/* Top-right Color Mode Switch */}
        <div className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 flex items-center gap-1.5 bg-[#1B2A4A]/85 backdrop-blur-xs border border-white/15 p-1 rounded-[2px]">
          <button
            type="button"
            onClick={() => setColorMode('laser')}
            className={`px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] rounded-[2px] transition-colors cursor-pointer ${
              colorMode === 'laser' ? 'bg-[#F5C400] text-[#1B2A4A]' : 'text-white/75 hover:text-white'
            }`}
          >
            QUOTA LASER
          </button>
          <button
            type="button"
            onClick={() => setColorMode('mba')}
            className={`px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] rounded-[2px] transition-colors cursor-pointer ${
              colorMode === 'mba' ? 'bg-[#F5C400] text-[#1B2A4A]' : 'text-white/75 hover:text-white'
            }`}
          >
            BLUEPRINT
          </button>
        </div>

        {/* Bottom-left Interaction Hint */}
        <div className="absolute bottom-3.5 left-3.5 sm:bottom-5 sm:left-5 pointer-events-none hidden sm:flex items-center gap-2 text-white/65 text-[11px] uppercase tracking-[0.16em]">
          <HandGrabbing size={15} className="text-[#F5C400]" />
          <span>Trascina per ruotare il modello 3D</span>
        </div>

        {/* Bottom-right Zoom & Reset Controls */}
        <div className="absolute bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => { zoomRef.current = Math.min(2.4, zoomRef.current + 0.2); }}
            className="w-9 h-9 bg-[#1B2A4A]/90 hover:bg-[#F5C400] text-white hover:text-[#1B2A4A] border border-white/15 rounded-[2px] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Zoom avanti"
            title="Zoom avanti"
          >
            <Plus size={16} weight="bold" />
          </button>
          <button
            type="button"
            onClick={() => { zoomRef.current = Math.max(0.65, zoomRef.current - 0.2); }}
            className="w-9 h-9 bg-[#1B2A4A]/90 hover:bg-[#F5C400] text-white hover:text-[#1B2A4A] border border-white/15 rounded-[2px] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Zoom indietro"
            title="Zoom indietro"
          >
            <Minus size={16} weight="bold" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="w-9 h-9 bg-[#1B2A4A]/90 hover:bg-[#F5C400] text-white hover:text-[#1B2A4A] border border-white/15 rounded-[2px] flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Ripristina vista"
            title="Ripristina vista"
          >
            <ArrowsClockwise size={16} weight="bold" />
          </button>
        </div>
      </div>
    </div>
  );
}
