import SectionLabel from '../components/SectionLabel';
import { MEDIA } from '../data/media';

const PILLARS = [
  {
    number: '01',
    title: 'THINK DIFFERENTLY',
    description: 'We question conventions and explore new possibilities.',
  },
  {
    number: '02',
    title: 'DESIGN INTENTIONALLY',
    description: 'Every detail has a purpose. Every interaction tells a story.',
  },
  {
    number: '03',
    title: 'BUILD EXCEPTIONALLY',
    description: 'We combine creative thinking with thoughtful engineering.',
  },
];

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#111114] py-24 md:py-36 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-[20%] h-[500px] w-[500px] rounded-full bg-[#A78BFA]/[0.05] blur-[130px]"
      />

      <div className="aurora-container relative z-10">
        {/* Top label + editorial split */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 lg:items-start">
          {/* Left copy */}
          <div className="lg:col-span-7 space-y-9">
            <SectionLabel>01 / Our Philosophy</SectionLabel>

            <h2
              data-reveal="heading"
              className="font-display text-[clamp(2.65rem,6.4vw,5.75rem)] font-medium leading-[0.95] tracking-[-0.035em] text-[#F5F3F0]"
            >
              <span data-line className="block">
                GOOD DESIGN
              </span>
              <span data-line className="block">
                CHANGES
              </span>
              <span data-line className="block text-lavender-glow">
                <span className="font-serif-editorial italic font-normal text-[1.08em] tracking-[-0.01em]">
                  EVERYTHING.
                </span>
              </span>
            </h2>

            <p
              data-reveal="solo"
              className="max-w-[52ch] text-[clamp(1.05rem,1.45vw,1.28rem)] font-light leading-[1.7] text-[#A1A1AA]"
            >
              We believe digital experiences should do more than simply exist. They should communicate, inspire, connect, and leave a lasting impression.
            </p>

            {/* Three Philosophy Points */}
            <div
              data-reveal-group
              className="mt-12 border-t border-white/[0.1] pt-2"
            >
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  data-reveal="up"
                  className="group grid grid-cols-1 gap-3 border-b border-white/[0.08] py-7 transition-colors duration-500 hover:border-[#A78BFA]/45 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="sm:col-span-2 text-[12px] font-medium tabular-nums tracking-[0.22em] text-[#A78BFA]">
                    {pillar.number} —
                  </span>
                  <h3 className="sm:col-span-5 font-display text-[1.08rem] font-medium tracking-[0.06em] text-[#F5F3F0] transition-colors duration-300 group-hover:text-[#A78BFA]">
                    {pillar.title}
                  </h3>
                  <p className="sm:col-span-5 text-[14.5px] leading-relaxed text-[#A1A1AA]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual composition */}
          <div className="lg:col-span-5 lg:pt-12">
            <div className="relative">
              <div
                data-reveal="clip"
                className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090B]"
              >
                <img
                  src={MEDIA.philosophyMonolith}
                  alt="Translucent frosted architectural glass monolith on dark basalt stone refracting warm light into pale lavender"
                  data-parallax="24"
                  loading="lazy"
                  className="h-[112%] w-full object-cover object-center -mt-[6%]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/55 via-transparent to-transparent" />
              </div>

              {/* Architectural plate caption */}
              <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#A1A1AA]">
                <span>Light &amp; Restraint — Study 01</span>
                <span className="text-[#F5F3F0]/75">KALPA LABS</span>
              </div>

              {/* Subtle floating quote tag */}
              <div
                data-reveal="solo"
                className="mt-8 rounded-xl border border-white/[0.08] bg-[#19191F]/65 p-6 backdrop-blur-md"
              >
                <p className="font-serif-editorial italic text-[1.35rem] leading-[1.38] text-[#F5F3F0]">
                  &ldquo;We transform ambitious ideas into meaningful digital experiences.&rdquo;
                </p>
                <span className="mt-3 block text-[10px] uppercase tracking-[0.26em] text-[#A78BFA]">
                  AURORA® Studio Manifesto
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
