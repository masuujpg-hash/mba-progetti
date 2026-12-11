import { motion, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  CaretLeft,
  CaretRight,
  ArrowUpRight,
  Buildings,
  Calendar,
  Medal,
  Users,
  Clock,
  FileMagnifyingGlass,
  CompassTool,
  Article,
  PencilLine,
  Crosshair,
  Cube
} from '@phosphor-icons/react';
import { getHomeProjects, getHomeArticles } from '../lib/contentStore';

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const },
};

export default function Home() {
  const [homeProjects, setHomeProjects] = useState(getHomeProjects);
  const [homeArticles, setHomeArticles] = useState(getHomeArticles);

  const [portfolioIndex, setPortfolioIndex] = useState(0);
  const [portfolioItemsPerView, setPortfolioItemsPerView] = useState(2);
  const [isPortfolioPaused, setIsPortfolioPaused] = useState(false);
  const portfolioContainerRef = useRef<HTMLDivElement>(null);
  const [portfolioWidth, setPortfolioWidth] = useState(0);

  // Mobile News Carousel state
  const [newsIndex, setNewsIndex] = useState(0);
  const newsContainerRef = useRef<HTMLDivElement>(null);
  const [newsWidth, setNewsWidth] = useState(0);
  const newsTouchStartX = useRef<number>(0);
  const newsTouchStartY = useRef<number>(0);

  useEffect(() => {
    const handleUpdate = () => {
      setHomeProjects(getHomeProjects());
      setHomeArticles(getHomeArticles());
    };
    window.addEventListener('mba_projects_updated', handleUpdate);
    window.addEventListener('mba_articles_updated', handleUpdate);
    return () => {
      window.removeEventListener('mba_projects_updated', handleUpdate);
      window.removeEventListener('mba_articles_updated', handleUpdate);
    };
  }, []);

  useEffect(() => {
    const updateDimensions = () => {
      if (portfolioContainerRef.current) {
        setPortfolioWidth(portfolioContainerRef.current.clientWidth);
      }
      if (newsContainerRef.current) {
        setNewsWidth(newsContainerRef.current.clientWidth);
      }

      if (window.innerWidth < 640) {
        setPortfolioItemsPerView(1);
      } else {
        setPortfolioItemsPerView(2);
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    const ro = new ResizeObserver(updateDimensions);
    if (portfolioContainerRef.current) ro.observe(portfolioContainerRef.current);
    if (newsContainerRef.current) ro.observe(newsContainerRef.current);

    return () => {
      window.removeEventListener('resize', updateDimensions);
      ro.disconnect();
    };
  }, []);

  const maxPortfolioIndex = Math.max(0, homeProjects.length - portfolioItemsPerView);

  useEffect(() => {
    setPortfolioIndex((prev) => Math.min(prev, maxPortfolioIndex));
  }, [maxPortfolioIndex]);

  const gap = 24;
  const portfolioCardWidth = portfolioWidth > 0 
    ? (portfolioItemsPerView === 1 ? portfolioWidth : (portfolioWidth - (portfolioItemsPerView - 1) * gap) / portfolioItemsPerView)
    : 0;
  const portfolioStep = portfolioCardWidth + gap;
  const portfolioX = -(portfolioIndex * portfolioStep);

  // News mobile slider calculations
  const visibleNews = homeArticles.slice(0, 3);
  const maxNewsIndex = Math.max(0, visibleNews.length - 1);
  const newsStep = newsWidth + 16;
  const newsX = -(newsIndex * newsStep);

  const handleNextNews = () => {
    setNewsIndex((prev) => (prev >= maxNewsIndex ? 0 : prev + 1));
  };

  const handlePrevNews = () => {
    setNewsIndex((prev) => (prev <= 0 ? maxNewsIndex : prev - 1));
  };

  // Autoplay automatico a intervallo per il carosello progetti
  useEffect(() => {
    if (isPortfolioPaused || homeProjects.length <= portfolioItemsPerView) return;

    const interval = setInterval(() => {
      setPortfolioIndex((prev) => (prev >= maxPortfolioIndex ? 0 : prev + 1));
    }, 4500);

    return () => clearInterval(interval);
  }, [isPortfolioPaused, homeProjects.length, portfolioItemsPerView, maxPortfolioIndex]);

  const handleNextPortfolio = () => {
    setPortfolioIndex((prev) => (prev >= maxPortfolioIndex ? 0 : prev + 1));
  };

  const handlePrevPortfolio = () => {
    setPortfolioIndex((prev) => (prev <= 0 ? maxPortfolioIndex : prev - 1));
  };

  // Touch Swipe Refs for Mobile Portfolio
  const portfolioTouchStartX = useRef<number>(0);
  const portfolioTouchStartY = useRef<number>(0);

  return (
    <div className="bg-white selection:bg-navy selection:text-white overflow-x-hidden font-outfit">
      
      {/* ── 1. CINEMATIC HERO ── */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] md:min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#1B2A4A]">
        <div className="absolute inset-0 z-0">
          <motion.img 
            src="/media/header_2.jpg" 
            alt="MBA Progetti Studio Tecnico"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#1B2A4A]/55 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1B2A4A]/85 via-[#1B2A4A]/35 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-12 sm:h-16 bg-gradient-to-b from-transparent to-white/80 pointer-events-none" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-5 sm:px-6 max-w-6xl mx-auto pt-28 sm:pt-44 md:pt-52 pb-16 sm:pb-20 flex flex-col items-center">
          <div className="flex flex-col items-center w-full">
            {/* 2 righe grandi e ariose su mobile, 1 sola riga su tablet/desktop */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="text-white text-[36px] min-[380px]:text-[42px] sm:text-5xl md:text-[58px] lg:text-[68px] xl:text-[74px] font-light uppercase tracking-[0.18em] sm:tracking-[0.22em] md:tracking-[0.26em] lg:tracking-[0.3em] leading-[1.15] sm:leading-[1.08] mb-6 sm:mb-7 font-outfit text-center sm:whitespace-nowrap"
            >
              <span className="block sm:inline">PROGETTIAMO</span>{' '}
              <span className="block sm:inline mt-1 sm:mt-0">IL FUTURO</span>
            </motion.h1>

            {/* Sottotitolo / Paragrafo */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-white/95 text-[15px] sm:text-[17px] md:text-[18px] font-normal max-w-[340px] sm:max-w-2xl leading-[1.65] mb-8 sm:mb-9 font-outfit text-center"
            >
              Affianchiamo le imprese nella costruzione di offerte tecniche capaci di generare nuove opportunità di lavoro. Ogni aggiudicazione è il risultato di un percorso costruito insieme e un nuovo punto di partenza per crescere.
            </motion.p>

            {/* Pulsanti CTA affiancati orizzontalmente */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto"
            >
              <Link 
                to="/studio" 
                className="w-full max-w-[260px] sm:w-[215px] h-[46px] border border-white/60 hover:border-white hover:bg-white/10 hover:-translate-y-0.5 text-white px-5 rounded-[2px] flex items-center justify-between text-[11px] sm:text-[12px] font-medium tracking-[0.2em] uppercase transition-all shadow-2xs group font-outfit"
              >
                <span>LO STUDIO</span>
                <CaretRight size={15} className="group-hover:translate-x-1 transition-transform opacity-90" />
              </Link>
              <Link 
                to="/servizi/gare" 
                className="w-full max-w-[260px] sm:w-[215px] h-[46px] border border-white/60 hover:border-white hover:bg-white/10 hover:-translate-y-0.5 text-white px-5 rounded-[2px] flex items-center justify-between text-[11px] sm:text-[12px] font-medium tracking-[0.2em] uppercase transition-all shadow-2xs group font-outfit"
              >
                <span>GARE OEV</span>
                <CaretRight size={15} className="group-hover:translate-x-1 transition-transform opacity-90" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2. SPECIALISTI IN OFFERTE TECNICHE MIGLIORATIVE ── */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <motion.div {...fadeUp} className="text-left mb-10">
            <span className="sec-tag mb-4 shadow-2xs">
              GARE OEV
            </span>
            <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-[38px] font-bold tracking-[0.04em] uppercase leading-[1.15] mb-5">
              SPECIALISTI IN OFFERTE TECNICHE MIGLIORATIVE
            </h2>
            <p className="text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7] w-full">
              Mettiamo al servizio dei nostri clienti <strong className="font-bold text-[#1B2A4A]">oltre dieci anni di esperienza</strong> nel settore degli appalti pubblici, traducendo competenza tecnica e visione strategica in offerte migliori, più competitive e <strong className="font-bold text-[#1B2A4A]">orientate al massimo punteggio</strong>.
            </p>
          </motion.div>

          {/* 6 Stats / KPI Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-4 my-12">
            <StatItem icon={Calendar} value="+10" label="ANNI DI ESPERIENZA" index={0} />
            <StatItem icon={PodiumStarIcon} value="63%" label="GARE SUL PODIO" index={1} />
            <StatItem icon={Medal} value="38%" label="GARE AGGIUDICATE" index={2} />
            <StatItem icon={Clock} value="100%" label="RISPETTO DEI TEMPI" index={3} />
            <StatItem icon={Buildings} value="+40" label="IMPRESE CLIENTI" index={4} />
            <StatItem icon={Users} value="+10" label="COLLABORATORI" index={5} />
          </div>

          {/* Interstitial Paragraph */}
          <motion.p {...fadeUp} className="text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7] mb-12 text-left w-full">
            Lo studio adotta un <strong className="font-bold text-[#1B2A4A]">approccio selettivo</strong> nella redazione delle offerte tecniche, <strong className="font-bold text-[#1B2A4A]">orientato alla qualità della proposta e non alla produzione seriale</strong>. Ogni intervento è sviluppato con un <strong className="font-bold text-[#1B2A4A]">approfondimento progettuale mirato</strong>, finalizzato a massimizzare la coerenza e l'efficacia delle soluzioni migliorative.
          </motion.p>

          {/* 3 Feature Cards (ANALIZZIAMO / PROGETTIAMO / VALORIZZIAMO) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: FileMagnifyingGlass,
                title: 'ANALIZZIAMO',
                text: (
                  <>
                    Ogni disciplinare e progetto esecutivo vengono esaminati con metodo per individuare <strong className="font-bold text-[#1B2A4A]">criteri premianti, vincoli tecnici e margini di miglioramento</strong>.
                  </>
                ),
              },
              {
                icon: CompassTool,
                title: 'PROGETTIAMO',
                text: (
                  <>
                    Elaboriamo soluzioni migliorative basate su <strong className="font-bold text-[#1B2A4A]">coerenza tecnica e fattibilità operativa</strong>, integrando architettura, strutture ed impianti.
                  </>
                ),
              },
              {
                icon: Article,
                title: 'VALORIZZIAMO',
                text: (
                  <>
                    Trasformiamo i contenuti tecnici in <strong className="font-bold text-[#1B2A4A]">documentazione chiara e immediatamente valutabile</strong> per agevolare la commissione giudicatrice.
                  </>
                ),
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 36, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -6 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white border border-[#dfe3ea] p-8 sm:p-10 rounded-[2px] flex flex-col justify-between hover:border-[#F5C400] hover:shadow-md transition-all group"
                >
                  <div>
                    <div className="w-[52px] h-[52px] bg-[#1B2A4A] group-hover:bg-[#F5C400] group-hover:text-[#1B2A4A] text-white flex items-center justify-center rounded-[2px] mb-7 transition-colors duration-300">
                      <Icon size={26} weight="regular" className="group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <h3 className="text-[#1B2A4A] text-[18px] sm:text-[19px] font-bold tracking-[0.05em] uppercase mb-3">
                      {card.title}
                    </h3>
                    <p className="text-[#3d4a66] text-[15px] sm:text-[16px] font-normal leading-[1.65]">
                      {card.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 3. I NOSTRI PROGETTI & APPALTI (PORTFOLIO CAROUSEL) ── */}
      <section className="py-16 md:py-24 bg-white border-t border-[#dfe3ea] overflow-hidden" id="portfolio-home">
        <div className="px-6 max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div {...fadeUp} className="mb-10">
            <span className="sec-tag mb-4 shadow-2xs">
              ALCUNI RISULTATI
            </span>
            <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15] mb-4">
              I NOSTRI PROGETTI &amp; APPALTI
            </h2>
            <p className="text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7] w-full">
              Esplora le <strong className="font-semibold text-[#1B2A4A]">offerte migliorative</strong> ed i progetti firmati dallo studio.
            </p>
          </motion.div>

          {/* Slider Track */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            ref={portfolioContainerRef}
            className="overflow-hidden relative touch-pan-y"
            onMouseEnter={() => setIsPortfolioPaused(true)}
            onMouseLeave={() => setIsPortfolioPaused(false)}
            onTouchStart={(e) => {
              setIsPortfolioPaused(true);
              portfolioTouchStartX.current = e.touches[0].clientX;
              portfolioTouchStartY.current = e.touches[0].clientY;
            }}
            onTouchEnd={(e) => {
              setIsPortfolioPaused(false);
              const deltaX = portfolioTouchStartX.current - e.changedTouches[0].clientX;
              const deltaY = portfolioTouchStartY.current - e.changedTouches[0].clientY;
              if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 40) {
                if (deltaX > 0) {
                  handleNextPortfolio();
                } else {
                  handlePrevPortfolio();
                }
              }
            }}
          >
            <motion.div 
              animate={{ x: portfolioX }}
              transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
              className="flex gap-6"
            >
              {homeProjects.map((p) => (
                <div 
                  key={p.id} 
                  style={{ width: portfolioCardWidth > 0 ? `${portfolioCardWidth}px` : '100%' }}
                  className="shrink-0"
                >
                  <ProjectCard 
                    id={p.id}
                    title={p.title}
                    cat={p.category}
                    img={p.image}
                    pos={p.location}
                    rank={p.rank}
                    amount={p.amount}
                  />
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Bottom Bar: CTA on Left, Carousel Controls on Right */}
          <div className="mt-8 sm:mt-10 flex flex-row items-center justify-between gap-3 sm:gap-4">
            <Link 
              to="/portfolio" 
              className="border border-[#1B2A4A]/25 hover:border-[#F5C400] hover:bg-[#F5C400] hover:text-[#1B2A4A] bg-white h-[48px] sm:h-[52px] px-4 sm:px-[26px] py-[14px] text-[12px] tracking-[0.16em] sm:tracking-[0.2em] uppercase font-semibold text-[#1B2A4A] transition-all rounded-[2px] shadow-2xs inline-flex items-center justify-between gap-4 sm:min-w-[240px] group flex-1 sm:flex-initial"
            >
              <span className="truncate">TUTTI I PROGETTI</span>
              <CaretRight size={15} className="group-hover:translate-x-1 transition-transform shrink-0" />
            </Link>

            <div className="flex items-center justify-end gap-2 sm:gap-3 shrink-0">
              <button 
                onClick={handlePrevPortfolio}
                className="w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] border border-[#1B2A4A]/20 text-[#1B2A4A] hover:border-[#F5C400] hover:bg-[#F5C400] transition-colors bg-white rounded-[2px] shadow-2xs flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Progetto Precedente"
              >
                <CaretLeft size={18} />
              </button>
              <button 
                onClick={handleNextPortfolio}
                className="w-[48px] h-[48px] sm:w-[52px] sm:h-[52px] border border-[#1B2A4A]/20 text-[#1B2A4A] hover:border-[#F5C400] hover:bg-[#F5C400] transition-colors bg-white rounded-[2px] shadow-2xs flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Progetto Successivo"
              >
                <CaretRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. SIMULATORE DEL PUNTEGGIO ECONOMICO ── */}
      <section className="py-16 md:py-24 bg-white border-t border-[#dfe3ea]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Text & CTA */}
            <motion.div
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="sec-tag shadow-2xs">
                IL SIMULATORE
              </span>
              <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15]">
                SIMULATORE DEL PUNTEGGIO ECONOMICO
              </h2>
              <p className="text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7]">
                Uno strumento esclusivo sviluppato per calcolare in tempo reale il punteggio economico della tua offerta nelle gare OEPV. Inserisci ribasso, importi a base di gara e seleziona la formula di attribuzione (interdittiva, quadratica o bilineare) per simulare scenari competitivi e massimizzare la probabilità di aggiudicazione.
              </p>
              <div className="pt-2">
                <Link 
                  to="/simulatore" 
                  className="btn-ghost-dark group w-full max-w-[280px] sm:w-[270px] h-[52px] px-[26px] py-[15px] text-[12px] font-semibold tracking-[0.2em] uppercase rounded-[2px] inline-flex items-center justify-between gap-4 transition-all shadow-2xs"
                >
                  <span>ACCEDI AL SIMULATORE</span>
                  <CaretRight size={16} className="group-hover:translate-x-1 transition-transform inline-block shrink-0" />
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Simulator Mockup Image */}
            <motion.div
              initial={{ opacity: 0, x: 32, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative group overflow-hidden rounded-[2px] border border-[#dfe3ea] shadow-lg bg-white">
                <img 
                  src="/media/simulator_preview.jpg" 
                  alt="Simulatore Punteggio Economico MBA Progetti" 
                  className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/20 via-transparent to-transparent pointer-events-none" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── 5. SOLUZIONI INTEGRATE ── */}
      <section className="py-16 md:py-24 bg-white border-t border-[#dfe3ea]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div {...fadeUp} className="mb-12">
            <span className="sec-tag mb-4 shadow-2xs">
              ALTRI SERVIZI
            </span>
            <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15] mb-4">
              SOLUZIONI INTEGRATE
            </h2>
            <p className="text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7] w-full">
              Un approccio multidisciplinare che unisce rilievo digitale, modellazione BIM e progettazione avanzata.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ServiceBentoCard 
              index={0}
              icon={PencilLine}
              title="PROGETTAZIONE" 
              link="/servizi/progettazione"
              desc="Edifici pubblici e privati, ristrutturazioni, interior design."
            />
            <ServiceBentoCard 
              index={1}
              icon={Crosshair}
              title="RILIEVI" 
              link="/servizi/rilievi"
              desc="Digitalizzazione del costruito tramite Laser Scanner 3D e droni."
            />
            <ServiceBentoCard 
              index={2}
              icon={Cube}
              title="SERVIZI BIM" 
              link="/servizi/bim"
              desc="Modellazione informativa e gestione dei processi BIM per ogni fase."
            />
          </div>
        </div>
      </section>

      {/* ── 6. MBA NEWS ── */}
      <section className="py-16 md:py-24 bg-white border-t border-[#dfe3ea]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <motion.div {...fadeUp} className="mb-10">
            <span className="sec-tag mb-4 shadow-2xs">
              NEWS
            </span>
            <h2 className="text-[#1B2A4A] text-2xl sm:text-3xl md:text-[38px] font-bold uppercase tracking-[0.04em] leading-[1.15] mb-4">
              MBA NEWS
            </h2>
            <p className="text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7] w-full">
              Normativa, strategie e prospettive sugli appalti pubblici.
            </p>
          </motion.div>

          {/* Mobile: Carosello Orizzontale Swipeable */}
          <div className="md:hidden">
            <div
              ref={newsContainerRef}
              className="overflow-hidden relative touch-pan-y"
              onTouchStart={(e) => {
                newsTouchStartX.current = e.touches[0].clientX;
                newsTouchStartY.current = e.touches[0].clientY;
              }}
              onTouchEnd={(e) => {
                const deltaX = newsTouchStartX.current - e.changedTouches[0].clientX;
                const deltaY = newsTouchStartY.current - e.changedTouches[0].clientY;
                if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 40) {
                  if (deltaX > 0) {
                    handleNextNews();
                  } else {
                    handlePrevNews();
                  }
                }
              }}
            >
              <motion.div
                animate={{ x: newsX }}
                transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.45 }}
                className="flex gap-4"
              >
                {visibleNews.map((art, idx) => (
                  <div
                    key={art.id}
                    style={{ width: newsWidth > 0 ? `${newsWidth}px` : '100%' }}
                    className="shrink-0"
                  >
                    <NewsCard art={art} idx={idx} />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Controlli Mobile + CTA */}
            <div className="mt-8 flex items-center justify-between gap-3">
              <Link 
                to="/news" 
                className="border border-[#1B2A4A]/25 hover:border-[#F5C400] hover:bg-[#F5C400] hover:text-[#1B2A4A] bg-white h-[48px] px-4 py-[14px] text-[12px] tracking-[0.16em] uppercase font-semibold text-[#1B2A4A] transition-all rounded-[2px] shadow-2xs inline-flex items-center justify-between gap-3 group flex-1"
              >
                <span className="truncate">TUTTE LE NEWS</span>
                <CaretRight size={15} className="group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePrevNews}
                  className="w-[48px] h-[48px] border border-[#1B2A4A]/20 text-[#1B2A4A] hover:border-[#F5C400] hover:bg-[#F5C400] transition-colors bg-white rounded-[2px] shadow-2xs flex items-center justify-center cursor-pointer"
                  aria-label="Notizia Precedente"
                >
                  <CaretLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNextNews}
                  className="w-[48px] h-[48px] border border-[#1B2A4A]/20 text-[#1B2A4A] hover:border-[#F5C400] hover:bg-[#F5C400] transition-colors bg-white rounded-[2px] shadow-2xs flex items-center justify-center cursor-pointer"
                  aria-label="Notizia Successiva"
                >
                  <CaretRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Desktop: Griglia 3 Articoli Editorial */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
            {visibleNews.map((art, idx) => (
              <motion.div
                key={art.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                <NewsCard art={art} idx={idx} />
              </motion.div>
            ))}
          </div>

          {/* Desktop Bottom Bar CTA */}
          <div className="hidden md:block mt-10">
            <Link 
              to="/news" 
              className="border border-[#1B2A4A]/25 hover:border-[#F5C400] hover:bg-[#F5C400] hover:text-[#1B2A4A] bg-white h-[52px] px-[26px] py-[14px] text-[12px] tracking-[0.2em] uppercase font-semibold text-[#1B2A4A] transition-all rounded-[2px] shadow-2xs inline-flex items-center justify-between gap-4 min-w-[240px] group"
            >
              <span>TUTTE LE NEWS</span>
              <CaretRight size={15} className="group-hover:translate-x-1 transition-transform shrink-0" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

// ── SUB-COMPONENTS ──

function NewsCard({ art, idx }: { art: any; idx: number }) {
  const num = String(idx + 1).padStart(2, '0');
  return (
    <Link
      to={`/news/${art.slug}`}
      className="group flex flex-col justify-between h-full"
    >
      <div>
        <div className="aspect-[16/10] bg-white border border-[#dfe3ea] overflow-hidden rounded-[2px] mb-4">
          <img
            src={art.coverImage}
            alt={art.title}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
          />
        </div>
        <span className="text-[#7b869d] text-[12px] font-semibold uppercase tracking-[0.18em] block mb-2">
          {num} / {art.category}
        </span>
        <h3 className="text-[#1B2A4A] text-[18px] sm:text-[20px] font-bold leading-snug group-hover:text-[#1B2A4A]/75 transition-colors line-clamp-2 mb-2">
          {art.title}
        </h3>
        <p className="text-[#3d4a66] text-[15px] sm:text-[16px] font-normal leading-relaxed line-clamp-2 mb-5">
          {art.excerpt}
        </p>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[#dfe3ea]/70">
        <span className="text-[#7b869d] text-[13px]">
          {art.readTime || '5 min di lettura'}
        </span>
        <span className="w-9 h-9 bg-[#F5C400] text-[#1B2A4A] flex items-center justify-center rounded-[2px] group-hover:bg-[#1B2A4A] group-hover:text-white transition-colors">
          <ArrowUpRight size={16} weight="bold" />
        </span>
      </div>
    </Link>
  );
}

function PodiumStarIcon({ size = 26, className = "" }: { size?: number; className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1.6" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <polygon points="12 1.5 13.1 4.5 16.3 4.5 13.7 6.4 14.7 9.4 12 7.5 9.3 9.4 10.3 6.4 7.7 4.5 10.9 4.5 12 1.5" />
      <rect x="8.5" y="10.5" width="7" height="12" />
      <rect x="2.5" y="13.5" width="6" height="9" />
      <rect x="15.5" y="15.5" width="6" height="7" />
    </svg>
  );
}

function StatItem({ icon: Icon, value, label, index = 0 }: { icon: any; value: string; label: string; index?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  const numericValue = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0;
  const prefix = value.startsWith('+') ? '+' : '';
  const suffix = value.endsWith('%') ? '%' : '';

  useEffect(() => {
    if (isInView) {
      const end = numericValue;
      if (end === 0) return;

      const duration = 1200;
      const steps = 35;
      const stepTime = duration / steps;
      const increment = end / steps;
      let current = 0;

      const timer = setInterval(() => {
        current++;
        if (current >= steps) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(increment * current));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, numericValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="text-center p-2 flex flex-col items-center group"
    >
      <div className="text-[#1B2A4A] mb-3 flex items-center justify-center h-7 transition-transform duration-300 group-hover:scale-110">
        <Icon size={26} weight="regular" />
      </div>
      <div className="text-[#1B2A4A] text-3xl sm:text-4xl md:text-[44px] font-bold tracking-tight leading-none mb-2 font-outfit tabular-nums">
        {prefix}{isInView ? count : 0}{suffix}
      </div>
      <div className="text-[#7b869d] text-[12px] font-semibold uppercase tracking-[0.18em] leading-tight font-outfit">
        {label}
      </div>
    </motion.div>
  );
}

function ProjectCard({ id, title, cat, img, pos, rank, amount }: any) {
  const metaParts: string[] = [];
  if (amount) metaParts.push(amount.startsWith('€') ? amount : `€ ${amount}`);
  if (rank) {
    metaParts.push(rank.toUpperCase());
  } else if (cat) {
    metaParts.push(cat.toUpperCase());
  }
  const metaLine = metaParts.join(' · ');

  return (
    <Link to={`/portfolio/${id}`} className="block group bg-white border border-[#dfe3ea] hover:border-[#F5C400] rounded-[2px] overflow-hidden shadow-2xs hover:shadow-md transition-all h-full">
      <div className="relative aspect-[16/10] bg-white overflow-hidden">
        <img 
          src={img} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>
      <div className="p-6 sm:p-7 space-y-2.5">
        {metaLine && (
          <span className="text-[#1B2A4A] text-[13px] font-bold uppercase tracking-[0.14em] block font-outfit">
            {metaLine}
          </span>
        )}
        <h3 className="text-[#1B2A4A] text-lg sm:text-xl lg:text-[22px] font-bold leading-snug group-hover:text-[#1B2A4A]/75 transition-colors line-clamp-2 font-outfit uppercase">
          {title}
        </h3>
        <p className="text-[#7b869d] text-[14px] font-normal font-outfit">
          {pos}
        </p>
      </div>
    </Link>
  );
}

function ServiceBentoCard({ icon: Icon, title, link, desc, index }: { icon: any; title: string; link: string; desc: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -6 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to={link} className="p-8 bg-white border border-[#dfe3ea] rounded-[2px] flex flex-col justify-between group hover:border-[#F5C400] hover:shadow-md transition-all h-[320px]">
        <div>
          <div className="w-12 h-12 bg-[#1B2A4A] text-white flex items-center justify-center rounded-[2px] mb-6 shadow-2xs group-hover:bg-[#F5C400] group-hover:text-[#1B2A4A] transition-colors">
            <Icon size={22} weight="regular" />
          </div>
          <h3 className="text-[#1B2A4A] text-[18px] sm:text-[19px] font-bold uppercase tracking-[0.05em] mb-3 font-outfit">
            {title}
          </h3>
          <p className="text-[#3d4a66] text-[15px] sm:text-[16px] font-normal leading-[1.65] font-outfit">
            {desc}
          </p>
        </div>
        <div className="flex items-center justify-between text-[#1B2A4A] text-[12px] font-bold uppercase tracking-[0.18em] font-outfit pt-6 border-t border-[#dfe3ea]">
          <span className="border-b-2 border-[#F5C400] pb-0.5">SCOPRI IL SETTORE</span>
          <CaretRight size={15} weight="bold" className="text-[#1B2A4A] group-hover:translate-x-1 transition-transform" />
        </div>
      </Link>
    </motion.div>
  );
}
