import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { SITE } from '../data/projects'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import MagneticButton from './MagneticButton'

gsap.registerPlugin(ScrollTrigger)

export default function Contact({ onOpenContact }) {
  const sectionRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      if (reducedMotion) return

      gsap.from('.contact-reveal', {
        y: 40,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      })

      gsap.to('.contact-rings', {
        rotation: 28,
        scale: 1.05,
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${SITE.email}`
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative flex min-h-[82svh] w-full items-center overflow-hidden bg-[#101112] py-28 md:py-36 lg:py-44"
    >
      {/* Subtle animated architectural background rings */}
      <svg
        viewBox="0 0 800 800"
        className="contact-rings pointer-events-none absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 opacity-40 md:h-[940px] md:w-[940px]"
        aria-hidden="true"
      >
        <circle
          cx="400"
          cy="400"
          r="320"
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />
        <circle
          cx="400"
          cy="400"
          r="240"
          fill="none"
          stroke="rgba(197,244,103,0.09)"
          strokeWidth="1"
          strokeDasharray="4 14"
        />
        <circle
          cx="400"
          cy="400"
          r="160"
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
      </svg>

      {/* Restrained lime atmospheric wash */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full opacity-[0.05]"
        style={{
          background: 'radial-gradient(circle, #C5F467 0%, transparent 68%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-center px-6 text-center md:px-10 lg:px-14">
        <p className="contact-reveal mb-8 text-[11px] font-medium uppercase tracking-[0.26em] text-[#C5F467]">
          05 / Have A Project In Mind?
        </p>

        <h2 className="contact-reveal font-display font-medium uppercase leading-[0.88] tracking-[-0.045em] text-[#F2F0E9] text-[clamp(2.9rem,8.4vw,7.8rem)]">
          Let&apos;s Make
          <br />
          Something
          <br />
          <span className="font-serif-accent font-normal italic lowercase tracking-[-0.015em] text-[#C5F467]">
            meaningful
          </span>
          <span className="text-[#C5F467]">.</span>
        </h2>

        <div className="contact-reveal mt-12 flex flex-col items-center gap-7 sm:mt-14">
          <MagneticButton
            as="button"
            type="button"
            onClick={onOpenContact}
            className="group relative inline-flex items-center gap-3 overflow-hidden bg-[#C5F467] px-9 py-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#101112] transition-colors duration-300"
          >
            <span
              className="absolute inset-0 -translate-x-full bg-[#F2F0E9] transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
              aria-hidden="true"
            />
            <span className="relative z-10">Start a Conversation</span>
            <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${SITE.email}`}
              className="nav-link text-sm tracking-[0.04em] text-[#D8D5CD] transition-colors hover:text-[#C5F467] sm:text-base"
            >
              {SITE.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              data-cursor="copy"
              aria-label="Copy email address"
              className="inline-flex items-center gap-1.5 border border-white/[0.14] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#929292] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#C5F467]" />
                  <span className="text-[#C5F467]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
