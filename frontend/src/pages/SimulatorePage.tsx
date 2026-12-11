import { motion } from 'framer-motion';
import Simulatore from '../components/Simulatore';

export default function SimulatorePage() {
  return (
    <div className="bg-white selection:bg-[#1b2a4a] selection:text-white overflow-x-hidden min-h-screen">
      
      {/* ── HERO SIMULATORE UNIFICATO A LO STUDIO ── */}
      <section className="relative h-[44vh] min-h-[320px] sm:h-[52vh] w-full flex items-center justify-center overflow-hidden bg-[#1B2A4A] font-outfit">
        <div className="absolute inset-0 z-0">
          <img 
            src="/media/header_2.jpg" 
            alt="Simulatore Economico"
            className="w-full h-full object-cover object-center"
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
            <div className="text-white/95 text-xs sm:text-[13px] font-medium uppercase tracking-[0.25em] mb-2.5">
              STRUMENTO GRATUITO PER LE IMPRESE
            </div>
            <h1 className="text-white text-4xl sm:text-5xl md:text-[56px] font-bold uppercase tracking-[0.04em] leading-[1.05] drop-shadow-sm">
              SIMULATORE OEPV
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── SIMULATORE COMPONENT ── */}
      <section className="py-12 md:py-24 px-6 max-w-7xl mx-auto">
        <Simulatore />
      </section>

    </div>
  );
}
