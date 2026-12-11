import { useEffect, useRef } from 'react';

export default function PointCloudViewer() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointsRef = useRef<Float32Array | null>(null);
  const yRangeRef = useRef<{ min: number; max: number }>({ min: -1, max: 1 });

  useEffect(() => {
    let cancelled = false;
    fetch('/media/grosseto-pointcloud.bin?v=2', { cache: 'no-cache' })
      .then((res) => res.arrayBuffer())
      .then((buffer) => {
        if (cancelled) return;
        const int16 = new Int16Array(buffer);
        const arr = new Float32Array(int16.length);
        let minY = Infinity;
        let maxY = -Infinity;
        for (let i = 0; i < int16.length; i += 3) {
          const x = int16[i] / 10000;
          const y = int16[i + 1] / 10000;
          const z = int16[i + 2] / 10000;
          arr[i] = x;
          arr[i + 1] = y;
          arr[i + 2] = z;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
        pointsRef.current = arr;
        yRangeRef.current = { min: minY, max: maxY === minY ? minY + 1 : maxY };
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let animId = 0;
    let angleY = 0.55;
    let scanPhase = 0;
    const angleX = -0.45;
    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);

    const render = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      const pts = pointsRef.current;

      if (canvas && container) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cssW = container.clientWidth;
        const cssH = container.clientHeight;
        const w = Math.max(1, Math.floor(cssW * dpr));
        const h = Math.max(1, Math.floor(cssH * dpr));

        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          // Pure white background via fast ImageData buffer
          const imgData = ctx.createImageData(w, h);
          const data = imgData.data;
          data.fill(255);

          if (pts && pts.length > 0) {
            angleY += 0.0026;
            scanPhase += 0.011;

            const cosY = Math.cos(angleY);
            const sinY = Math.sin(angleY);

            const cx = w * 0.5;
            const cy = h * 0.52;
            const fov = Math.min(w, h) * 1.12;
            const camDist = 2.2;

            const { min: minY, max: maxY } = yRangeRef.current;
            const ySpan = maxY - minY || 1;
            const scanY = minY + ((Math.sin(scanPhase) + 1) * 0.5) * ySpan;
            const dotSize = dpr >= 1.5 ? 2 : 1;

            for (let i = 0; i < pts.length; i += 3) {
              const x0 = pts[i];
              const y0 = pts[i + 1];
              const z0 = pts[i + 2];

              const x1 = x0 * cosY - z0 * sinY;
              const z1 = x0 * sinY + z0 * cosY;

              const y2 = y0 * cosX - z1 * sinX;
              const z2 = y0 * sinX + z1 * cosX;

              const depth = camDist + z2;
              if (depth <= 0.3) continue;

              const proj = fov / depth;
              const sx = (cx + x1 * proj) | 0;
              const sy = (cy - y2 * proj) | 0;

              if (sx < 1 || sx >= w - 2 || sy < 1 || sy >= h - 2) continue;

              const t = (y0 - minY) / ySpan;
              const depthFade = Math.max(0.25, Math.min(1, 1.45 - depth * 0.35));

              // Subtle golden laser scan band sweeping vertically through the point cloud
              const distToScan = Math.abs(y0 - scanY);
              let r: number, g: number, b: number;

              if (distToScan < 0.032) {
                // MBA Gold laser scan highlight (#F5C400)
                r = 245;
                g = 196;
                b = 0;
              } else {
                // Architectural Navy (#1B2A4A) to Slate Blue based on elevation & depth
                const baseR = 27 + t * 38;
                const baseG = 42 + t * 62;
                const baseB = 74 + t * 88;
                // Blend toward white for far points (aerial perspective)
                r = (255 - (255 - baseR) * depthFade) | 0;
                g = (255 - (255 - baseG) * depthFade) | 0;
                b = (255 - (255 - baseB) * depthFade) | 0;
              }

              for (let dy = 0; dy < dotSize; dy++) {
                const rowOffset = (sy + dy) * w;
                for (let dx = 0; dx < dotSize; dx++) {
                  const idx = (rowOffset + sx + dx) * 4;
                  data[idx] = r;
                  data[idx + 1] = g;
                  data[idx + 2] = b;
                  data[idx + 3] = 255;
                }
              }
            }
          }

          ctx.putImageData(imgData, 0, 0);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[320px] sm:h-[420px] md:h-[480px] bg-white overflow-hidden select-none pointer-events-none"
      aria-label="Nuvola di punti 3D animata del rilievo architettonico"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
