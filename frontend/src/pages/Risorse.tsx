import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, CalendarBlank, User } from '@phosphor-icons/react';
import { type Article } from '../data/articles';
import { getStoredArticles } from '../lib/contentStore';

const NEWS_CATEGORIES = [
  'Tutti',
  'Normativa e giurisprudenza',
  'Strategie di gara',
  'Analisi economica',
  'Aggiudicazioni e risultati',
] as const;

export default function Risorse() {
  const [articleList, setArticleList] = useState<Article[]>(getStoredArticles);
  const [selectedCategory, setSelectedCategory] = useState<string>('Tutti');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  useEffect(() => {
    const handleUpdate = () => {
      setArticleList(getStoredArticles());
    };
    window.addEventListener('mba_articles_updated', handleUpdate);
    return () => window.removeEventListener('mba_articles_updated', handleUpdate);
  }, []);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'Tutti') return articleList;
    return articleList.filter((article) => {
      if (article.category === selectedCategory) return true;
      if (selectedCategory === 'Normativa e giurisprudenza' && article.category === 'Normativa') return true;
      if (selectedCategory === 'Strategie di gara' && (article.category === 'Tecnica' || article.category === 'BIM')) return true;
      if (selectedCategory === 'Aggiudicazioni e risultati' && article.category === 'Case Study') return true;
      return false;
    });
  }, [articleList, selectedCategory]);

  const featuredArticle = filteredArticles[0] ?? null;
  const secondaryArticles = filteredArticles.slice(1);

  return (
    <div className="bg-white selection:bg-navy selection:text-white font-outfit">

      {/* ── EDITORIAL HEADER + FILTRI CATEGORIA ── */}
      <section className="pt-28 sm:pt-36 pb-8 px-6 max-w-7xl mx-auto">
        <div className="w-6 h-[2px] bg-[#F5C400] mb-4" />
        <span className="text-[#7b869d] text-[11px] font-medium uppercase tracking-[0.2em] block mb-2">
          APPROFONDIMENTI
        </span>
        <h1 className="text-[#1B2A4A] text-4xl sm:text-5xl md:text-[52px] font-bold tracking-tight leading-[1.08] mb-3">
          MBA News.
        </h1>
        <p className="text-[#3d4a66] text-[15px] sm:text-base font-normal max-w-[62ch] leading-[1.65] mb-10">
          Normativa, strategie e prospettive sugli appalti pubblici.
        </p>

        {/* Tabs Categorie */}
        <div className="flex flex-wrap items-center gap-1 sm:gap-2 pb-4 border-b border-[#dfe3ea]">
          {NEWS_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-[13px] rounded-[2px] transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F5C400] text-[#1B2A4A] font-semibold'
                    : 'text-[#3d4a66] hover:text-[#1B2A4A] hover:bg-[#f8f9fb] font-normal'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* ── ELENCO ARTICOLI ── */}
      <section className="pb-20 sm:pb-28 px-6 max-w-7xl mx-auto">
        {filteredArticles.length === 0 ? (
          <div className="py-16 text-center border border-[#dfe3ea] rounded-[2px] bg-[#f8f9fb]">
            <p className="text-[#3d4a66] text-base">
              Nessun articolo disponibile per questa categoria al momento.
            </p>
          </div>
        ) : (
          <>
            {/* Articolo Principale in Evidenza (01) */}
            {featuredArticle && (
              <article
                onClick={() => setSelectedArticle(featuredArticle)}
                className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-6 pb-12 border-b border-[#dfe3ea]"
              >
                <div className="lg:col-span-6 overflow-hidden rounded-[2px] bg-[#f4f6f9] aspect-[16/10]">
                  <img
                    src={featuredArticle.coverImage}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  />
                </div>
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <span className="text-[#7b869d] text-[11px] font-medium uppercase tracking-[0.2em] block mb-3">
                      01 / {featuredArticle.category}
                    </span>
                    <h2 className="text-[#1B2A4A] text-2xl sm:text-[28px] lg:text-[30px] font-bold leading-[1.2] mb-4 group-hover:text-[#F5C400] transition-colors">
                      {featuredArticle.title}
                    </h2>
                    <p className="text-[#3d4a66] text-[15px] sm:text-base font-normal leading-[1.65] mb-8 max-w-[56ch]">
                      {featuredArticle.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#dfe3ea]/70">
                    <span className="text-[#7b869d] text-xs font-normal">
                      {featuredArticle.readTime || '5 min di lettura'}
                    </span>
                    <span className="w-9 h-9 bg-[#F5C400] text-[#1B2A4A] flex items-center justify-center rounded-[2px] group-hover:bg-[#1B2A4A] group-hover:text-white transition-colors">
                      <ArrowUpRight size={16} weight="bold" />
                    </span>
                  </div>
                </div>
              </article>
            )}

            {/* Articoli Successivi (02, 03, ...) in Griglia a 2 Colonne */}
            {secondaryArticles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 pt-12">
                {secondaryArticles.map((article, idx) => {
                  const num = String(idx + 2).padStart(2, '0');
                  return (
                    <article
                      key={article.id}
                      onClick={() => setSelectedArticle(article)}
                      className="group cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="overflow-hidden rounded-[2px] bg-[#f4f6f9] aspect-[16/10] mb-5">
                          <img
                            src={article.coverImage}
                            alt={article.title}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                          />
                        </div>
                        <span className="text-[#7b869d] text-[11px] font-medium uppercase tracking-[0.2em] block mb-2.5">
                          {num} / {article.category}
                        </span>
                        <h3 className="text-[#1B2A4A] text-xl sm:text-[22px] font-bold leading-[1.25] mb-3 group-hover:text-[#F5C400] transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-[#3d4a66] text-[15px] font-normal leading-[1.65] mb-6 line-clamp-3">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-[#dfe3ea]/70">
                        <span className="text-[#7b869d] text-xs font-normal">
                          {article.readTime || '5 min di lettura'}
                        </span>
                        <span className="w-9 h-9 bg-[#F5C400] text-[#1B2A4A] flex items-center justify-center rounded-[2px] group-hover:bg-[#1B2A4A] group-hover:text-white transition-colors">
                          <ArrowUpRight size={16} weight="bold" />
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </section>

      {/* ── ARTICLE FULL MODAL ── */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-navy/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setSelectedArticle(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white max-w-3xl w-full p-8 sm:p-12 relative my-auto shadow-2xl max-h-[90vh] overflow-y-auto rounded-[2px]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-6 right-6 text-navy/40 hover:text-navy transition-colors p-2 cursor-pointer"
                aria-label="Chiudi articolo"
              >
                <X size={24} />
              </button>

              <span className="bg-[#F5C400] text-white text-[10px] font-bold uppercase tracking-[0.25em] px-3.5 py-1 rounded-[1px] inline-block mb-3 shadow-xs">
                {selectedArticle.category}
              </span>
              <h2 className="text-navy text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight mb-5 leading-tight">
                {selectedArticle.title}
              </h2>

              <div className="flex flex-wrap items-center gap-6 text-[#7b869d] text-xs font-medium uppercase tracking-[0.15em] border-y border-[#1b2a4a]/10 py-4 mb-8">
                <span className="flex items-center gap-2">
                  <CalendarBlank size={16} className="text-[#F5C400]" /> {selectedArticle.publishedAt}
                </span>
                <span className="flex items-center gap-2">
                  <User size={16} className="text-[#F5C400]" /> {selectedArticle.author || 'Redazione MBA'}
                </span>
              </div>

              <div className="aspect-video mb-8 overflow-hidden bg-neutral-100 rounded-[2px]">
                <img src={selectedArticle.coverImage} alt={selectedArticle.title} className="w-full h-full object-cover" />
              </div>

              <p className="text-[#3d4a66] font-normal leading-[1.7] text-base mb-8 whitespace-pre-line">
                {selectedArticle.content}
              </p>

              <div className="pt-6 border-t border-[#1b2a4a]/10 flex justify-end">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="border border-[#1b2a4a]/30 hover:border-[#F5C400] text-[#1b2a4a] hover:text-[#F5C400] px-6 py-3 rounded-[2px] text-[11px] font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  Chiudi Articolo
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
