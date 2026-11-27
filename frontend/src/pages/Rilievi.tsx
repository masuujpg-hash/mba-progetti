import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CaretRight, Crosshair, Scan, Compass, FileText } from '@phosphor-icons/react';

export default function Rilievi() {
  const fasiWorkflow = [
    {
      step: '01',
      icon: Crosshair,
      title: 'PIANIFICAZIONE',
      desc: 'Sopralluogo e capisaldi georeferenziati con antenna GNSS',
    },
    {
      step: '02',
      icon: Scan,
      title: 'ACQUISIZIONE',
      desc: 'Scansioni laser a terra e voli fotogrammetrici',
    },
    {
      step: '03',
      icon: Compass,
      title: 'REGISTRAZIONE',
      desc: 'Unione delle scansioni, pulizia della nuvola e validazione',
    },
    {
      step: '04',
      icon: FileText,
      title: 'RESTITUZIONE',
      desc: 'Elaborati 2D, mappatura del degrado e modello 3D',
    },
  ];

  return (
    <div className="bg-white selection:bg-navy selection:text-white font-outfit">

      {/* ── 1. HERO ── */}
      <section className="relative h-[44vh] min-h-[320px] sm:h-[52vh] w-full flex items-center justify-center overflow-hidden bg-[#1B2A4A]">
        <div className="absolute inset-0 z-0">
          <img
            src="/media/team_rilievi.jpg"
            className="w-full h-full object-cover object-center"
            alt="Rilievi Digitali e Laser Scanner"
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
              REALITY CAPTURE &amp; SCAN-TO-BIM
            </span>
            <h1 className="text-white text-4xl sm:text-5xl md:text-[56px] font-bold uppercase tracking-[0.04em] leading-[1.05] drop-shadow-sm">
              RILIEVI
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── 2. COLLABORAZIONE CON STUDIO ILARIO DI BUCCIO ── */}
      <section className="pt-12 sm:pt-16 pb-6 px-6 max-w-7xl mx-auto">
        <div className="mb-4">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block shadow-2xs">
            IN COLLABORAZIONE CON
          </span>
        </div>
        <div className="bg-[#f8f9fb] border border-[#dfe3ea] p-6 sm:p-8 rounded-[2px] flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-10">
          <div className="shrink-0 flex items-center gap-3 sm:pr-8 sm:border-r sm:border-[#dfe3ea]">
            <div className="w-11 h-11 rounded-full border-2 border-[#1B2A4A] flex items-center justify-center text-[#1B2A4A] font-bold text-xs tracking-wider">
              DB
            </div>
            <div>
              <div className="text-[#1B2A4A] text-lg font-bold tracking-[0.06em] leading-none">
                DI BIM
              </div>
              <div className="text-[#7b869d] text-[10px] font-medium uppercase tracking-[0.2em] mt-1">
                ENGINEERING
              </div>
            </div>
          </div>
          <div className="flex-1">
            <span className="text-[#F5C400] text-[11px] font-medium uppercase tracking-[0.2em] block mb-1.5">
              COLLABORAZIONE
            </span>
            <p className="text-[#3d4a66] text-[15px] sm:text-base font-normal leading-[1.65] max-w-[66ch]">
              Per le attività di rilievo lo studio MBA collabora con lo <strong className="text-[#1B2A4A] font-bold">studio dell'ing. Ilario Di Buccio</strong>, specialista di rilievi e modellazione BIM. L'incarico resta coordinato dall'arch. Mario Biondi, interlocutore unico per la committenza.
            </p>
          </div>
        </div>
      </section>

      {/* ── 3. STRIP SERVIZI + INTRO ── */}
      <section className="py-10 sm:py-14 px-6 max-w-7xl mx-auto">
        <div className="mb-2">
          <span className="text-[#7b869d] text-[11px] font-medium uppercase tracking-[0.2em]">
            AMBITI APPLICATIVI
          </span>
        </div>

        {/* Horizontal Strip con i 6 Servizi di Rilievo */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[#dfe3ea] border-y border-[#dfe3ea] mb-12 py-5 bg-white">
          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1B2A4A] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 8V5h3M16 5h3v3M5 16v3h3M19 16v3h-3" />
              <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1B2A4A] uppercase tracking-[0.06em] leading-tight">
              LASER SCANNER 3D
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1B2A4A] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <line x1="8" y1="8" x2="16" y2="16" />
              <line x1="16" y1="8" x2="8" y2="16" />
              <circle cx="12" cy="12" r="2" fill="currentColor" />
              <circle cx="6" cy="6" r="3" />
              <circle cx="18" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="18" r="3" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1B2A4A] uppercase tracking-[0.06em] leading-tight">
              DRONE E<br />FOTOGRAMMETRIA
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1B2A4A] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="6" />
              <line x1="12" y1="2" x2="12" y2="22" />
              <line x1="2" y1="12" x2="22" y2="12" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1B2A4A] uppercase tracking-[0.06em] leading-tight">
              TOPOGRAFIA GNSS
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1B2A4A] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="3" width="16" height="18" rx="1.5" />
              <path d="M12 3l2 6-4 4 4 4-2 4" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1B2A4A] uppercase tracking-[0.06em] leading-tight">
              MAPPATURA DEL<br />DEGRADO
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1B2A4A] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9z" />
              <path d="M12 17v-6m-3 3l3-3 3 3" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1B2A4A] uppercase tracking-[0.06em] leading-tight">
              ISPEZIONI IN QUOTA
            </span>
          </div>

          <div className="flex flex-col items-center justify-center text-center p-3 sm:p-4 group">
            <svg className="w-[26px] h-[26px] text-[#1B2A4A] mb-2 group-hover:text-[#F5C400] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="1 6 8 2 16 6 23 2 23 18 16 22 8 18 1 22 1 6" />
              <line x1="8" y1="2" x2="8" y2="18" />
              <line x1="16" y1="6" x2="16" y2="22" />
            </svg>
            <span className="text-[11px] sm:text-[12px] font-medium text-[#1B2A4A] uppercase tracking-[0.06em] leading-tight">
              CARTOGRAFIA E<br />ORTOFOTO
            </span>
          </div>
        </div>

        {/* Titolo Intro */}
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
          DOCUMENTARE CON PRECISIONE PER INTERVENIRE CON QUALITÀ
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 text-[#3d4a66] text-base md:text-[17px] font-normal leading-[1.65] max-w-[62ch]">
            <p>
              Prima di progettare, restaurare o proporre migliorie in gara occorre sapere come è fatto davvero l’esistente. Acquisiamo <strong className="text-[#1B2A4A] font-bold">dati metrici ad alta precisione</strong> con <strong className="text-[#1B2A4A] font-bold">laser scanner 3D, droni fotogrammetrici e stazioni GNSS topografiche</strong>, per fabbricati esistenti, complessi storici e infrastrutture.
            </p>
            <p>
              Dalla nuvola di punti georeferenziata ricaviamo <strong className="text-[#1B2A4A] font-bold">elaborati 2D e 3D, ortofoto, mappature del degrado e modelli BIM</strong>: un unico dato di partenza, utilizzabile da progettisti, imprese e direzione lavori.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[2px] overflow-hidden border border-[#dfe3ea] shadow-sm group">
              <img
                src="/media/rilievi_nuvola_punti.jpg"
                alt="Rilievo Laser Scanner Nuvola di Punti"
                className="w-full h-auto max-h-[380px] object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SEZIONI ALTERNATE SPECIALISTICHE ── */}

      {/* 4A: LASER SCANNER */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block shadow-2xs">
            LASER SCANNER
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
          NUVOLE DI PUNTI A PRECISIONE MILLIMETRICA
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex items-center justify-center bg-white p-4">
            <img
              src="/media/laser_rilievi.png"
              alt="Laser Scanner 3D"
              className="w-full max-w-[360px] h-auto max-h-[320px] object-contain"
            />
          </div>
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-base md:text-[17px] font-normal leading-[1.65] max-w-[62ch]">
            <p>
              Scansioni ad alta definizione con restituzione di <strong className="text-[#1B2A4A] font-bold">nuvole di punti georiferite</strong> e sezioni grezze a precisione millimetrica.
            </p>
            <p>
              Conversione diretta da nuvola di punti a modello parametrico 3D per edilizia, infrastrutture e verifica geometrica delle strutture esistenti.
            </p>
          </div>
        </div>
      </section>

      {/* 4B: DRONE */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block shadow-2xs">
            DRONE
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
          AEROFOTOGRAMMETRIA E ISPEZIONI DALL'ALTO
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-base md:text-[17px] font-normal leading-[1.65] max-w-[62ch] order-2 lg:order-1">
            <p>
              Rilievi aerei di precisione per superfici estese, fabbricati, tetti e aree inaccessibili con <strong className="text-[#1B2A4A] font-bold">droni ad alta risoluzione</strong>.
            </p>
            <p>
              Verifiche visive e termografiche con drone per rilievo danni, infiltrazioni d'acqua e verifica pannelli solari in sicurezza, senza ponteggi o piattaforme.
            </p>
          </div>
          <div className="lg:col-span-6 flex items-center justify-center bg-white p-4 order-1 lg:order-2">
            <img
              src="/media/drone_rilievi.png"
              alt="Drone Fotogrammetrico UAV"
              className="w-full max-w-[380px] h-auto max-h-[300px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* 4C: TOPOGRAFIA */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block shadow-2xs">
            TOPOGRAFIA
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
          UN UNICO SISTEMA DI RIFERIMENTO
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-[2px] overflow-hidden border border-[#dfe3ea] shadow-xs">
              <img
                src="/media/team_rilievi.jpg"
                alt="Rilievi Topografici e Stazione GNSS"
                className="w-full h-auto max-h-[320px] object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-base md:text-[17px] font-normal leading-[1.65] max-w-[62ch]">
            <p>
              Rilievi di inquadramento, tracciamenti di cantiere, <strong className="text-[#1B2A4A] font-bold">reti topografiche GNSS</strong>, operazioni catastali e calcolo volumi di sterro e riporto.
            </p>
            <p>
              Ogni scansione laser e ogni volo fotogrammetrico vengono ancorati ai capisaldi topografici per garantire coerenza metrica e sovrapponibilità nel tempo.
            </p>
          </div>
        </div>
      </section>

      {/* 4D: BENI STORICI */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block shadow-2xs">
            BENI STORICI
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
          AREE ARCHEOLOGICHE E COMPLESSI MONUMENTALI
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-base md:text-[17px] font-normal leading-[1.65] max-w-[62ch] order-2 lg:order-1">
            <p>
              Mappatura tecnica di lesioni, degrado cromatico, macchie di umidità e vegetazione su prospetti ed edifici storici vincolati.
            </p>
            <p>
              Restituzione di <strong className="text-[#1B2A4A] font-bold">ortofotomappe ad altissima risoluzione</strong> scalate e georeferenziate e tour virtuali 360° a supporto dei progetti di restauro.
            </p>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2 flex items-center justify-center bg-white">
            <img
              src="/media/rilievi-archeologia.jpg"
              alt="Rilievo Beni Storici e Complessi Monumentali"
              className="w-full max-w-[460px] h-auto max-h-[340px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* 4E: RESTITUZIONE */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block shadow-2xs">
            RESTITUZIONE
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
          DALLA NUVOLA AL DISEGNO
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex items-center justify-center bg-white">
            <img
              src="/media/rilievi-nuvola-disegno.jpg"
              alt="Restituzione CAD 2D e Sezioni da Nuvola di Punti"
              className="w-full max-w-[480px] h-auto max-h-[340px] object-contain"
            />
          </div>
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-base md:text-[17px] font-normal leading-[1.65] max-w-[62ch]">
            <p>
              Organizzazione di <strong className="text-[#1B2A4A] font-bold">dataset vettoriali 2D/3D e nuvole di punti</strong> pronti per l'integrazione immediata nei flussi aziendali di progettazione e cantiere.
            </p>
            <p>
              Piante, prospetti, sezioni e mappature materiche e del degrado consegnati nei formati standard per studi tecnici, imprese e stazioni appaltanti.
            </p>
          </div>
        </div>
      </section>

      {/* ── 5. METODO: DAL SOPRALLUOGO ALLA RESTITUZIONE ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block shadow-2xs">
            METODO
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.04em] leading-[1.15] mb-10">
          DAL SOPRALLUOGO ALLA RESTITUZIONE
        </h2>

        {/* Timeline orizzontale con icone sopra la linea gialla e pallini gialli */}
        <div className="relative mb-10">
          {/* Linea continua su desktop */}
          <div className="hidden lg:block absolute left-0 right-0 top-[46px] h-[2px] bg-[#F5C400]" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {fasiWorkflow.map((item) => {
              const StepIcon = item.icon;
              return (
                <div key={item.step} className="relative">
                  <div className="mb-5">
                    <StepIcon size={24} weight="regular" className="text-[#1B2A4A]" />
                  </div>
                  {/* Pallino giallo sulla linea */}
                  <div className="relative flex items-center mb-5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F5C400] relative z-10 shrink-0" />
                    <span className="lg:hidden flex-1 h-[2px] bg-[#F5C400]" />
                  </div>
                  <h3 className="text-[#1B2A4A] text-[14px] font-bold uppercase tracking-[0.08em] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#3d4a66] text-[14px] leading-[1.6]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#dfe3ea]">
          <p className="text-[#3d4a66] text-sm sm:text-[15px]">
            La restituzione in <strong className="font-semibold text-[#1B2A4A]">modello BIM e HBIM</strong> è descritta nella sezione dedicata.
          </p>
          <Link
            to="/servizi/bim"
            className="border border-[#1B2A4A]/25 hover:border-[#F5C400] text-[#1B2A4A] hover:text-[#F5C400] px-[26px] py-[14px] rounded-[2px] text-[11px] font-medium uppercase tracking-[0.2em] transition-colors inline-flex items-center justify-between gap-4 min-w-[220px] shrink-0 group"
          >
            <span>SERVIZI BIM</span>
            <CaretRight size={14} weight="bold" className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </section>

      {/* ── 6. BANNER CONTATTI ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto">
        <div className="mb-4">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block shadow-2xs">
            CONTATTI
          </span>
        </div>
        <div className="bg-[#f4f6f9] border-l-4 border-[#F5C400] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs rounded-[2px]">
          <div>
            <h3 className="text-[#1B2A4A] text-xl sm:text-2xl md:text-[26px] font-bold uppercase tracking-[0.04em] leading-[1.15]">
              TI SERVE UN RILIEVO?
            </h3>
            <p className="text-[#3d4a66] text-[15px] sm:text-base font-normal leading-[1.65] mt-2 max-w-[62ch]">
              Raccontaci l'immobile o il cantiere: valutiamo insieme metodo e tempi di acquisizione.
            </p>
          </div>
          <Link
            to="/contatti"
            className="bg-[#1B2A4A] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-[26px] py-[15px] hover:bg-[#F5C400] transition-colors inline-flex items-center justify-between gap-4 rounded-[2px] shadow-sm shrink-0 min-w-[220px] group"
          >
            <span>CONTATTACI</span>
            <CaretRight size={14} weight="bold" className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </section>

    </div>
  );
}
