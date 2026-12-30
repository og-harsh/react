import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROCESS_STEPS } from '../data/projects'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

export default function Process() {
  const sectionRef = useRef(null)
  const hProgressRef = useRef(null)
  const vProgressRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set([hProgressRef.current, vProgressRef.current], {
          scaleX: 1,
          scaleY: 1,
        })
        return
      }

      gsap.from('.process-header-reveal', {
        y: 32,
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

      gsap.from('.process-step', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 78%',
          once: true,
        },
      })

      // Desktop horizontal rail scrub
      if (hProgressRef.current) {
        gsap.fromTo(
          hProgressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.process-grid',
              start: 'top 80%',
              end: 'bottom 55%',
              scrub: true,
            },
          },
        )
      }

      // Mobile vertical rail scrub
      if (vProgressRef.current) {
        gsap.fromTo(
          vProgressRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.process-grid',
              start: 'top 80%',
              end: 'bottom 60%',
              scrub: true,
            },
          },
        )
      }
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative w-full bg-[#101112] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Eyebrow */}
        <div className="mb-14 flex items-center justify-between border-b border-white/[0.1] pb-5">
          <p className="process-header-reveal text-[11px] font-medium uppercase tracking-[0.24em] text-[#C5F467]">
            04 / The Process
          </p>
          <span className="process-header-reveal hidden text-[10px] uppercase tracking-[0.22em] text-[#929292] sm:inline">
            How I Work
          </span>
        </div>

        {/* Headline */}
        <div className="mb-16 md:mb-24">
          <h2 className="process-header-reveal font-display font-medium uppercase leading-[0.92] tracking-[-0.04em] text-[#F2F0E9] text-[clamp(2.4rem,5.4vw,4.9rem)]">
            From Idea To
            <br />
            Digital Reality<span className="text-[#C5F467]">.</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="process-grid relative">
          {/* Desktop Horizontal Progress Track */}
          <div
            className="pointer-events-none relative mb-10 hidden h-[1px] w-full bg-white/[0.12] lg:block"
            aria-hidden="true"
          >
            <div
              ref={hProgressRef}
              className="h-full w-full origin-left bg-[#C5F467]"
            />
          </div>

          {/* Mobile Vertical Progress Track */}
          <div
            className="pointer-events-none absolute bottom-4 left-[11px] top-2 w-[1px] bg-white/[0.12] lg:hidden"
            aria-hidden="true"
          >
            <div
              ref={vProgressRef}
              className="h-full w-full origin-top bg-[#C5F467]"
            />
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-10">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="process-step group relative pl-10 lg:pl-0"
              >
                {/* Node Marker (Desktop sits on horizontal rail; Mobile sits on vertical rail) */}
                <span
                  className="absolute left-[5px] top-2 h-3.5 w-3.5 rounded-full border border-[#C5F467] bg-[#101112] transition-colors duration-300 group-hover:bg-[#C5F467] lg:left-0 lg:-top-[47px]"
                  aria-hidden="true"
                />

                <div className="flex flex-col border-b border-white/[0.08] pb-8 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8 lg:group-last:border-r-0">
                  <span className="font-display text-5xl font-light leading-none tracking-[-0.05em] text-[#F2F0E9]/25 tabular-nums transition-colors duration-300 group-hover:text-[#C5F467]">
                    {step.number}
                  </span>

                  <h3 className="mt-7 font-display text-xl font-medium uppercase tracking-[-0.02em] text-[#F2F0E9] transition-transform duration-300 group-hover:translate-x-1 lg:mt-10 lg:text-[22px]">
                    {step.title}
                  </h3>

                  <p className="mt-3 max-w-[18rem] text-sm leading-[1.7] text-[#929292]">
                    {step.description}
                  </p>

                  <span className="mt-6 text-[10px] uppercase tracking-[0.22em] text-[#C5F467]/80">
                    {step.note}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
