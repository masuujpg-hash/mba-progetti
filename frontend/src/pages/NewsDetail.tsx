import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Quotes } from '@phosphor-icons/react';
import { getStoredArticles } from '../lib/contentStore';

export default function NewsDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const allArticles = getStoredArticles();
  const article = allArticles.find((a) => a.slug === slug || a.id === slug);

  if (!article) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 pt-28 pb-20 text-center font-outfit bg-white">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#1B2A4A] mb-3">
          Articolo non trovato
        </h1>
        <p className="text-[#3d4a66] mb-6">
          L'articolo richiesto non è disponibile o è stato rimosso.
        </p>
        <Link
          to="/news"
          className="border border-[#1B2A4A]/25 hover:border-[#F5C400] text-[#1B2A4A] hover:text-[#F5C400] px-6 py-3 rounded-[2px] text-xs font-medium uppercase tracking-[0.2em] transition-colors"
        >
          Torna a MBA News
        </Link>
      </div>
    );
  }

  const relatedArticles = allArticles.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <div className="bg-white selection:bg-navy selection:text-white font-outfit">
      <article className="pt-28 sm:pt-36 pb-20 px-6 max-w-3xl mx-auto">

        {/* Top Bar: Indietro + Categoria */}
        <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-[#dfe3ea] text-xs">
          <button
            type="button"
            onClick={() => navigate('/news')}
            className="inline-flex items-center gap-2 text-[#7b869d] hover:text-[#1B2A4A] transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} weight="bold" />
            <span>Indietro</span>
          </button>
          <span className="text-[#7b869d] font-medium">
            {article.category}
          </span>
        </div>

        {/* Titolo, Sottotitolo, Metadati */}
        <header className="mb-8">
          <h1 className="text-[#1B2A4A] text-3xl sm:text-4xl md:text-[42px] font-bold leading-[1.15] tracking-tight mb-4">
            {article.title}
          </h1>
          <p className="text-[#3d4a66] text-base sm:text-[17px] font-normal leading-[1.6] mb-6">
            {article.excerpt}
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#7b869d] pt-4 border-t border-[#dfe3ea]">
            <span className="font-semibold text-[#1B2A4A]">{article.author || 'MBA Progetti'}</span>
            <span>·</span>
            <span>{article.publishedAt}</span>
            <span>·</span>
            <span>{article.readTime || '5 min di lettura'}</span>
          </div>
        </header>

        {/* Immagine di Copertina */}
        <div className="aspect-[16/10] w-full overflow-hidden rounded-[2px] bg-[#f4f6f9] mb-10">
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Corpo Articolo Strutturato */}
        {article.sections && article.sections.length > 0 ? (
          <div className="space-y-8">
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                {section.heading && (
                  <h2 className="text-[#1B2A4A] text-xl sm:text-2xl font-bold leading-snug pt-2">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-[#3d4a66] text-[16px] leading-[1.75]">
                    {p}
                  </p>
                ))}
                {section.quote && (
                  <blockquote className="my-6 py-2">
                    <Quotes size={24} weight="fill" className="text-[#F5C400] mb-2" />
                    <p className="text-[#1B2A4A] text-lg sm:text-[19px] font-medium leading-[1.5]">
                      {section.quote}
                    </p>
                  </blockquote>
                )}
              </section>
            ))}

            {article.conclusion && (
              <div className="mt-10 p-6 sm:p-8 bg-[#f8f9fb] border border-[#dfe3ea] rounded-[2px]">
                <p className="text-[#1B2A4A] text-[15px] sm:text-base font-normal leading-[1.7]">
                  {article.conclusion}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-[#3d4a66] text-[16px] leading-[1.75] whitespace-pre-line">
            {article.content}
          </div>
        )}

        {/* Leggi Anche */}
        {relatedArticles.length > 0 && (
          <div className="mt-16 pt-8 border-t border-[#dfe3ea]">
            <span className="text-[#7b869d] text-xs font-medium block mb-5">
              Leggi anche
            </span>
            <div className="space-y-5">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/news/${rel.slug}`}
                  className="block group"
                >
                  <span className="text-[#7b869d] text-[11px] uppercase tracking-[0.15em] block mb-1">
                    {rel.category}
                  </span>
                  <span className="text-[#1B2A4A] text-base sm:text-[17px] font-bold group-hover:text-[#F5C400] transition-colors">
                    {rel.title}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

      </article>
    </div>
  );
}
