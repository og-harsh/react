import { ArrowUpRight } from 'lucide-react';
import SectionLabel from '../components/SectionLabel';
import ServiceArtwork from '../components/ServiceArtwork';
import { SERVICES } from '../data/services';

export default function Services({ onSelectService }) {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#09090B] py-24 md:py-36 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[18%] h-[460px] w-[460px] rounded-full bg-[#7C3AED]/[0.08] blur-[140px]"
      />

      <div className="aurora-container relative z-10">
        {/* Header */}
        <div className="mb-16 flex flex-col gap-8 md:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-6">
            <SectionLabel>02 / What We Do</SectionLabel>
            <h2
              data-reveal="heading"
              className="font-display text-[clamp(2.55rem,6vw,5.4rem)] font-medium leading-[0.95] tracking-[-0.035em] text-[#F5F3F0]"
            >
              <span data-line className="block">
                CREATIVITY MEETS
              </span>
              <span data-line className="block">
                <span className="font-serif-editorial italic font-normal text-gradient-lavender text-[1.08em]">
                  CAPABILITY.
                </span>
              </span>
            </h2>
          </div>

          <p
            data-reveal="solo"
            className="max-w-[38ch] text-[15px] leading-[1.7] text-[#A1A1AA] lg:pb-2"
          >
            Four integrated disciplines working in concert — from defining strategic clarity to engineering living interfaces.
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div
          data-reveal-group
          className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6"
        >
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service)}
              data-reveal="up"
              data-cursor="OPEN"
              className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#111114]/90 p-7 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#A78BFA]/45 hover:bg-[#19191F] hover:shadow-[0_24px_80px_rgba(0,0,0,0.55),0_0_50px_rgba(167,139,250,0.1)] sm:p-9 lg:p-10 ${service.layout}`}
            >
              {/* Subtle corner glow on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#A78BFA]/0 blur-[70px] transition-all duration-700 group-hover:bg-[#A78BFA]/[0.16]"
              />

              {/* Top row */}
              <div className="relative z-10 flex items-start justify-between gap-4">
                <span className="text-[12px] font-medium tabular-nums tracking-[0.24em] text-[#A78BFA]">
                  {service.number}
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-[#F5F3F0] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-[#A78BFA] group-hover:bg-[#A78BFA] group-hover:text-[#09090B]">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.7}
                  />
                </span>
              </div>

              {/* Unique geometric artwork */}
              <div className="relative z-10 my-8 h-28 w-full rounded-xl border border-white/[0.06] bg-[#09090B]/70 px-4 py-2 transition-colors duration-500 group-hover:border-[#A78BFA]/20 sm:h-32">
                <ServiceArtwork id={service.id} />
              </div>

              {/* Copy */}
              <div className="relative z-10 space-y-3">
                <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-medium tracking-[-0.025em] text-[#F5F3F0] transition-colors duration-300 group-hover:text-[#F5F3F0]">
                  {service.title}
                </h3>
                <p className="max-w-[46ch] text-[15px] leading-[1.68] text-[#A1A1AA]">
                  {service.shortDesc}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]/80">
                  <span>{service.timeline}</span>
                  <span className="h-1 w-1 rounded-full bg-[#A78BFA]/60" />
                  <span className="transition-colors duration-300 group-hover:text-[#A78BFA]">
                    Explore discipline
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
