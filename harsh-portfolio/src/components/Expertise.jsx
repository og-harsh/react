import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { EXPERTISE } from '../data/projects'
import { useIsFinePointer, usePrefersReducedMotion } from '../hooks/useMediaQuery'

gsap.registerPlugin(ScrollTrigger)

export default function Expertise() {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const reducedMotion = usePrefersReducedMotion()
  const isFinePointer = useIsFinePointer()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      if (reducedMotion) return

      gsap.from('.expertise-header-reveal', {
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

      gsap.utils.toArray('.expertise-separator').forEach((line, i) => {
        gsap.from(line, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 0.95,
          delay: i * 0.06,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: line,
            start: 'top 88%',
            once: true,
          },
        })
      })

      gsap.utils.toArray('.expertise-row').forEach((row) => {
        gsap.from(row, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 88%',
            once: true,
          },
        })
      })
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative w-full bg-[#171819] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Eyebrow */}
        <div className="mb-14 flex items-center justify-between border-b border-white/[0.1] pb-5">
          <p className="expertise-header-reveal text-[11px] font-medium uppercase tracking-[0.24em] text-[#C5F467]">
            03 / My Expertise
          </p>
          <span className="expertise-header-reveal hidden text-[10px] uppercase tracking-[0.22em] text-[#929292] sm:inline">
            Disciplines &amp; Craft
          </span>
        </div>

        {/* Section Headline */}
        <div className="mb-16 max-w-[54rem] md:mb-20">
          <h2 className="expertise-header-reveal font-display font-medium uppercase leading-[0.92] tracking-[-0.04em] text-[#F2F0E9] text-[clamp(2.4rem,5.4vw,4.9rem)]">
            Crafting Digital
            <br />
            With{' '}
            <span className="font-serif-accent font-normal italic lowercase tracking-[-0.01em] text-[#C5F467]">
              purpose
            </span>
            <span className="text-[#C5F467]">.</span>
          </h2>
        </div>

        {/* Typography-Based Hairline Ledger */}
        <div className="flex flex-col">
          {EXPERTISE.map((item, idx) => {
            const isOpen = activeIndex === idx
            return (
              <div key={item.number} className="relative">
                <div className="expertise-separator h-[1px] w-full bg-white/[0.12]" />
                <div className="expertise-row">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(isOpen ? -1 : idx)}
                    onMouseEnter={() => {
                      if (isFinePointer) setActiveIndex(idx)
                    }}
                    aria-expanded={isOpen}
                    className="group w-full py-8 text-left transition-colors duration-300 md:py-10"
                  >
                    <div className="grid grid-cols-1 items-baseline gap-4 md:grid-cols-12 md:gap-8">
                      {/* Index */}
                      <div className="flex items-center justify-between md:col-span-1">
                        <span
                          className={`font-display text-sm font-medium tracking-[0.14em] tabular-nums transition-colors duration-300 ${
                            isOpen
                              ? 'text-[#C5F467]'
                              : 'text-[#929292] group-hover:text-[#C5F467]'
                          }`}
                        >
                          {item.number}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-all duration-300 md:hidden ${
                            isOpen
                              ? 'rotate-45 text-[#C5F467]'
                              : 'text-[#929292]'
                          }`}
                        />
                      </div>

                      {/* Title */}
                      <div className="md:col-span-6">
                        <h3
                          className={`font-display text-[clamp(1.5rem,3vw,2.75rem)] font-medium uppercase leading-none tracking-[-0.03em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isOpen
                              ? 'translate-x-2 text-[#F2F0E9]'
                              : 'text-[#F2F0E9]/80 group-hover:translate-x-1.5 group-hover:text-[#F2F0E9]'
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>

                      {/* Concise Stack Line */}
                      <div className="flex items-center justify-between gap-4 md:col-span-5">
                        <p className="text-sm leading-[1.6] text-[#929292] transition-colors duration-300 group-hover:text-[#C5C3BC]">
                          {item.summary}
                        </p>
                        <span
                          className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 md:inline-flex ${
                            isOpen
                              ? 'border-[#C5F467] bg-[#C5F467] text-[#101112]'
                              : 'border-white/[0.14] text-[#F2F0E9] group-hover:border-[#C5F467]'
                          }`}
                        >
                          <ArrowUpRight
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isOpen ? 'rotate-45' : ''
                            }`}
                          />
                        </span>
                      </div>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-6 pb-9 md:grid-cols-12 md:gap-8">
                          <div className="md:col-span-6 md:col-start-2">
                            <p className="max-w-[34rem] text-sm leading-[1.8] text-[#B8B6AF]">
                              {item.detail}
                            </p>
                          </div>
                          <div className="flex flex-wrap items-start gap-x-5 gap-y-2 md:col-span-5">
                            {item.keywords.map((kw) => (
                              <span
                                key={kw}
                                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#C5F467]/90"
                              >
                                <span className="h-1 w-1 rounded-full bg-[#C5F467]" />
                                {kw}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )
          })}
          <div className="expertise-separator h-[1px] w-full bg-white/[0.12]" />
        </div>
      </div>
    </section>
  )
}
