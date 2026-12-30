import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X, Clock } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import NewsletterSection from '../components/common/NewsletterSection';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Journal() {
  useDocumentTitle('The Journal');
  const [activeArticle, setActiveArticle] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && activeArticle) setActiveArticle(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = activeArticle ? 'hidden' : '';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeArticle]);

  const lead = ARTICLES[0];
  const rest = ARTICLES.slice(1);

  return (
    <div className="page-enter w-full">
      {/* Header */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-16 pb-12 border-b border-espresso/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="editorial-label text-tomato">Issue 01 · Fashion &amp; Culture Magazine</p>
            <h1 className="text-display-lg text-espresso">
              The VELORA <span className="font-italic-editorial font-normal">Journal.</span>
            </h1>
          </div>
          <p className="lg:col-span-4 text-sm text-espresso/75 leading-relaxed">
            Essays on personal style, Mediterranean colour palettes, thoughtful tailoring, and slow living.
          </p>
        </div>
      </section>

      {/* Featured Lead Story */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 border-b border-espresso/15">
        <article
          onClick={() => setActiveArticle(lead)}
          className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-7 img-frame aspect-[4/3]">
            <img
              src={lead.image}
              alt={lead.title}
              className="w-full h-full object-cover img-zoom"
            />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.15em] text-espresso/55">
              <span className="px-2.5 py-1 bg-tomato text-white font-semibold">{lead.category}</span>
              <span>{lead.date}</span>
              <span>· {lead.readTime}</span>
            </div>
            <h2 className="text-display-md text-espresso group-hover:text-tomato transition-colors">
              {lead.title}
            </h2>
            <p className="text-base text-espresso/75 leading-relaxed">{lead.excerpt}</p>
            <p className="text-xs text-espresso/55">By {lead.author}</p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveArticle(lead);
              }}
              className="link-editorial text-espresso hover:text-tomato pt-2"
            >
              Read Full Story <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </article>
      </section>

      {/* Remaining Editorial Articles */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {rest.map((art) => (
            <article
              key={art.id}
              onClick={() => setActiveArticle(art)}
              className="group cursor-pointer flex flex-col justify-between border-b border-espresso/15 pb-7"
            >
              <div className="space-y-5">
                <div className="img-frame aspect-[4/3]">
                  <img
                    src={art.image}
                    alt={art.title}
                    loading="lazy"
                    className="w-full h-full object-cover img-zoom"
                  />
                </div>
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-espresso/55">
                  <span
                    className="inline-block w-2 h-2 rounded-full"
                    style={{ backgroundColor: art.accent }}
                  />
                  <span className="font-semibold text-espresso/80">{art.category}</span>
                  <span>·</span>
                  <span>{art.date}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-[28px] leading-snug text-espresso group-hover:text-tomato transition-colors">
                  {art.title}
                </h3>
                <p className="text-sm text-espresso/75 leading-relaxed">{art.excerpt}</p>
              </div>

              <div className="pt-5 flex items-center justify-between">
                <span className="text-xs text-espresso/50 inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {art.readTime}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveArticle(art);
                  }}
                  className="link-editorial text-espresso hover:text-tomato"
                >
                  Read More <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <NewsletterSection />

      {/* Editorial Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticle.title}
        >
          <button
            type="button"
            onClick={() => setActiveArticle(null)}
            className="absolute inset-0 bg-espresso/60 backdrop-blur-xs"
            aria-label="Close article reader"
          />
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-cream border border-espresso/20 shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="sticky top-4 float-right mr-4 mt-4 z-10 w-10 h-10 bg-cream border border-espresso/20 flex items-center justify-center hover:bg-espresso hover:text-cream transition-colors"
              aria-label="Close article"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-cream-dark -mt-14">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-7 sm:p-12 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.15em] text-espresso/55">
                <span className="text-tomato font-semibold">{activeArticle.category}</span>
                <span>·</span>
                <span>{activeArticle.date}</span>
                <span>·</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl text-espresso leading-[1.08]">
                {activeArticle.title}
              </h2>
              <p className="font-italic-editorial text-xl text-espresso/70 border-b border-espresso/15 pb-6">
                By {activeArticle.author}
              </p>

              <div className="space-y-5 text-base text-espresso/85 leading-[1.8]">
                {activeArticle.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
