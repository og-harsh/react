import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X, Clock } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/editorialData.js';

const TAGS = ['ALL', 'ACOUSTICS', 'THERMALS', 'POWER', 'MANIFESTO'];

export default function JournalPage() {
  const [selectedTag, setSelectedTag] = useState('ALL');
  const [activeArticle, setActiveArticle] = useState(null);

  const visibleArticles =
    selectedTag === 'ALL'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.tag === selectedTag);

  useEffect(() => {
    if (!activeArticle) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveArticle(null);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [activeArticle]);

  return (
    <div className="min-h-screen bg-obsidian pt-28 md:pt-36 pb-24 px-6 md:px-10">
      <div className="max-w-[1440px] mx-auto">
        <div className="pb-10 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
              Publications // Lab Essays & Changelogs
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium text-titanium">
              Engineering Journal
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`px-3.5 py-2 font-mono text-[10px] tracking-telemetry uppercase hairline-border transition-colors ${
                  selectedTag === tag
                    ? 'bg-titanium text-obsidian border-titanium font-semibold'
                    : 'bg-graphite text-steel hover:text-titanium'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleArticles.map((article, idx) => (
            <article
              key={article.id}
              onClick={() => setActiveArticle(article)}
              data-cursor="INSPECT"
              className={`group bg-graphite hairline-border hover:border-signal/60 transition-colors cursor-pointer flex flex-col overflow-hidden ${
                idx === 0 && selectedTag === 'ALL' ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
              }`}
            >
              <div
                className={`overflow-hidden bg-obsidian ${
                  idx === 0 && selectedTag === 'ALL'
                    ? 'md:col-span-7 aspect-[16/10] md:aspect-auto md:min-h-[380px]'
                    : 'aspect-[16/10]'
                }`}
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover grayscale contrast-110 brightness-[0.82] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700"
                />
              </div>

              <div
                className={`p-6 md:p-8 flex flex-col justify-between gap-6 ${
                  idx === 0 && selectedTag === 'ALL' ? 'md:col-span-5' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-telemetry uppercase text-steel mb-4">
                    <span className="text-signal">
                      {article.issue} · {article.tag}
                    </span>
                    <span>{article.date}</span>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-medium text-titanium group-hover:text-signal transition-colors leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-steel mt-3 leading-relaxed">{article.excerpt}</p>
                </div>

                <div className="pt-5 hairline-t flex items-center justify-between font-mono text-[10px] tracking-telemetry uppercase">
                  <span className="text-steel flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {article.readTime}
                  </span>
                  <span className="text-titanium group-hover:text-signal flex items-center gap-1.5 transition-colors">
                    Read Essay <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Slide-Over Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <>
            <motion.div
              key="reader-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="fixed inset-0 z-[850] bg-obsidian/80 backdrop-blur-sm"
            />
            <motion.aside
              key="reader-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={activeArticle.title}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-[860] w-full max-w-2xl bg-graphite hairline-l flex flex-col shadow-hud"
            >
              {/* Top Reader Header */}
              <div className="px-6 py-4 hairline-b bg-obsidian/80 flex items-center justify-between shrink-0">
                <span className="font-mono text-[10px] tracking-telemetry uppercase text-signal">
                  {activeArticle.issue} // {activeArticle.tag}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  aria-label="Close reader"
                  className="w-9 h-9 hairline-border hover:border-signal flex items-center justify-center text-titanium"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Essay Body */}
              <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8" data-lenis-prevent>
                <div>
                  <div className="font-mono text-[10px] tracking-telemetry uppercase text-steel mb-3">
                    {activeArticle.date} · {activeArticle.readTime} · {activeArticle.author} ({activeArticle.role})
                  </div>
                  <h2 className="font-display text-3xl md:text-4xl font-medium text-titanium leading-tight">
                    {activeArticle.title}
                  </h2>
                </div>

                <div className="aspect-[16/9] bg-obsidian hairline-border overflow-hidden">
                  <img
                    src={activeArticle.image}
                    alt={activeArticle.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Telemetry Callouts */}
                <div className="grid grid-cols-3 gap-px bg-white/10">
                  {activeArticle.metrics.map((m) => (
                    <div key={m.label} className="bg-obsidian p-4">
                      <div className="tabular-nums-mono text-lg text-signal">{m.value}</div>
                      <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel mt-0.5">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-6">
                  {activeArticle.sections.map((sec) => (
                    <section key={sec.heading}>
                      <h3 className="font-display text-xl text-titanium mb-2.5">
                        {sec.heading}
                      </h3>
                      <p className="text-sm md:text-base text-steel leading-relaxed">
                        {sec.body}
                      </p>
                    </section>
                  ))}
                </div>

                {activeArticle.relatedSlug && (
                  <div className="pt-6 hairline-t flex items-center justify-between gap-4">
                    <div>
                      <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel">
                        Featured Instrument
                      </div>
                      <div className="font-display text-base text-titanium mt-0.5">
                        Inspect engineering blueprint & specs
                      </div>
                    </div>
                    <Link
                      to={`/product/${activeArticle.relatedSlug}`}
                      onClick={() => setActiveArticle(null)}
                      className="px-5 py-3 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase flex items-center gap-1.5 shrink-0"
                    >
                      View Device <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
