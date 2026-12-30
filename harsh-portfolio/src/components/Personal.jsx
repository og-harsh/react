import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { INTERESTS, SITE } from '../data/projects'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

export default function Personal() {
  const sectionRef = useRef(null)
  const imgRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      if (reducedMotion) return

      gsap.from('.personal-reveal', {
        y: 34,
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

      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      }

      gsap.to('.personal-arc', {
        rotation: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-x-clip bg-[#171819] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-14">
          {/* Left: Larger Editorial Portrait with Minimal Floating Details */}
          <div className="personal-reveal relative lg:col-span-6">
            {/* Delicate geometric orbital ring behind portrait corner */}
            <svg
              viewBox="0 0 220 220"
              className="personal-arc pointer-events-none absolute -right-10 -top-10 hidden h-44 w-44 opacity-50 sm:block"
              aria-hidden="true"
            >
              <circle
                cx="110"
                cy="110"
                r="92"
                fill="none"
                stroke="rgba(197,244,103,0.35)"
                strokeWidth="1"
                strokeDasharray="2 7"
              />
              <circle cx="110" cy="18" r="2.5" fill="#C5F467" />
            </svg>

            <div className="group relative aspect-[4/4.8] w-full overflow-hidden border border-white/[0.1] bg-[#101112]">
              <img
                ref={imgRef}
                src={SITE.personalPortrait}
                alt={`${SITE.displayName} personal portrait`}
                loading="lazy"
                className="absolute inset-x-0 -top-[7%] h-[114%] w-full object-cover object-top grayscale-[28%] contrast-[1.06] brightness-[0.88] transition-[filter] duration-700 group-hover:grayscale-0 group-hover:brightness-95"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101112]/60 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#F2F0E9]/80">
                <span>Beyond The Screen</span>
                <span className="text-[#C5F467]">Always Learning</span>
              </div>
            </div>

            {/* Minimal floating note */}
            <div className="relative z-10 -mt-5 ml-auto mr-4 w-fit border border-white/[0.12] bg-[#101112] px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#929292] lg:-mr-6 lg:-mt-7">
              Curiosity → Craft → Impact
            </div>
          </div>

          {/* Right: Personality Copy & Interests */}
          <div className="flex flex-col lg:col-span-6 lg:pl-6">
            <p className="personal-reveal mb-7 text-[11px] font-medium uppercase tracking-[0.24em] text-[#C5F467]">
              Beyond Code · Perspective
            </p>

            <h2 className="personal-reveal font-display font-medium uppercase leading-[0.94] tracking-[-0.04em] text-[#F2F0E9] text-[clamp(2.25rem,4.7vw,4.35rem)]">
              Curious By Nature.
              <br />
              <span className="font-serif-accent font-normal italic lowercase tracking-[-0.01em] text-[#C5F467]">
                creative
              </span>{' '}
              By Choice.
            </h2>

            <p className="personal-reveal mt-8 max-w-[34rem] text-base leading-[1.78] text-[#B8B6AF] sm:text-lg">
              I enjoy asking why something works the way it does — and imagining
              how it could feel cleaner, calmer, and more human. Whether
              exploring a new interaction technique, studying visual composition,
              or building something from scratch, curiosity is what keeps the
              work honest and alive.
            </p>

            <p className="personal-reveal mt-5 max-w-[34rem] text-sm leading-[1.78] text-[#929292]">
              Away from the screen, I stay drawn to ideas that sit at the edge
              of art, engineering, and thoughtful everyday design.
            </p>

            {/* Editorial Interests List */}
            <div className="personal-reveal mt-12 border-t border-white/[0.12] pt-8">
              <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#929292]">
                Interests &amp; Influences
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                {INTERESTS.map((interest, idx) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-4"
                  >
                    <span className="font-display text-lg font-medium tracking-[-0.02em] text-[#F2F0E9]/90 transition-colors duration-300 hover:text-[#C5F467] sm:text-xl">
                      {interest}
                    </span>
                    {idx < INTERESTS.length - 1 && (
                      <span
                        className="h-1 w-1 rounded-full bg-[#C5F467]/60"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}