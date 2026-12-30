import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTIONS } from '../data/collections';
import { getProductsByCollection } from '../data/products';
import NewsletterSection from '../components/common/NewsletterSection';
import { useEditorialMotion } from '../hooks/useEditorialMotion';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Collections() {
  useDocumentTitle('Collections');
  const scopeRef = useEditorialMotion([]);

  return (
    <div ref={scopeRef} className="page-enter w-full">
      {/* Header */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-16 pb-14 border-b border-espresso/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-4">
            <p className="editorial-label text-electric">Seasonal Archives · Four Editions</p>
            <h1 className="text-display-lg text-espresso">
              CURATED FOR <span className="font-italic-editorial font-normal">your mood.</span>
            </h1>
          </div>
          <p className="lg:col-span-4 text-sm sm:text-base text-espresso/75 leading-relaxed">
            Four distinct editorial stories conceived around light, pigment, and effortless silhouette. Select a chapter to enter its dedicated edit.
          </p>
        </div>
      </section>

      {/* Asymmetrical Magazine Grid */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-20">
          {COLLECTIONS.map((col, idx) => {
            const count = getProductsByCollection(col.slug).length;
            return (
              <article
                key={col.id}
                data-reveal="up"
                data-reveal-delay={idx % 2 === 1 ? '0.12' : '0'}
                className={`${col.layoutSpan} group flex flex-col`}
              >
                <Link to={`/collections/${col.slug}`} className="block relative img-frame aspect-[4/3] lg:aspect-[5/4] w-full">
                  <img
                    src={col.image}
                    alt={col.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top img-zoom"
                  />
                  <span
                    className="absolute top-4 left-4 px-3 py-1.5 editorial-label text-[10px]"
                    style={{ backgroundColor: col.accentBlock, color: col.accentText }}
                  >
                    {col.number} · {col.accentLabel}
                  </span>
                </Link>

                <div className="pt-6 space-y-4 border-b border-espresso/15 pb-7 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <Link
                        to={`/collections/${col.slug}`}
                        className="font-display text-3xl sm:text-4xl text-espresso group-hover:text-tomato transition-colors"
                      >
                        {col.title}
                      </Link>
                      <span className="editorial-label text-espresso/50 shrink-0">
                        {count} {count === 1 ? 'Piece' : 'Pieces'}
                      </span>
                    </div>
                    <p className="font-italic-editorial text-xl text-espresso/75">{col.subtitle}</p>
                    <p className="text-sm text-espresso/70 leading-relaxed max-w-2xl">
                      {col.description}
                    </p>
                  </div>

                  <div className="pt-3 flex items-center justify-between gap-4">
                    <span className="text-xs text-espresso/55 italic">{col.moodNote}</span>
                    <Link
                      to={`/collections/${col.slug}`}
                      className="link-editorial text-espresso hover:text-tomato shrink-0"
                    >
                      Explore Collection <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
