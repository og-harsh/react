import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SITE, STATS } from '../data/projects'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)
  const statRefs = useRef([])
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      if (reducedMotion) return

      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      })

      gsap.from('.about-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.05,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      })

      gsap.to('.about-orbit', {
        rotation: 45,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      STATS.forEach((stat, idx) => {
        const el = statRefs.current[idx]
        if (!el) return
        const obj = { val: 0 }
        gsap.to(obj, {
          val: stat.value,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            const num = Math.round(obj.val)
            el.textContent =
              stat.value < 10 ? String(num).padStart(2, '0') : String(num)
          },
        })
      })
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#171819] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Section header eyebrow */}
        <div className="about-line mb-14 flex items-center justify-between gap-4 border-b border-white/[0.1] pb-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#C5F467]">
            01 / A Little Introduction
          </p>
          <span className="hidden text-[10px] uppercase tracking-[0.22em] text-[#929292] sm:inline">
            Manifesto &amp; Philosophy
          </span>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: Editorial Visual Plate / Decorative Typography */}
          <div className="about-reveal relative flex flex-col justify-between lg:col-span-5">
            <div className="relative flex aspect-[4/4.4] w-full flex-col justify-between overflow-hidden border border-white/[0.1] bg-[#101112] p-7 sm:p-9">
              <svg
                viewBox="0 0 360 360"
                className="about-orbit pointer-events-none absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 opacity-40"
                aria-hidden="true"
              >
                <circle
                  cx="180"
                  cy="180"
                  r="142"
                  fill="none"
                  stroke="rgba(242,240,233,0.12)"
                  strokeWidth="1"
                  strokeDasharray="3 9"
                />
                <circle
                  cx="180"
                  cy="180"
                  r="102"
                  fill="none"
                  stroke="rgba(197,244,103,0.22)"
                  strokeWidth="1"
                />
                <line
                  x1="180"
                  y1="20"
                  x2="180"
                  y2="340"
                  stroke="rgba(242,240,233,0.06)"
                  strokeWidth="1"
                />
                <line
                  x1="20"
                  y1="180"
                  x2="340"
                  y2="180"
                  stroke="rgba(242,240,233,0.06)"
                  strokeWidth="1"
                />
              </svg>

              <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#929292]">
                <span>{SITE.name} — EST.</span>
                <span className="text-[#C5F467]">01.00</span>
              </div>

              <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
                <span className="font-display select-none text-[clamp(5.5rem,11vw,8.5rem)] font-bold leading-none tracking-[-0.07em] text-stroke-subtle">
                  {SITE.monogramLetter}
                  <span className="text-[#C5F467]" style={{ WebkitTextStroke: '0px' }}>
                    .
                  </span>
                </span>
                <p className="mt-4 font-serif-accent text-lg italic text-[#F2F0E9]/80 sm:text-xl">
                  {SITE.tagline}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between border-t border-white/[0.08] pt-4 text-[10px] uppercase tracking-[0.22em] text-[#929292]">
                <span>Design × Code</span>
                <span>Motion × Clarity</span>
              </div>
            </div>
          </div>

          {/* Right: Headline, Narrative & Philosophy */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:pl-8">
            <div>
              <h2 className="about-reveal font-display font-medium uppercase leading-[0.95] tracking-[-0.038em] text-[#F2F0E9] text-[clamp(2.2rem,4.6vw,4.35rem)]">
                Not Just Code.
                <br />
                I{' '}
                <span className="font-serif-accent font-normal italic lowercase tracking-[-0.01em] text-[#C5F467]">
                  create
                </span>{' '}
                Experiences.
              </h2>

              <p className="about-reveal mt-8 max-w-[40rem] text-lg font-light leading-[1.68] text-[#D8D5CD] sm:text-xl">
                I&apos;m a creative developer passionate about building digital
                products that are visually distinctive, technically powerful,
                and meaningful to people.
              </p>

              <div className="about-reveal mt-8 grid grid-cols-1 gap-6 border-t border-white/[0.1] pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="mb-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5F467]">
                    Introduction
                  </h3>
                  <p className="text-sm leading-[1.75] text-[#929292]">
                    Working at the meeting point of visual design and modern
                    frontend engineering, I care deeply about how an interface
                    reads, moves, and responds beneath someone&apos;s fingertips.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#C5F467]">
                    Philosophy
                  </h3>
                  <p className="text-sm leading-[1.75] text-[#929292]">
                    Restraint creates impact. Every line of typography, pause
                    of whitespace, and subtle transition earns its place — no
                    noise, only intention and craft.
                  </p>
                </div>
              </div>
            </div>

            {/* Editable Statistics Row */}
            <div className="about-reveal mt-14 grid grid-cols-3 gap-5 border-t border-white/[0.12] pt-8 sm:gap-8">
              {STATS.map((stat, idx) => (
                <div key={stat.label} className="flex flex-col">
                  <div className="font-display flex items-baseline text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-none tracking-[-0.04em] text-[#F2F0E9] tabular-nums">
                    <span
                      ref={(el) => {
                        statRefs.current[idx] = el
                      }}
                    >
                      {stat.value < 10
                        ? String(stat.value).padStart(2, '0')
                        : stat.value}
                    </span>
                    <span className="ml-0.5 text-[0.55em] text-[#C5F467]">
                      {stat.suffix}
                    </span>
                  </div>
                  <p className="mt-3 text-[11px] leading-[1.45] text-[#929292] sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}