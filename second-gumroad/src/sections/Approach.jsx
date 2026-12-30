import SectionLabel from '../components/SectionLabel';

const STEPS = [
  {
    number: '01',
    title: 'DISCOVER',
    description:
      'Understanding the vision, audience, objectives, and opportunities.',
    detail: 'Stakeholder immersion · Competitive mapping · Cultural audit',
  },
  {
    number: '02',
    title: 'DEFINE',
    description:
      'Developing strategy, creative direction, and a clear design system.',
    detail: 'Narrative architecture · Typographic direction · Motion grammar',
  },
  {
    number: '03',
    title: 'CREATE',
    description:
      'Transforming concepts into carefully crafted digital experiences.',
    detail: 'Interactive prototyping · Visual polish · Frontend engineering',
  },
  {
    number: '04',
    title: 'DELIVER',
    description:
      'Refining, optimizing, testing, and launching the final experience.',
    detail: 'Accessibility QA · Performance tuning · Seamless launch',
  },
];

export default function Approach() {
  return (
    <section
      id="approach"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#09090B] py-24 md:py-36 lg:py-44"
    >
      <div className="aurora-container relative z-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
          {/* Sticky left narrative */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start space-y-7">
            <SectionLabel>04 / How We Think</SectionLabel>

            <h2
              data-reveal="heading"
              className="font-display text-[clamp(2.55rem,5.5vw,4.9rem)] font-medium leading-[0.96] tracking-[-0.035em] text-[#F5F3F0]"
            >
              <span data-line className="block">
                FROM FIRST
              </span>
              <span data-line className="block">
                THOUGHT TO
              </span>
              <span data-line className="block">
                FINAL{' '}
                <span className="font-serif-editorial italic font-normal text-gradient-lavender text-[1.09em]">
                  DETAIL.
                </span>
              </span>
            </h2>

            <p
              data-reveal="solo"
              className="max-w-[38ch] text-[15px] leading-[1.72] text-[#A1A1AA]"
            >
              Our process balances creative intuition with disciplined structure — eliminating ambiguity while keeping space for unexpected brilliance.
            </p>
          </div>

          {/* Right animated vertical timeline */}
          <div className="relative lg:col-span-7" data-approach-timeline>
            {/* Base track line */}
            <div
              aria-hidden="true"
              className="absolute bottom-8 left-[15px] top-4 w-px bg-white/[0.1] sm:left-[19px]"
            />
            {/* Animated scroll progress line */}
            <div
              data-approach-progress
              aria-hidden="true"
              className="absolute bottom-8 left-[15px] top-4 w-px origin-top scale-y-0 bg-gradient-to-b from-[#7C3AED] via-[#A78BFA] to-[#F5F3F0] sm:left-[19px]"
            />

            <div className="space-y-10 sm:space-y-14">
              {STEPS.map((step) => (
                <div
                  key={step.number}
                  data-approach-step
                  className="group relative pl-12 sm:pl-16 transition-opacity duration-700 [&.is-active_.step-title]:text-[#F5F3F0] [&.is-active_.step-dot]:border-[#A78BFA] [&.is-active_.step-dot]:bg-[#A78BFA] [&.is-active_.step-dot]:shadow-[0_0_22px_rgba(167,139,250,0.75)] [&.is-active_.step-card]:border-white/[0.14] [&.is-active_.step-card]:bg-[#111114]"
                >
                  {/* Node marker */}
                  <span
                    data-step-dot
                    aria-hidden="true"
                    className="step-dot absolute left-[9px] top-7 h-3.5 w-3.5 rounded-full border border-white/30 bg-[#09090B] transition-all duration-500 sm:left-[13px]"
                  />

                  <div className="step-card rounded-2xl border border-white/[0.08] bg-[#111114]/60 p-7 transition-all duration-500 hover:border-[#A78BFA]/35 sm:p-9">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[12px] font-medium tabular-nums tracking-[0.26em] text-[#A78BFA]">
                        {step.number} —
                      </span>
                      <span className="h-px flex-1 bg-white/[0.07]" aria-hidden="true" />
                    </div>

                    <h3 className="step-title mt-5 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-medium tracking-[0.02em] text-[#F5F3F0]/80 transition-colors duration-500">
                      {step.title}
                    </h3>

                    <p className="mt-3 max-w-[46ch] text-[15.5px] leading-[1.7] text-[#A1A1AA]">
                      {step.description}
                    </p>

                    <div className="mt-6 border-t border-white/[0.07] pt-4 text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]/75">
                      {step.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
