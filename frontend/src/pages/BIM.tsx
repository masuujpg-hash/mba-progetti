import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CaretRight } from '@phosphor-icons/react';

export default function BIM() {
  return (
    <div className="bg-white selection:bg-navy selection:text-white font-outfit">

      {/* ── 1. HERO ── */}
      <section className="relative h-[44vh] min-h-[320px] sm:h-[52vh] w-full flex items-center justify-center overflow-hidden bg-[#1B2A4A]">
        <div className="absolute inset-0 z-0">
          <img
            src="/media/bim_modello_conoscenza.jpg"
            className="w-full h-full object-cover object-center"
            alt="Servizi BIM MBA Progetti"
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
              BUILDING INFORMATION MODELING
            </span>
            <h1 className="text-white text-4xl sm:text-5xl md:text-[56px] font-bold uppercase tracking-[0.04em] leading-[1.05] drop-shadow-sm">
              SERVIZI BIM
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── 2. IL MODELLO COME BASE DI CONOSCENZA DELL'EDIFICIO ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto">
        <div className="mb-6">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block mb-4 shadow-2xs">
            DIGITALIZZAZIONE DEL COSTRUITO
          </span>
          <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.04em] leading-[1.15]">
            IL MODELLO COME BASE DI CONOSCENZA DELL’EDIFICIO
          </h2>
        </div>

        <div className="space-y-4 text-[#3d4a66] text-base md:text-[17px] font-normal leading-[1.65] max-w-[78ch]">
          <p>
            Convertiamo il rilievo di <strong className="text-[#1B2A4A] font-bold">edifici e complessi esistenti</strong> in <strong className="text-[#1B2A4A] font-bold">modelli informativi</strong> e applichiamo il BIM alla progettazione di nuove opere. Operiamo grazie a <strong className="text-[#1B2A4A] font-bold">consolidati rapporti di collaborazione</strong> con professionisti specializzati in rilievo e modellazione BIM, che affiancano lo studio in ogni fase e consentono di raccogliere geometrie, materiali e dati in un’unica fonte, coordinata e verificabile.
          </p>
          <p>
            Dal progetto alla manutenzione, <strong className="text-[#1B2A4A] font-bold">le informazioni restano accessibili</strong> a progettisti, imprese e gestori, senza dover rilevare o ridisegnare due volte lo stesso edificio. Il coordinamento dell’incarico resta in capo all’arch. Mario Biondi, <strong className="text-[#1B2A4A] font-bold">interlocutore unico</strong> per la committenza.
          </p>
        </div>
      </section>

      {/* ── 3. SCAN TO BIM: DALLA NUVOLA DI PUNTI AL MODELLO ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block shadow-2xs">
            SCAN TO BIM
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
          DALLA NUVOLA DI PUNTI AL MODELLO
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-base md:text-[17px] font-normal leading-[1.65] max-w-[62ch]">
            <p>
              La nuvola di punti georeferenziata, acquisita con laser scanner e drone, viene convertita in un <strong className="text-[#1B2A4A] font-bold">modello parametrico 3D</strong> sviluppato con <strong className="text-[#1B2A4A] font-bold">Autodesk Revit</strong> e <strong className="text-[#1B2A4A] font-bold">ReCap Pro</strong> (o equivalente). Geometrie, spessori murari e componenti strutturali sono <strong className="text-[#1B2A4A] font-bold">verificati sul costruito</strong>.
            </p>
          </div>
          <div className="lg:col-span-6 flex items-center justify-center bg-white">
            <img
              src="/media/bim-scan-to-model.jpg"
              alt="Confronto Nuvola di Punti Laser Scanner e Modello Parametrico BIM"
              className="w-full max-w-[480px] h-auto max-h-[340px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* ── 4. HBIM: IL PATRIMONIO STORICO IN UN MODELLO ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block shadow-2xs">
            HBIM
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
          IL PATRIMONIO STORICO IN UN MODELLO
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex items-center justify-center bg-white">
            <img
              src="/media/bim-hbim.jpg"
              alt="HBIM Modellazione Patrimonio Storico e Beni Vincolati"
              className="w-full max-w-[480px] h-auto max-h-[340px] object-contain"
            />
          </div>
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-base md:text-[17px] font-normal leading-[1.65] max-w-[62ch]">
            <p>
              Per i <strong className="text-[#1B2A4A] font-bold">beni storici vincolati</strong> la modellazione restituisce volte, archi, murature irregolari ed elementi decorativi con il livello di dettaglio richiesto dal <strong className="text-[#1B2A4A] font-bold">restauro</strong>, e li collega alla mappatura del degrado e del quadro fessurativo.
            </p>
          </div>
        </div>
      </section>

      {/* ── 5. BIM PER LA PROGETTAZIONE: UN UNICO MODELLO PER TUTTE LE DISCIPLINE ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block shadow-2xs">
            BIM PER LA PROGETTAZIONE
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
          UN UNICO MODELLO PER TUTTE LE DISCIPLINE
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-base md:text-[17px] font-normal leading-[1.65] max-w-[62ch] order-2 lg:order-1">
            <p>
              Nelle nuove opere <strong className="text-[#1B2A4A] font-bold">architettura, strutture e impianti</strong> confluiscono in un modello coordinato, che consente di verificare le interferenze prima del cantiere e di <strong className="text-[#1B2A4A] font-bold">validare le informazioni</strong> condivise tra i progettisti.
            </p>
          </div>
          <div className="lg:col-span-6 flex items-center justify-center bg-white order-1 lg:order-2">
            <img
              src="/media/bim-multidisciplinare.jpg"
              alt="BIM Multidisciplinare Architettura Strutture Impianti"
              className="w-full max-w-[480px] h-auto max-h-[340px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* ── 6. MODELLI AS BUILT E DATI: INFORMAZIONI PRONTE PER ESSERE USATE ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block shadow-2xs">
            MODELLI AS BUILT E DATI
          </span>
        </div>
        <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.04em] leading-[1.15] mb-8">
          INFORMAZIONI PRONTE PER ESSERE USATE
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
          <div className="lg:col-span-6 flex items-center justify-center bg-white">
            <img
              src="/media/bim-as-built.jpg"
              alt="Modelli As Built e Dataset Interoperabili"
              className="w-full max-w-[480px] h-auto max-h-[340px] object-contain"
            />
          </div>
          <div className="lg:col-span-6 space-y-4 text-[#3d4a66] text-base md:text-[17px] font-normal leading-[1.65] max-w-[62ch]">
            <p>
              Il modello <strong className="text-[#1B2A4A] font-bold">as built</strong> fotografa l'opera come realizzata e organizza <strong className="text-[#1B2A4A] font-bold">dataset 2D e 3D interoperabili</strong>, pronti per l'integrazione nei flussi di lavoro di committenti e gestori: manutenzione, ristrutturazioni, nuove progettazioni.
            </p>
          </div>
        </div>

        {/* Riga inferiore GARE OEV */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8 border-t border-[#dfe3ea]">
          <p className="text-[#3d4a66] text-sm sm:text-[15px] max-w-[66ch]">
            Rilievo e modello sono strumenti che lo studio mette a disposizione delle <strong className="text-[#1B2A4A] font-semibold">offerte tecniche migliorative</strong>: verificano lo stato di fatto e rendono misurabili le proposte.
          </p>
          <Link
            to="/servizi/gare"
            className="border border-[#1B2A4A]/25 hover:border-[#F5C400] text-[#1B2A4A] hover:text-[#F5C400] px-[26px] py-[14px] rounded-[2px] text-[11px] font-medium uppercase tracking-[0.2em] transition-colors inline-flex items-center justify-between gap-4 min-w-[200px] shrink-0 group"
          >
            <span>GARE OEV</span>
            <CaretRight size={14} weight="bold" className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </section>

      {/* ── 7. BANNER CONTATTI ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="bg-[#F5C400] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-3.5 py-1 rounded-[1px] inline-block shadow-2xs">
            CONTATTI
          </span>
        </div>
        <div className="bg-[#F9FBFC] border-l-4 border-[#F5C400] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs rounded-[2px]">
          <div>
            <h3 className="text-[#1B2A4A] text-xl sm:text-2xl md:text-[28px] font-bold uppercase tracking-[0.04em] leading-[1.15]">
              HAI BISOGNO DI UN MODELLO BIM?
            </h3>
            <p className="text-[#3d4a66] text-base font-normal leading-[1.65] mt-2 max-w-[62ch]">
              Indicaci l'edificio e l'uso previsto: definiamo insieme il livello di dettaglio.
            </p>
          </div>
          <Link
            to="/contatti"
            className="bg-[#1B2A4A] text-white text-[11px] font-medium uppercase tracking-[0.2em] px-[26px] py-[15px] hover:bg-[#F5C400] transition-colors inline-flex items-center justify-between gap-4 rounded-[2px] shadow-sm shrink-0 min-w-[240px] group"
          >
            <span>CONTATTACI</span>
            <CaretRight size={14} weight="bold" className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </section>

    </div>
  );
}
