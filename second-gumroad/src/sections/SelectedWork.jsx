import { ArrowUpRight } from 'lucide-react';
import SectionLabel from '../components/SectionLabel';
import { PROJECTS } from '../data/projects';

export default function SelectedWork({ onSelectProject }) {
  return (
    <section
      id="work"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#111114] py-24 md:py-36 lg:py-44"
    >
      <div className="aurora-container relative z-10">
        {/* Section Header */}
        <div className="mb-16 flex flex-col gap-8 md:mb-24 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-6">
            <SectionLabel>03 / Selected Projects</SectionLabel>
            <h2
              data-reveal="heading"
              className="font-display text-[clamp(2.65rem,6.3vw,5.6rem)] font-medium leading-[0.94] tracking-[-0.035em] text-[#F5F3F0]"
            >
              <span data-line className="block">
                LESS NOISE.
              </span>
              <span data-line className="block">
                MORE{' '}
                <span className="font-serif-editorial italic font-normal text-gradient-lavender text-[1.09em]">
                  IMPACT.
                </span>
              </span>
            </h2>
          </div>

          <p
            data-reveal="solo"
            className="max-w-[38ch] text-[15px] leading-[1.7] text-[#A1A1AA] lg:pb-2"
          >
            A curated archive of flagship commissions spanning spatial technology, luxury commerce, architecture, and creative culture.
          </p>
        </div>

        {/* Asymmetric editorial gallery */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-12 md:gap-x-10 md:gap-y-24">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`group flex flex-col ${project.gridClass}`}
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                data-cursor="VIEW"
                aria-label={`View ${project.name} case study`}
                className="block w-full text-left focus-visible:outline-offset-8"
              >
                {/* Image container with clip reveal & hover scale */}
                <div
                  data-reveal="clip"
                  className={`relative w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B] ${project.aspect}`}
                >
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.055]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/55 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-35"
                  />

                  {/* Subtle floating corner index */}
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#09090B]/65 px-3.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#F5F3F0] backdrop-blur-md">
                    <span className="tabular-nums text-[#A78BFA]">{project.number}</span>
                    <span>{project.year}</span>
                  </div>
                </div>

                {/* Editorial caption */}
                <div className="mt-6 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-6 transition-colors duration-500 group-hover:border-[#A78BFA]/45">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#A1A1AA]">
                      <span>{project.industry}</span>
                    </div>
                    <h3 className="font-display text-[clamp(1.75rem,3vw,2.55rem)] font-medium leading-none tracking-[-0.03em] text-[#F5F3F0] transition-colors duration-300 group-hover:text-[#A78BFA]">
                      {project.name}
                    </h3>
                    <p className="max-w-[44ch] pt-1 text-[14.5px] leading-relaxed text-[#A1A1AA]">
                      {project.shortDesc}
                    </p>
                  </div>

                  <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5F3F0]/80 transition-colors duration-300 group-hover:text-[#A78BFA]">
                    <span className="hidden sm:inline">View Project</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
                      strokeWidth={1.6}
                    />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
