import { ArrowUpRight } from 'lucide-react';
import SectionLabel from '../components/SectionLabel';
import { ARTICLES } from '../data/articles';

export default function Insights({ onSelectArticle }) {
  return (
    <section
      id="insights"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#111114] py-24 md:py-36 lg:py-44"
    >
      <div className="aurora-container relative z-10">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-8 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-6">
            <SectionLabel>05 / Our Thinking</SectionLabel>
            <h2
              data-reveal="heading"
              className="font-display text-[clamp(2.55rem,6vw,5.4rem)] font-medium leading-[0.95] tracking-[-0.035em] text-[#F5F3F0]"
            >
              <span data-line className="block">
                IDEAS WORTH
              </span>
              <span data-line className="block">
                <span className="font-serif-editorial italic font-normal text-gradient-lavender text-[1.09em]">
                  EXPLORING.
                </span>
              </span>
            </h2>
          </div>

          <p
            data-reveal="solo"
            className="max-w-[38ch] text-[15px] leading-[1.7] text-[#A1A1AA] lg:pb-2"
          >
            Essays, field notes, and perspectives on minimalist systems, choreographed motion, and human-centered engineering.
          </p>
        </div>

        {/* Three editorial previews */}
        <div
          data-reveal-group
          className="grid grid-cols-1 gap-9 md:grid-cols-3 md:gap-8"
        >
          {ARTICLES.map((article) => (
            <article
              key={article.id}
              data-reveal="up"
              className="group flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectArticle(article)}
                data-cursor="READ"
                className="flex h-full flex-col text-left focus-visible:outline-offset-6"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B]">
                  <img
                    src={article.image}
                    alt={article.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/45 via-transparent to-transparent"
                  />
                </div>

                <div className="mt-6 flex flex-1 flex-col border-b border-white/[0.08] pb-6 transition-colors duration-500 group-hover:border-[#A78BFA]/45">
                  <div className="flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                    <span className="text-[#A78BFA]">{article.category}</span>
                    <span>{article.date}</span>
                  </div>

                  <h3 className="mt-4 font-display text-[clamp(1.3rem,1.9vw,1.62rem)] font-medium leading-[1.2] tracking-[-0.02em] text-[#F5F3F0] transition-colors duration-300 group-hover:text-[#A78BFA]">
                    <span className="mr-2 font-normal text-[#A1A1AA]/70 tabular-nums text-[0.78em]">
                      {article.number} —
                    </span>
                    {article.title}
                  </h3>

                  <p className="mt-3 text-[14.5px] leading-[1.68] text-[#A1A1AA]">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-6 text-[11px] font-medium uppercase tracking-[0.2em]">
                    <span className="text-[#A1A1AA]">{article.readTime}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#F5F3F0] transition-colors duration-300 group-hover:text-[#A78BFA]">
                      Read Article
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.7}
                      />
                    </span>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
