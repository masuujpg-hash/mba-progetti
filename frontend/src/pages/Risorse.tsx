import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from '@phosphor-icons/react';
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
  const navigate = useNavigate();
  const [articleList, setArticleList] = useState<Article[]>(getStoredArticles);
  const [selectedCategory, setSelectedCategory] = useState<string>('Tutti');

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
        <span className="text-[#7b869d] text-[12px] font-semibold uppercase tracking-[0.2em] block mb-2">
          APPROFONDIMENTI
        </span>
        <h1 className="text-[#1B2A4A] text-4xl sm:text-5xl md:text-[56px] font-bold uppercase tracking-[0.04em] leading-[1.05] mb-3">
          MBA News
        </h1>
        <p className="text-[#3d4a66] text-[17px] md:text-[18px] font-normal w-full leading-[1.7] mb-10">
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
          <div className="py-16 text-center border border-[#dfe3ea] rounded-[2px] bg-white">
            <p className="text-[#3d4a66] text-[17px]">
              Nessun articolo disponibile per questa categoria al momento.
            </p>
          </div>
        ) : (
          <>
            {/* Articolo Principale in Evidenza (01) */}
            {featuredArticle && (
              <article
                onClick={() => navigate(`/news/${featuredArticle.slug}`)}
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
                    <span className="text-[#7b869d] text-[12px] font-semibold uppercase tracking-[0.2em] block mb-3">
                      01 / {featuredArticle.category}
                    </span>
                    <h2 className="text-[#1B2A4A] text-2xl sm:text-[30px] lg:text-[34px] font-bold leading-[1.2] mb-4 group-hover:text-[#1B2A4A]/75 transition-colors">
                      {featuredArticle.title}
                    </h2>
                    <p className="text-[#3d4a66] text-[16px] sm:text-[17px] font-normal leading-[1.7] mb-8">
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
                      onClick={() => navigate(`/news/${article.slug}`)}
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
                        <span className="text-[#7b869d] text-[12px] font-semibold uppercase tracking-[0.2em] block mb-2.5">
                          {num} / {article.category}
                        </span>
                        <h3 className="text-[#1B2A4A] text-xl sm:text-[22px] font-bold leading-[1.25] mb-3 group-hover:text-[#1B2A4A]/75 transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-[#3d4a66] text-[15px] sm:text-[16px] font-normal leading-[1.65] mb-6 line-clamp-3">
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

    </div>
  );
}
