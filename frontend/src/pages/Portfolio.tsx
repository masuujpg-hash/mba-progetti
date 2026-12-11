import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  MapPin
} from '@phosphor-icons/react';
import { type Project } from '../data/projects';
import { getStoredProjects } from '../lib/contentStore';

export default function Portfolio() {
  const [projectList, setProjectList] = useState<Project[]>(getStoredProjects);

  useEffect(() => {
    const handleUpdate = () => {
      setProjectList(getStoredProjects());
    };
    window.addEventListener('mba_projects_updated', handleUpdate);
    return () => window.removeEventListener('mba_projects_updated', handleUpdate);
  }, []);

  return (
    <div className="bg-white selection:bg-navy selection:text-white overflow-x-hidden">
      
      {/* ── PORTFOLIO HERO UNIFICATO A LO STUDIO ── */}
      <section className="relative h-[44vh] min-h-[320px] sm:h-[52vh] w-full flex items-center justify-center overflow-hidden bg-[#1B2A4A] font-outfit">
        <div className="absolute inset-0 z-0">
          <img 
            src="/media/header_3.jpg" 
            alt="Portfolio background"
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
              PROGETTI SELEZIONATI
            </div>
            <h1 className="text-white text-4xl sm:text-5xl md:text-[56px] font-bold uppercase tracking-[0.04em] leading-[1.05] drop-shadow-sm">
              ARCHIVIO OPERE
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── GRID PROGETTI EQUILIBRATA ── */}
      <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {projectList.map((p) => (
               <ProjectGridItem key={p.id} project={p} />
            ))}
         </div>
      </section>

      {/* ── BANNER CONTATTI ── */}
      <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto border-t border-[#dfe3ea]">
        <div className="mb-4">
          <span className="sec-tag shadow-2xs">
            CONTATTI
          </span>
        </div>
        <div className="bg-white border border-[#dfe3ea] border-l-4 border-l-[#F5C400] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xs rounded-[2px]">
          <div>
            <h3 className="text-[#1b2a4a] text-xl sm:text-2xl md:text-[28px] font-bold uppercase tracking-[0.04em] leading-[1.15]">
              VUOI PRESENTARE UN'OFFERTA MIGLIORATIVA VINCENTE?
            </h3>
            <p className="text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7] mt-2">
              Richiedi uno studio di fattibilità tecnica per la tua prossima gara OEPV.
            </p>
          </div>
          <Link
            to="/contatti"
            className="bg-[#1b2a4a] text-white text-[12px] font-semibold uppercase tracking-[0.2em] px-[26px] py-[15px] hover:bg-[#F5C400] hover:text-[#1b2a4a] transition-colors inline-flex items-center justify-between gap-4 rounded-[2px] shadow-sm shrink-0 min-w-[240px]"
          >
            <span>RICHIEDI UNA CONSULENZA</span>
            <span>&gt;</span>
          </Link>
        </div>
      </section>

    </div>
  );
}

function ProjectGridItem({ project }: { project: Project }) {
  const isTopRank = project.rank && (
    project.rank.includes('1') || 
    project.rank.includes('2') || 
    project.rank.toLowerCase().includes('primo') || 
    project.rank.toLowerCase().includes('secondo')
  );

  const isSecond = project.rank?.includes('2') || project.rank?.toLowerCase().includes('secondo');

  return (
    <Link to={`/portfolio/${project.id}`}>
      <div className="group relative aspect-[4/3] sm:aspect-[4/5] overflow-hidden bg-neutral-100 cursor-pointer shadow-xs hover:shadow-md transition-all border border-[#1b2a4a]/10 rounded-[2px]">
         {/* FOTO NATURALE A COLORI */}
         <img 
           src={project.image} 
           loading="lazy"
           className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" 
           alt={project.title} 
         />

         {/* Badge solo se 1° o 2° classificato */}
         {isTopRank && (
            <div className={`absolute top-4 left-4 ${isSecond ? 'bg-[#1b2a4a]' : 'bg-[#F5C400]'} text-white text-[11px] font-medium uppercase tracking-[0.06em] px-3 py-1 z-10 shadow-sm rounded-[2px]`}>
               {project.rank}
            </div>
         )}

         {/* Gradiente scuro naturale solo in basso per leggibilità testo */}
         <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent p-5 sm:p-6 flex flex-col justify-end">
            <h3 className="text-white text-base sm:text-[18px] font-medium uppercase tracking-tight mb-1.5 group-hover:text-[#F5C400] transition-colors line-clamp-2 leading-[1.35]">{project.title}</h3>
            <div className="flex items-center gap-1.5 text-white/90 text-[12px] font-medium uppercase tracking-[0.06em]">
               <MapPin size={13} className="text-[#F5C400] shrink-0" /> {project.location}
            </div>
         </div>
      </div>
    </Link>
  );
}
