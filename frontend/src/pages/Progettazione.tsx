import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HouseLine,
  Lightning,
  Wheelchair,
  ArrowsClockwise,
  Leaf,
  CaretRight,
  Article,
  Desktop,
  Bank
} from '@phosphor-icons/react';

// ─── GRAFICO ANIMATO 1: DIAGRAMMA DI VENN IDENTICO AL MOCKUP ─────────────────
function AnimatedVennDiagram() {
  const [hovered, setHovered] = useState<'arch' | 'struct' | 'sys' | 'core' | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  // Geometria precisa 3 cerchi simmetrici
  // R = raggio cerchi, D = distanza dal centro (140, 130)
  const cx = 140;
  const cy = 130;
  const R = 64;
  const d = 34; // offset radiale

  // Cerchio 1 (Top): Architettura
  const c1 = { x: cx, y: cy - d };
  // Cerchio 2 (Bottom-Left): Strutture (angolo 210° -> -30° sotto asse X negativo)
  const c2 = { x: cx - d * 0.866, y: cy + d * 0.5 };
  // Cerchio 3 (Bottom-Right): Impianti (angolo 330° -> -30° sotto asse X positivo)
  const c3 = { x: cx + d * 0.866, y: cy + d * 0.5 };

  return (
    <div ref={ref} className="flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16">
      {/* SVG dei 3 Cerchi con Intersezione Aurea Esatta */}
      <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[390px] flex-shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 280 260" className="w-full h-full overflow-visible">
          <defs>
            {/* Maschera di ritaglio per l'intersezione aurea dei 3 cerchi */}
            <clipPath id="clipC1">
              <circle cx={c1.x} cy={c1.y} r={R} />
            </clipPath>
            <clipPath id="clipC2">
              <circle cx={c2.x} cy={c2.y} r={R} />
            </clipPath>
            <clipPath id="clipC3">
              <circle cx={c3.x} cy={c3.y} r={R} />
            </clipPath>
          </defs>

          {/* Sfondo Intersezione Centrale Riempita in ORO (Progetto Coordinato) */}
          <g clipPath="url(#clipC1)">
            <g clipPath="url(#clipC2)">
              <motion.circle
                cx={c3.x}
                cy={c3.y}
                r={R}
                fill="#F5C400"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? {
                  opacity: hovered === 'core' ? 1 : 0.92,
                  scale: hovered === 'core' ? 1.05 : 1
                } : {}}
                transition={{ duration: 0.5 }}
                className="cursor-pointer transition-all"
                onMouseEnter={() => setHovered('core')}
                onMouseLeave={() => setHovered(null)}
              />
            </g>
          </g>

          {/* Cerchio 1: Architettura (Top - Navy Scuro) */}
          <motion.circle
            cx={c1.x}
            cy={c1.y}
            r={R}
            fill={hovered === 'arch' ? 'rgba(27, 42, 74, 0.06)' : 'transparent'}
            stroke="#1B2A4A"
            strokeWidth={hovered === 'arch' ? 3.5 : 2.5}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="cursor-pointer transition-all duration-300"
            onMouseEnter={() => setHovered('arch')}
            onMouseLeave={() => setHovered(null)}
          />

          {/* Cerchio 2: Strutture (Bottom-Left - Navy Medio/Blu Avio) */}
          <motion.circle
            cx={c2.x}
            cy={c2.y}
            r={R}
            fill={hovered === 'struct' ? 'rgba(59, 89, 133, 0.06)' : 'transparent'}
            stroke="#3B5985"
            strokeWidth={hovered === 'struct' ? 3.5 : 2.5}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
            className="cursor-pointer transition-all duration-300"
            onMouseEnter={() => setHovered('struct')}
            onMouseLeave={() => setHovered(null)}
          />

          {/* Cerchio 3: Impianti (Bottom-Right - Celeste/Acciaio Chiaro) */}
          <motion.circle
            cx={c3.x}
            cy={c3.y}
            r={R}
            fill={hovered === 'sys' ? 'rgba(126, 157, 191, 0.08)' : 'transparent'}
            stroke="#7E9DBF"
            strokeWidth={hovered === 'sys' ? 3.5 : 2.5}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
            className="cursor-pointer transition-all duration-300"
            onMouseEnter={() => setHovered('sys')}
            onMouseLeave={() => setHovered(null)}
          />

          {/* Pulsazione soffusa al centro oro quando in hover */}
          {hovered === 'core' && (
            <motion.circle
              cx={cx}
              cy={cy}
              r={18}
              fill="none"
              stroke="#F5C400"
              strokeWidth="1.5"
              initial={{ scale: 0.8, opacity: 0.8 }}
              animate={{ scale: 1.4, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'easeOut' }}
            />
          )}
        </svg>
      </div>

      {/* Legenda Esatta del Mockup (A destra del diagramma) */}
      <div className="flex flex-col justify-center space-y-6 text-left">
        {/* Voce 1: ARCHITETTURA */}
        <div
          onMouseEnter={() => setHovered('arch')}
          onMouseLeave={() => setHovered(null)}
          className={`flex items-start gap-4 cursor-pointer transition-opacity ${
            hovered && hovered !== 'arch' ? 'opacity-40' : 'opacity-100'
          }`}
        >
          <span className="w-4 h-4 rounded-full border-2 border-[#1B2A4A] mt-1 flex-shrink-0" />
          <div>
            <h4 className="text-[15px] sm:text-[17px] font-bold text-navy uppercase tracking-wider leading-tight">
              ARCHITETTURA
            </h4>
            <p className="text-[14px] sm:text-[15px] text-navy/75 lowercase font-normal leading-snug mt-1">
              spazi, funzioni e contesto
            </p>
          </div>
        </div>

        {/* Voce 2: STRUTTURE */}
        <div
          onMouseEnter={() => setHovered('struct')}
          onMouseLeave={() => setHovered(null)}
          className={`flex items-start gap-4 cursor-pointer transition-opacity ${
            hovered && hovered !== 'struct' ? 'opacity-40' : 'opacity-100'
          }`}
        >
          <span className="w-4 h-4 rounded-full border-2 border-[#3B5985] mt-1 flex-shrink-0" />
          <div>
            <h4 className="text-[15px] sm:text-[17px] font-bold text-navy uppercase tracking-wider leading-tight">
              STRUTTURE
            </h4>
            <p className="text-[14px] sm:text-[15px] text-navy/75 lowercase font-normal leading-snug mt-1">
              sicurezza e durabilità
            </p>
          </div>
        </div>

        {/* Voce 3: IMPIANTI */}
        <div
          onMouseEnter={() => setHovered('sys')}
          onMouseLeave={() => setHovered(null)}
          className={`flex items-start gap-4 cursor-pointer transition-opacity ${
            hovered && hovered !== 'sys' ? 'opacity-40' : 'opacity-100'
          }`}
        >
          <span className="w-4 h-4 rounded-full border-2 border-[#7E9DBF] mt-1 flex-shrink-0" />
          <div>
            <h4 className="text-[15px] sm:text-[17px] font-bold text-navy uppercase tracking-wider leading-tight">
              IMPIANTI
            </h4>
            <p className="text-[14px] sm:text-[15px] text-navy/75 lowercase font-normal leading-snug mt-1">
              comfort ed energia
            </p>
          </div>
        </div>

        {/* Voce 4: PROGETTO INTEGRATO (Oro) */}
        <div
          onMouseEnter={() => setHovered('core')}
          onMouseLeave={() => setHovered(null)}
          className={`flex items-start gap-4 cursor-pointer transition-opacity ${
            hovered && hovered !== 'core' ? 'opacity-40' : 'opacity-100'
          }`}
        >
          <span className="w-4 h-4 rounded-full bg-[#F5C400] mt-1 flex-shrink-0" />
          <div>
            <h4 className="text-[15px] sm:text-[17px] font-bold text-[#1B2A4A] uppercase tracking-wider leading-tight border-b-2 border-[#F5C400] inline-block pb-0.5">
              PROGETTO INTEGRATO
            </h4>
            <p className="text-[14px] sm:text-[15px] text-navy/75 lowercase font-normal leading-snug mt-1">
              un unico progetto, senza interferenze
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── GRAFICO ANIMATO 2: TIMELINE APPALTO INTEGRATO (PFTE → OFFERTA → ESECUTIVO → CANTIERE) ───
function AppaltoIntegratoTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-50px' });

  const steps = [
    {
      eyebrow: 'STAZIONE APPALTANTE',
      title: 'PFTE',
      desc: 'Progetto posto a base di gara',
      icon: HouseLine,
      active: false,
    },
    {
      eyebrow: 'STUDIO MBA',
      title: 'OFFERTA',
      desc: 'Offerta tecnica migliorativa',
      icon: Article,
      active: true,
    },
    {
      eyebrow: 'STUDIO MBA',
      title: 'ESECUTIVO',
      desc: 'Progetto esecutivo con le migliorie',
      icon: Desktop,
      active: true,
    },
    {
      eyebrow: 'IMPRESA',
      title: 'CANTIERE',
      desc: 'Esecuzione dei lavori',
      icon: Bank,
      active: false,
    },
  ];

  return (
    <div ref={containerRef} className="bg-white py-6 sm:py-8">
      <div className="relative">
        {/* Linea continua di base su desktop */}
        <div className="hidden md:block absolute left-0 right-0 top-[54px] h-[1.5px] bg-[#dfe3ea] z-0" />
        {/* Tratto giallo attivo tra OFFERTA, ESECUTIVO e CANTIERE su desktop */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'left center' }}
          className="hidden md:block absolute left-[25%] right-[25%] top-[53.5px] h-[2.5px] bg-[#F5C400] z-[1]"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 relative z-10">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-start"
              >
                {/* Icona sopra la linea */}
                <div className={`mb-5 ${step.active ? 'text-[#1B2A4A]' : 'text-[#9aa5b8]'}`}>
                  <Icon size={28} weight="regular" />
                </div>

                {/* Nodo sulla linea */}
                <div className="relative flex items-center w-full mb-5">
                  <span
                    className={`w-3.5 h-3.5 rounded-full shrink-0 relative z-10 ${
                      step.active
                        ? 'bg-[#F5C400] ring-4 ring-[#F5C400]/20'
                        : 'bg-white border-2 border-[#cbd5e1]'
                    }`}
                  />
                  <span
                    className={`md:hidden flex-1 h-[2px] ml-2 ${
                      step.active ? 'bg-[#F5C400]' : 'bg-[#dfe3ea]'
                    }`}
                  />
                </div>

                {/* Testi */}
                <span
                  className={`text-[12px] font-bold uppercase tracking-[0.18em] mb-1.5 ${
                    step.active
                      ? 'text-[#1B2A4A] border-b-2 border-[#F5C400] pb-0.5'
                      : 'text-[#9aa5b8]'
                  }`}
                >
                  {step.eyebrow}
                </span>
                <h4
                  className={`text-[18px] font-bold uppercase tracking-[0.04em] mb-1.5 ${
                    step.active ? 'text-[#1B2A4A]' : 'text-[#7b869d]'
                  }`}
                >
                  {step.title}
                </h4>
                <p className="text-[15px] text-[#3d4a66] font-normal leading-[1.6]">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── GRAFICO ANIMATO 3: TRIANGOLO DI FERRO DEL PROJECT MANAGEMENT ────────────
function AnimatedIronTriangle() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-50px' });
  const [hoveredNode, setHoveredNode] = useState<'committente' | 'uffici' | 'impresa' | 'center' | null>(null);

  // Geometria conforme al mockup:
  // Vertici: Committente (in alto), Uffici Tecnici (in basso a sinistra), Impresa (in basso a destra)
  const topX = 140, topY = 48;
  const leftX = 52, leftY = 196;
  const rightX = 228, rightY = 196;
  const centerX = 140, centerY = 148;

  return (
    <div ref={containerRef} className="flex flex-col items-center justify-center py-4">
      <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
        <svg viewBox="0 0 280 250" className="w-full h-full overflow-visible">
          {/* Triangolo esterno tratteggiato che unisce i tre vertici */}
          <motion.polygon
            points={`${topX},${topY} ${rightX},${rightY} ${leftX},${leftY}`}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1 }}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />

          {/* Linee continue dorate dal centro ai 3 nodi */}
          <motion.line
            x1={centerX}
            y1={centerY}
            x2={topX}
            y2={topY}
            stroke="#C5A038"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 0.8 }}
          />
          <motion.line
            x1={centerX}
            y1={centerY}
            x2={leftX}
            y2={leftY}
            stroke="#C5A038"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          />
          <motion.line
            x1={centerX}
            y1={centerY}
            x2={rightX}
            y2={rightY}
            stroke="#C5A038"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          />

          {/* Vertice 1: COMMITTENTE (In Alto) */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setHoveredNode('committente')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <circle
              cx={topX}
              cy={topY}
              r={12}
              fill="#FFFFFF"
              stroke="#1B2A4A"
              strokeWidth="2"
              className="transition-transform duration-200"
            />
            <text
              x={topX}
              y={topY - 20}
              textAnchor="middle"
              className="text-[10px] font-bold fill-navy uppercase tracking-[0.16em] font-outfit"
            >
              COMMITTENTE
            </text>
          </g>

          {/* Vertice 2: UFFICI TECNICI (In Basso a Sinistra) */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setHoveredNode('uffici')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <circle
              cx={leftX}
              cy={leftY}
              r={12}
              fill="#FFFFFF"
              stroke="#1B2A4A"
              strokeWidth="2"
              className="transition-transform duration-200"
            />
            <text
              x={leftX}
              y={leftY + 28}
              textAnchor="middle"
              className="text-[10px] font-bold fill-navy uppercase tracking-[0.16em] font-outfit"
            >
              UFFICI TECNICI
            </text>
          </g>

          {/* Vertice 3: IMPRESA (In Basso a Destra) */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setHoveredNode('impresa')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <circle
              cx={rightX}
              cy={rightY}
              r={12}
              fill="#FFFFFF"
              stroke="#1B2A4A"
              strokeWidth="2"
              className="transition-transform duration-200"
            />
            <text
              x={rightX}
              y={rightY + 28}
              textAnchor="middle"
              className="text-[10px] font-bold fill-navy uppercase tracking-[0.16em] font-outfit"
            >
              IMPRESA
            </text>
          </g>

          {/* Hub Centrale: DIREZIONE LAVORI (Cerchio Navy con Testo Bianco) */}
          <g
            className="cursor-pointer"
            onMouseEnter={() => setHoveredNode('center')}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <circle
              cx={centerX}
              cy={centerY}
              r={36}
              fill="#1B2A4A"
              stroke="#1B2A4A"
              className={`transition-all duration-200 ${
                hoveredNode === 'center' ? 'filter drop-shadow-md' : ''
              }`}
            />
            <text
              x={centerX}
              y={centerY - 4}
              textAnchor="middle"
              className="text-[9px] font-bold fill-white uppercase tracking-[0.12em] font-outfit pointer-events-none"
            >
              DIREZIONE
            </text>
            <text
              x={centerX}
              y={centerY + 9}
              textAnchor="middle"
              className="text-[9px] font-bold fill-white uppercase tracking-[0.12em] font-outfit pointer-events-none"
            >
              LAVORI
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}

// ─── PAGINA PRINCIPALE PROGETTAZIONE ──────────────────────────────────────────
export default function Progettazione() {
  return (
    <div className="bg-white selection:bg-navy selection:text-white">

      {/* ── 1. HERO CON SFUMATURA IDENTICA AL MOCKUP ── */}
      <section className="relative h-[44vh] min-h-[320px] sm:h-[52vh] w-full flex items-center justify-center overflow-hidden bg-[#1B2A4A] font-outfit">
        <div className="absolute inset-0 z-0">
          <img
            src="/media/header_3.jpg"
            className="w-full h-full object-cover object-center"
            alt="Progettazione MBA Progetti"
          />
          <div className="absolute inset-0 bg-[#1B2A4A]/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1B2A4A]/80 via-[#1B2A4A]/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-b from-transparent via-white/40 to-white pointer-events-none" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-white/95 text-xs sm:text-[13px] font-medium uppercase tracking-[0.25em] mb-2.5 block">
              PROGETTAZIONE E CANTIERE
            </span>
            <h1 className="text-white text-4xl sm:text-5xl md:text-[56px] font-bold uppercase tracking-[0.04em] leading-[1.05] drop-shadow-sm">
              PROGETTAZIONE
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── 2. SEZIONE 1: EDIFICI PENSATI PER ESSERE COSTRUITI ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto">
        {/* Header Sezione */}
        <div className="mb-6">
          <span className="sec-tag mb-4 shadow-2xs">
            EDILIZIA E ARCHITETTURA
          </span>
          <h2 className="text-[#1b2a4a] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15]">
            EDIFICI PENSATI PER ESSERE COSTRUITI
          </h2>
        </div>

        {/* 2-Column Grid: Text a sinistra, Foto Asilo Nido Grosseto a destra */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
          {/* Left Description Column */}
          <div className="lg:col-span-6 space-y-5 text-[#3d4a66] text-[17px] md:text-[18px] leading-[1.7] font-normal">
            <p>
              Affianchiamo <strong className="text-[#1b2a4a] font-bold">committenti pubblici e privati</strong> nella progettazione di edifici, spazi e interventi di recupero. Le esigenze d’uso, le risorse disponibili e le caratteristiche del luogo guidano scelte architettoniche e costruttive orientate alla <strong className="text-[#1b2a4a] font-bold">sostenibilità ambientale</strong>, all’<strong className="text-[#1b2a4a] font-bold">efficienza energetica</strong> e alla qualità degli spazi.
            </p>
            <p>
              I <strong className="text-[#1b2a4a] font-bold">Criteri Ambientali Minimi (CAM)</strong> orientano la scelta dei materiali e delle soluzioni costruttive, insieme alla valutazione dei consumi energetici, della durabilità e delle esigenze di manutenzione. Ne derivano <strong className="text-[#1b2a4a] font-bold">progetti realizzabili</strong>, <strong className="text-[#1b2a4a] font-bold">coerenti con il budget</strong> e pensati per contenere i costi di gestione nel tempo.
            </p>
          </div>

          {/* Right Column: Render Asilo Nido Grosseto */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[2px] overflow-hidden border border-[#dfe3ea] shadow-xs group bg-white">
              <img
                src="/media/asilo-nido-grosseto.jpg"
                alt="Asilo Nido, Grosseto"
                className="w-full h-auto max-h-[380px] object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
            <span className="block text-[#7b869d] text-[12px] font-medium uppercase tracking-[0.18em] mt-3">
              ASILO NIDO, GROSSETO
            </span>
          </div>
        </div>

        {/* Diagramma di Venn centrato su sfondo bianco */}
        <div className="py-8 sm:py-12 bg-white flex justify-center">
          <AnimatedVennDiagram />
        </div>

        {/* Horizontal Strip con i 6 Punti Chiave identici al Mockup */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[#dfe3ea] border-y border-[#dfe3ea] my-10 py-5 bg-white">
          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <HouseLine size={26} weight="regular" className="text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" />
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              QUALITÀ<br />ARCHITETTONICA
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <path d="M9 15l2 2 4-4" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              CAM
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <Lightning size={26} weight="regular" className="text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" />
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              EFFICIENZA ENERGETICA
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <Wheelchair size={26} weight="regular" className="text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" />
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              ACCESSIBILITÀ
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <ArrowsClockwise size={26} weight="regular" className="text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" />
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              CICLO DI VITA
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <Leaf size={26} weight="regular" className="text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" />
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              SOSTENIBILITÀ
            </span>
          </div>
        </div>
      </section>

      {/* ── 3. SEZIONE 2: OPERE PUBBLICHE CHE DURANO NEL TEMPO ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        {/* Header Sezione */}
        <div className="mb-8">
          <span className="sec-tag mb-4 shadow-2xs">
            INFRASTRUTTURE E SPAZI PUBBLICI
          </span>
          <h2 className="text-[#1b2a4a] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15]">
            OPERE PUBBLICHE CHE DURANO NEL TEMPO
          </h2>
        </div>

        {/* 2-Column Grid: Image a Sinistra, Testo a Destra */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
          {/* Left Column: Park Showcase Image */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[2px] overflow-hidden border border-[#dfe3ea] shadow-sm group">
              <img
                src="/media/portfolio/p10_1.webp"
                alt="Progettazione Spazi Pubblici e Percorsi Parco"
                className="w-full h-auto max-h-[380px] object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
          </div>

          {/* Right Column: Text */}
          <div className="lg:col-span-6 space-y-5 text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7]">
            <p>
              Progettiamo strade, aree urbane, percorsi pedonali, parcheggi e illuminazione pubblica considerando <strong className="text-[#1b2a4a] font-bold">come le persone attraversano e vivono questi spazi</strong>. Continuità dei percorsi, accessibilità, sicurezza e qualità della luce guidano il disegno insieme alle esigenze di mobilità e gestione dell’area.
            </p>
            <p>
              Applichiamo i <strong className="text-[#1b2a4a] font-bold">Criteri Ambientali Minimi</strong> pertinenti e valutiamo materiali, consumi energetici e manutenzione lungo il <strong className="text-[#1b2a4a] font-bold">ciclo di vita dell’opera</strong>. Le scelte tecniche contribuiscono così a realizzare spazi pubblici <strong className="text-[#1b2a4a] font-bold">più fruibili, durevoli e meno onerosi da gestire</strong>.
            </p>
          </div>
        </div>

        {/* Horizontal Strip con le 6 Categorie conformi al mockup */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[#dfe3ea] border-y border-[#dfe3ea] my-8 py-5 bg-white">
          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 22L8 2M20 22L16 2" />
              <line x1="12" y1="4" x2="12" y2="7" />
              <line x1="12" y1="11" x2="12" y2="14" />
              <line x1="12" y1="18" x2="12" y2="21" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              STRADE
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="10" width="7" height="12" />
              <rect x="14" y="4" width="7" height="18" />
              <path d="M6 13h1M6 16h1M6 19h1M17 7h1M17 10h1M17 13h1M17 16h1M17 19h1" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              AREE URBANE
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="4" r="2" />
              <path d="M12 6v6m0 0l-3 4m3-4l3 4m-3-6l-3-2m3 2l3-2" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              PERCORSI PEDONALI
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="4" width="16" height="16" rx="1.5" />
              <path d="M9 16V8h3.5a2.5 2.5 0 0 1 0 5H9" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              PARCHEGGI
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 22V7a4 4 0 0 1 4-4h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1" />
              <line x1="14" y1="10" x2="16" y2="10" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              ILLUMINAZIONE
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="5" />
              <line x1="12" y1="13" x2="12" y2="21" />
              <line x1="9" y1="21" x2="15" y2="21" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              VERDE PUBBLICO
            </span>
          </div>
        </div>
      </section>

      {/* ── 4A. SEZIONE 3: APPALTO INTEGRATO ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-10">
          <span className="sec-tag mb-4 shadow-2xs">
            APPALTO INTEGRATO
          </span>
          <h2 className="text-[#1b2a4a] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15] mb-6">
            LO STUDIO COME PARTNER PER LA PROGETTAZIONE
          </h2>
          <div className="space-y-4 text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7] w-full">
            <p>
              Negli appalti integrati lo studio affianca l'impresa come <strong className="text-[#1b2a4a] font-bold">progettista indicato o in raggruppamento</strong>, dalla gara al progetto esecutivo.
            </p>
            <p>
              Impostiamo l'offerta tecnica e dopo l'aggiudicazione sviluppiamo l'esecutivo che ne recepisce le migliorie: <strong className="text-[#1b2a4a] font-bold">chi ha scritto l'offerta è anche chi la traduce in progetto</strong>, senza passaggi di consegne tra gara e cantiere.
            </p>
          </div>
        </div>

        <AppaltoIntegratoTimeline />
      </section>

      {/* ── 4B. SEZIONE 4: DOPO LA GARA ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-10">
          <span className="sec-tag mb-4 shadow-2xs">
            DOPO LA GARA
          </span>
          <h2 className="text-[#1b2a4a] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15] mb-5">
            GIUSTIFICATIVI ED ESECUTIVO DELLE MIGLIORIE
          </h2>
          <p className="text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7] w-full">
            Il lavoro sull'offerta non si chiude con la consegna della busta. Lo studio affianca l'impresa nelle fasi successive con la <strong className="text-[#1b2a4a] font-bold">conoscenza diretta di ciò che è stato offerto</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 md:divide-x md:divide-[#dfe3ea] border-t border-[#dfe3ea] pt-10">
          <div className="md:pr-10 space-y-3">
            <div className="text-[#1B2A4A] mb-4">
              <Article size={28} weight="regular" />
            </div>
            <span className="inline-block text-[#1B2A4A] text-[12px] font-bold uppercase tracking-[0.18em] border-b-2 border-[#F5C400] pb-0.5">
              PRIMA DELL'AGGIUDICAZIONE
            </span>
            <h3 className="text-[#1B2A4A] text-[20px] sm:text-[22px] font-bold uppercase tracking-[0.04em] leading-snug pt-1">
              GIUSTIFICATIVI DELL'OFFERTA
            </h3>
            <p className="text-[#3d4a66] text-[16px] sm:text-[17px] font-normal leading-[1.7]">
              Se la stazione appaltante avvia la <strong className="text-[#1B2A4A] font-bold">verifica di anomalia</strong> (art. 110 del D.Lgs. 36/2023) redigiamo le giustificazioni: analisi dei prezzi, costo delle migliorie, spese generali e utile, in coerenza con l'offerta tecnica ed economica presentata.
            </p>
          </div>

          <div className="md:pl-10 space-y-3">
            <div className="text-[#1B2A4A] mb-4">
              <Desktop size={28} weight="regular" />
            </div>
            <span className="inline-block text-[#1B2A4A] text-[12px] font-bold uppercase tracking-[0.18em] border-b-2 border-[#F5C400] pb-0.5">
              DOPO L'AGGIUDICAZIONE
            </span>
            <h3 className="text-[#1B2A4A] text-[20px] sm:text-[22px] font-bold uppercase tracking-[0.04em] leading-snug pt-1">
              ESECUTIVO DELLE MIGLIORIE
            </h3>
            <p className="text-[#3d4a66] text-[16px] sm:text-[17px] font-normal leading-[1.7]">
              Le migliorie offerte diventano <strong className="text-[#1B2A4A] font-bold">elaborati esecutivi</strong>, redatti da chi le ha scritte, nel rispetto del capitolato e senza perdite di informazione tra gara e cantiere.
            </p>
          </div>
        </div>
      </section>

      {/* ── 5. SEZIONE 5: SPAZI INTERNI PROGETTATI INTORNO A CHI LI VIVE ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        {/* Header Sezione */}
        <div className="mb-8">
          <span className="sec-tag mb-4 shadow-2xs">
            INTERIOR DESIGN
          </span>
          <h2 className="text-[#1b2a4a] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15]">
            SPAZI INTERNI PROGETTATI INTORNO A CHI LI VIVE
          </h2>
        </div>

        {/* 2-Column Grid: Testo a Sinistra, Visual a Destra */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
          {/* Left Column: Description */}
          <div className="lg:col-span-6 space-y-5 text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7]">
            <p>
              Progettiamo la ristrutturazione di <strong className="text-[#1b2a4a] font-bold">abitazioni, attività commerciali e spazi per enti pubblici</strong>. Partiamo dall’uso degli ambienti e dalle esigenze di chi li abita, vi lavora o li frequenta; definiamo quindi distribuzione, materiali, arredi e illuminazione in un <strong className="text-[#1b2a4a] font-bold">progetto coordinato</strong>, attento anche agli impianti e ai dettagli esecutivi.
            </p>
            <p>
              Ogni scelta considera accessibilità, <strong className="text-[#1b2a4a] font-bold">benessere indoor</strong>, durabilità e sostenibilità ambientale. Ne derivano ambienti riconoscibili e funzionali, <strong className="text-[#1b2a4a] font-bold">coerenti con il budget</strong> e con le esigenze di gestione nel tempo.
            </p>
          </div>

          {/* Right Column: Interior / Building Visual Card (17_museo_emozionale_isernia.jpg) */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[2px] overflow-hidden border border-[#dfe3ea] shadow-sm group">
              <img
                src="/media/portfolio/17_museo_emozionale_isernia.jpg"
                alt="Auditorium Spazi ed Edifici Interni"
                className="w-full h-auto max-h-[380px] object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
          </div>
        </div>

        {/* Horizontal Strip con le 6 Categorie conformi al mockup */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[#dfe3ea] border-y border-[#dfe3ea] my-8 py-5 bg-white">
          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="1" />
              <line x1="9" y1="3" x2="9" y2="21" />
              <line x1="9" y1="12" x2="21" y2="12" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              DISTRIBUZIONE
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="0.5" />
              <rect x="14" y="3" width="7" height="7" rx="0.5" />
              <rect x="3" y="14" width="7" height="7" rx="0.5" />
              <rect x="14" y="14" width="7" height="7" rx="0.5" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              MATERIALI
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3" />
              <rect x="2" y="11" width="20" height="7" rx="1.5" />
              <line x1="5" y1="18" x2="5" y2="21" />
              <line x1="19" y1="18" x2="19" y2="21" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              ARREDI
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l2-6h8l2 6H6z" />
              <line x1="12" y1="9" x2="12" y2="21" />
              <line x1="8" y1="21" x2="16" y2="21" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              ILLUMINAZIONE
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <line x1="7" y1="17" x2="14" y2="10" strokeWidth="1.8" />
              <line x1="11" y1="7" x2="17" y2="13" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              FINITURE
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1b2a4a] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 3v4M17 3v4" />
              <rect x="5" y="7" width="14" height="8" rx="2" />
              <path d="M12 15v6" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1b2a4a] uppercase tracking-[0.06em] leading-tight">
              IMPIANTI
            </span>
          </div>
        </div>
      </section>

      {/* ── 6. SEZIONE 5: IL PROGETTO REALIZZATO COME PREVISTO ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        {/* Header Sezione */}
        <div className="mb-8">
          <span className="sec-tag mb-4 shadow-2xs">
            DIREZIONE LAVORI
          </span>
          <h2 className="text-[#1b2a4a] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15]">
            IL PROGETTO REALIZZATO COME PREVISTO
          </h2>
        </div>

        {/* 2-Column Grid: Diagramma Committente/Uffici/Impresa a Sinistra, Testo e Metriche a Destra */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
          {/* Left Column: Animated Direzione Lavori Diagram */}
          <div className="lg:col-span-6 flex justify-center">
            <AnimatedIronTriangle />
          </div>

          {/* Right Column: Description & Metric Columns */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-4 text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7]">
              <p>
                La direzione lavori è svolta con la <strong className="text-[#1b2a4a] font-bold">conoscenza diretta dei processi costruttivi</strong>, per rispettare tempi, costi e qualità esecutiva.
              </p>
              <p>
                Il confronto costante tra committente, impresa e uffici tecnici fa sì che ogni scelta di progetto venga <strong className="text-[#1b2a4a] font-bold">realizzata in cantiere come previsto</strong>.
              </p>
            </div>

            {/* 3 Metric Columns: TEMPI, COSTI, QUALITÀ */}
            <div className="border-t border-[#dfe3ea] pt-6 mt-8">
              <div className="grid grid-cols-3 divide-x divide-[#dfe3ea]">
                <div className="pr-4">
                  <span className="inline-block text-[#1B2A4A] text-[13px] font-bold uppercase tracking-[0.16em] border-b-2 border-[#F5C400] pb-0.5 mb-2">
                    TEMPI
                  </span>
                  <p className="text-[14px] text-[#3d4a66] leading-snug font-normal">
                    cronoprogramma verificato
                  </p>
                </div>
                <div className="px-4">
                  <span className="inline-block text-[#1B2A4A] text-[13px] font-bold uppercase tracking-[0.16em] border-b-2 border-[#F5C400] pb-0.5 mb-2">
                    COSTI
                  </span>
                  <p className="text-[14px] text-[#3d4a66] leading-snug font-normal">
                    contabilità e varianti
                  </p>
                </div>
                <div className="pl-4">
                  <span className="inline-block text-[#1B2A4A] text-[13px] font-bold uppercase tracking-[0.16em] border-b-2 border-[#F5C400] pb-0.5 mb-2">
                    QUALITÀ
                  </span>
                  <p className="text-[14px] text-[#3d4a66] leading-snug font-normal">
                    controllo delle lavorazioni
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. SEZIONE 6: CTA BANNER (HAI UN PROGETTO DA SVILUPPARE?) ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="sec-tag shadow-2xs">
            CONTATTI
          </span>
        </div>
        <div className="border border-[#dfe3ea] border-l-4 border-l-[#F5C400] bg-white p-6 sm:p-10 rounded-[2px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xs">
          <div className="space-y-1.5">
            <h3 className="text-[#1b2a4a] text-xl sm:text-2xl md:text-[28px] font-bold uppercase tracking-[0.04em]">
              HAI UN PROGETTO DA SVILUPPARE?
            </h3>
            <p className="text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7]">
              Raccontaci l'intervento: ti rispondiamo entro 24 ore.
            </p>
          </div>

          <Link
            to="/contatti"
            className="flex-shrink-0 bg-[#1b2a4a] hover:bg-[#F5C400] text-white hover:text-[#1b2a4a] text-[12px] font-semibold uppercase tracking-[0.2em] px-[26px] py-[15px] rounded-[2px] transition-all flex items-center justify-between gap-4 group shadow-xs min-w-[240px]"
          >
            <span>CONTATTACI</span>
            <CaretRight size={13} weight="bold" className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </section>

    </div>
  );
}
