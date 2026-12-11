import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CaretRight, Crosshair, Scan, Compass, FileText, LinkedinLogo } from '@phosphor-icons/react';
import PointCloudViewer from '../components/PointCloudViewer';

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
            src="/media/hero-rilievi.jpg"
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

      {/* ── 2. RILIEVO DIGITALE: COLLABORAZIONE + STRUMENTAZIONE + INTRO ── */}
      <section className="pt-12 sm:pt-16 pb-12 sm:pb-16 px-6 max-w-7xl mx-auto">
        <div className="mb-6">
          <span className="sec-tag shadow-2xs">
            RILIEVO DIGITALE
          </span>
        </div>

        {/* Fascia Collaborazione Di BIM Engineering (aperta con filetti orizzontali) */}
        <div className="border-y border-[#dfe3ea] py-7 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-10">
          <div className="shrink-0 flex items-center">
            <img
              src="/media/logo-di-bim.jpg"
              alt="Di BIM Engineering"
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </div>

          <div className="flex-1">
            <span className="inline-block text-[#1B2A4A] text-[12px] font-bold uppercase tracking-[0.18em] border-b-2 border-[#F5C400] pb-0.5 mb-2">
              COLLABORAZIONE
            </span>
            <p className="text-[#3d4a66] text-[16px] sm:text-[17px] font-normal leading-[1.7]">
              Grazie a un rapporto di collaborazione decennale con <strong className="text-[#1B2A4A] font-bold">Di BIM Engineering</strong>, studio dell'ing. Ilario Di Buccio, specialista di rilievi e modellazione BIM, lo studio offre un servizio completo: un unico gruppo di lavoro, con competenze complementari, segue il rilievo dall'acquisizione in campo alla consegna degli elaborati.
            </p>
          </div>

          <div className="shrink-0 flex items-center">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Di BIM Engineering"
              className="w-10 h-10 border border-[#dfe3ea] hover:border-[#1B2A4A] bg-white text-[#1B2A4A] hover:bg-[#1B2A4A] hover:text-white flex items-center justify-center rounded-[2px] transition-colors"
            >
              <LinkedinLogo size={18} weight="bold" />
            </a>
          </div>
        </div>

        {/* Fascia Strumentazione */}
        <div className="py-7 sm:py-8 border-b border-[#dfe3ea] mb-12">
          <div className="mb-4">
            <span className="inline-block text-[#1B2A4A] text-[12px] font-bold uppercase tracking-[0.18em] border-b-2 border-[#F5C400] pb-0.5">
              STRUMENTAZIONE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#dfe3ea]">
            <div className="flex items-center gap-3.5 lg:pr-6">
              <svg className="w-6 h-6 text-[#1B2A4A] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 8V5h3M16 5h3v3M5 16v3h3M19 16v3h-3" />
                <circle cx="12" cy="12" r="2" />
              </svg>
              <div>
                <span className="text-[12px] font-bold text-[#1B2A4A] uppercase tracking-[0.08em] block leading-tight">
                  LASER SCANNER 3D
                </span>
                <span className="text-[13px] text-[#7b869d]">Leica BLK360</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:px-6">
              <svg className="w-6 h-6 text-[#1B2A4A] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <line x1="8" y1="8" x2="16" y2="16" />
                <line x1="16" y1="8" x2="8" y2="16" />
                <circle cx="12" cy="12" r="2" fill="currentColor" />
                <circle cx="6" cy="6" r="2.5" />
                <circle cx="18" cy="6" r="2.5" />
                <circle cx="6" cy="18" r="2.5" />
                <circle cx="18" cy="18" r="2.5" />
              </svg>
              <div>
                <span className="text-[12px] font-bold text-[#1B2A4A] uppercase tracking-[0.08em] block leading-tight">
                  DRONE
                </span>
                <span className="text-[13px] text-[#7b869d]">DJI Mavic 3 Enterprise RTK</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:px-6">
              <svg className="w-6 h-6 text-[#1B2A4A] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="9" r="2" />
                <path d="M8.5 5.5a5 5 0 0 0 0 7M15.5 5.5a5 5 0 0 1 0 7" />
                <line x1="12" y1="11" x2="12" y2="21" />
                <line x1="8" y1="21" x2="16" y2="21" />
              </svg>
              <div>
                <span className="text-[12px] font-bold text-[#1B2A4A] uppercase tracking-[0.08em] block leading-tight">
                  GPS TOPOGRAFICO
                </span>
                <span className="text-[13px] text-[#7b869d]">ProTrack</span>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:pl-6">
              <svg className="w-6 h-6 text-[#1B2A4A] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 10h16l-2 5H6l-2-5z" />
                <path d="M8 18c2.5 2 5.5 2 8 0" />
                <line x1="12" y1="6" x2="12" y2="10" />
              </svg>
              <div>
                <span className="text-[12px] font-bold text-[#1B2A4A] uppercase tracking-[0.08em] block leading-tight">
                  GEORADAR
                </span>
                <span className="text-[13px] text-[#7b869d]">GPR, indagini del sottosuolo</span>
              </div>
            </div>
          </div>
        </div>

        {/* Titolo Intro */}
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
          DOCUMENTARE CON PRECISIONE PER INTERVENIRE CON QUALITÀ
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7]">
            <p>
              Prima di progettare, restaurare o proporre migliorie in gara occorre sapere come è fatto davvero l’esistente. Con <strong className="text-[#1B2A4A] font-bold">laser scanner 3D, droni fotogrammetrici e stazioni GNSS</strong> acquisiamo dati metrici georeferenziati di edifici, complessi storici e infrastrutture, e ne ricaviamo <strong className="text-[#1B2A4A] font-bold">elaborati 2D e 3D, ortofoto e mappature del degrado</strong>.
            </p>
          </div>

          <div className="lg:col-span-6 flex items-center justify-center bg-white">
            <img
              src="/media/rilievi_nuvola_punti.jpg"
              alt="Rilievo Laser Scanner Nuvola di Punti"
              className="w-full h-auto max-h-[360px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* ── 4. SEZIONI ALTERNATE SPECIALISTICHE ── */}

      {/* 4A: LASER SCANNER 3D */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="sec-tag shadow-2xs">
            LASER SCANNER 3D
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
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
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7]">
            <p>
              Scansioni ad alta definizione con <strong className="text-[#1B2A4A] font-bold">laser scanner terrestre</strong> (Leica BLK360 o equivalente): nuvole di punti georeferenziate e immagini sferiche HDR per edifici esistenti, complessi storici e interni dalla <strong className="text-[#1B2A4A] font-bold">geometria complessa</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* 4B: DRONE */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="sec-tag shadow-2xs">
            DRONE
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
          AEROFOTOGRAMMETRIA E ISPEZIONI DALL'ALTO
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7] order-2 lg:order-1">
            <p>
              Voli con <strong className="text-[#1B2A4A] font-bold">drone DJI Mavic 3 Enterprise</strong> dotato di modulo RTK: ortofoto, modelli digitali del terreno e ispezioni di <strong className="text-[#1B2A4A] font-bold">coperture, facciate e aree non accessibili</strong>, senza ponteggi e in sicurezza.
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
          <span className="sec-tag shadow-2xs">
            TOPOGRAFIA
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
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
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7]">
            <p>
              Reti di inquadramento, capisaldi e punti di controllo con <strong className="text-[#1B2A4A] font-bold">strumentazione GNSS</strong>: scansioni e voli vengono riferiti allo stesso sistema di coordinate, con <strong className="text-[#1B2A4A] font-bold">precisione centimetrica</strong>, e restano confrontabili nel tempo.
            </p>
          </div>
        </div>
      </section>

      {/* 4D: PATRIMONIO */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="sec-tag shadow-2xs">
            PATRIMONIO
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
          AREE ARCHEOLOGICHE E COMPLESSI MONUMENTALI
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7] order-2 lg:order-1">
            <p>
              Laser scanner e fotogrammetria da drone si integrano in <strong className="text-[#1B2A4A] font-bold">modelli 3D texturizzati</strong> che restituiscono forma, materiali e stato di conservazione, base per la <strong className="text-[#1B2A4A] font-bold">mappatura del degrado</strong> e per il progetto di restauro.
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
          <span className="sec-tag shadow-2xs">
            RESTITUZIONE
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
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
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7]">
            <p>
              Piante, prospetti e sezioni vettoriali sono ricavati dalla nuvola di punti e <strong className="text-[#1B2A4A] font-bold">verificati per sovrapposizione</strong>: ogni elaborato corrisponde al costruito, compresi gli spessori murari e gli ambienti non visibili.
            </p>
          </div>
        </div>
      </section>

      {/* ── 4F. NUVOLA DI PUNTI 3D ANIMATA ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="sec-tag shadow-2xs">
            NUVOLA DI PUNTI 3D
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15] mb-4">
          IL RILIEVO IN FORMA DIGITALE
        </h2>
        <p className="text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7] w-full mb-6">
          Ogni scansione laser restituisce milioni di coordinate nello spazio, rendendo leggibili volumi, prospetti e geometrie del costruito con precisione millimetrica.
        </p>
        <PointCloudViewer />
      </section>

      {/* ── 5. METODO: DAL SOPRALLUOGO ALLA RESTITUZIONE ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="sec-tag shadow-2xs">
            METODO
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15] mb-10">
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
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="sec-tag shadow-2xs">
            CONTATTI
          </span>
        </div>
        <div className="bg-white border border-[#dfe3ea] border-l-4 border-l-[#F5C400] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs rounded-[2px]">
          <div>
            <h3 className="text-[#1B2A4A] text-xl sm:text-2xl md:text-[28px] font-bold uppercase tracking-[0.04em] leading-[1.15]">
              TI SERVE UN RILIEVO?
            </h3>
            <p className="text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7] mt-2">
              Raccontaci l'immobile o il cantiere: valutiamo insieme metodo e tempi di acquisizione.
            </p>
          </div>
          <Link
            to="/contatti"
            className="bg-[#1B2A4A] text-white text-[12px] font-semibold uppercase tracking-[0.2em] px-[26px] py-[15px] hover:bg-[#F5C400] hover:text-[#1B2A4A] transition-colors inline-flex items-center justify-between gap-4 rounded-[2px] shadow-sm shrink-0 min-w-[240px] group"
          >
            <span>CONTATTACI</span>
            <CaretRight size={14} weight="bold" className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </section>

    </div>
  );
}
