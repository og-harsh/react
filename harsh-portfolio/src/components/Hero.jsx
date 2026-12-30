import { lazy, Suspense, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { SITE } from '../data/projects'
import { useLocalClock } from '../hooks/useClock'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import MagneticButton from './MagneticButton'

const AmbientSculpture = lazy(() => import('./AmbientSculpture'))

gsap.registerPlugin(ScrollTrigger)

export default function Hero({ ready, onOpenContact }) {
  const sectionRef = useRef(null)
  const portraitWrapRef = useRef(null)
  const portraitImgRef = useRef(null)
  const localTime = useLocalClock()
  const lenis = useLenis()
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (!ready) return
    const section = sectionRef.current
    if (!section) return

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('.hero-eyebrow, .hero-line-inner, .hero-reveal, .hero-card', {
          clearProps: 'all',
          opacity: 1,
          y: 0,
          yPercent: 0,
          scale: 1,
        })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.fromTo(
        '.hero-eyebrow',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.72, stagger: 0.08 },
      )
        .fromTo(
          '.hero-line-inner',
          { yPercent: 112 },
          { yPercent: 0, duration: 1.08, stagger: 0.09 },
          '-=0.52',
        )
        .fromTo(
          portraitWrapRef.current,
          { clipPath: 'inset(10% 0% 100% 0%)', opacity: 0.7 },
          { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.05, ease: 'power3.inOut' },
          '-=0.95',
        )
        .fromTo(
          portraitImgRef.current,
          { scale: 1.14 },
          { scale: 1.01, duration: 1.25, ease: 'power3.out' },
          '<',
        )
        .fromTo(
          '.hero-reveal',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.08 },
          '-=0.78',
        )
        .fromTo(
          '.hero-card',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.55',
        )

      gsap.fromTo(
        portraitImgRef.current,
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        },
      )

      gsap.to('.hero-sculpture-layer', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [ready, reducedMotion])

  const scrollToWorks = (e) => {
    e.preventDefault()
    const target = document.getElementById('works')
    if (target) {
      if (lenis) lenis.scrollTo(target, { offset: -20, duration: 1.2 })
      else target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip bg-[#101112] pb-8 pt-28 md:pb-10 md:pt-32"
    >
      {/* Subtle architectural background grid */}
      <div
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px]"
        aria-hidden="true"
      >
        <div className="grid h-full w-full grid-cols-2 px-6 md:grid-cols-4 md:px-10 lg:px-14">
          <div className="border-l border-white/[0.035]" />
          <div className="border-l border-white/[0.035]" />
          <div className="hidden border-l border-white/[0.035] md:block" />
          <div className="hidden border-l border-r border-white/[0.035] md:block" />
        </div>
      </div>

      {/* Minimal interactive Three.js orbital sculpture */}
      <div
        className="hero-sculpture-layer pointer-events-none absolute left-1/2 top-[48%] z-[1] h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 opacity-80 sm:h-[580px] sm:w-[580px] lg:left-[58%] lg:h-[680px] lg:w-[680px]"
        aria-hidden="true"
      >
        <Suspense fallback={null}>
          <AmbientSculpture className="h-full w-full" />
        </Suspense>
      </div>

      {/* Subtle ambient top-left radial tone */}
      <div
        className="pointer-events-none absolute -left-32 top-0 h-[520px] w-[520px] rounded-full opacity-[0.04]"
        style={{
          background: 'radial-gradient(circle, #C5F467 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Vertical side editorial label */}
      <div
        className="pointer-events-none absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 items-center gap-4 xl:flex"
        aria-hidden="true"
      >
        <span className="vertical-label text-[10px] uppercase tracking-[0.28em] text-[#929292]/80 tabular-nums">
          PORTFOLIO · VOL. 01 — © {new Date().getFullYear()}
        </span>
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-8 lg:px-14">
        {/* Left: Typography & CTAs */}
        <div className="flex flex-col lg:col-span-7 xl:col-span-7">
          <div className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 md:mb-8">
            <p className="hero-eyebrow text-[11px] font-medium uppercase tracking-[0.24em] text-[#F2F0E9]/85">
              {SITE.heroEyebrow}
            </p>
            <span
              className="hero-eyebrow hidden h-[1px] w-8 bg-white/20 sm:inline-block"
              aria-hidden="true"
            />
            <p className="hero-eyebrow text-[11px] uppercase tracking-[0.2em] text-[#929292]">
              {SITE.location}
            </p>
          </div>

          <h1 className="font-display font-medium uppercase leading-[0.9] tracking-[-0.045em] text-[#F2F0E9] text-[clamp(2.9rem,7.8vw,7.4rem)]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-line-inner block">Designing</span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-line-inner block text-[#C5F467]">
                Digital
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="hero-line-inner block">
                Experiences<span className="text-[#C5F467]">.</span>
              </span>
            </span>
          </h1>

          <p className="hero-reveal mt-7 max-w-[33rem] text-[15px] leading-[1.7] text-[#A8A69E] sm:text-base md:mt-9">
            I build thoughtful digital experiences that combine design,
            technology, and creativity to turn ambitious ideas into meaningful
            products.
          </p>

          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-11">
            <MagneticButton
              as="a"
              href="#works"
              onClick={scrollToWorks}
              className="group relative inline-flex items-center gap-3 overflow-hidden bg-[#C5F467] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#101112] transition-colors duration-300"
            >
              <span
                className="absolute inset-0 -translate-x-full bg-[#F2F0E9] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
                aria-hidden="true"
              />
              <span className="relative z-10">Explore My Work</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              as="button"
              type="button"
              onClick={onOpenContact}
              className="nav-link py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F2F0E9] transition-colors hover:text-[#C5F467]"
            >
              Let&apos;s Connect
            </MagneticButton>
          </div>
        </div>

        {/* Right: Editorial Portrait & Floating Availability Card */}
        <div className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:ml-auto lg:mr-0 lg:max-w-[460px] xl:max-w-[490px]">
          <span
            className="pointer-events-none absolute -left-2.5 -top-2.5 z-20 h-5 w-5 border-l border-t border-white/30"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-2.5 -right-2.5 z-20 h-5 w-5 border-b border-r border-[#C5F467]/60"
            aria-hidden="true"
          />

          <div
            ref={portraitWrapRef}
            className="group relative aspect-[4/5] w-full overflow-hidden border border-white/[0.1] bg-[#171819]"
          >
            <img
              ref={portraitImgRef}
              src={SITE.heroPortrait}
              alt={`Portrait of ${SITE.displayName}, ${SITE.role}`}
              loading="eager"
              fetchPriority="high"
              className="absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover object-top grayscale-[35%] contrast-[1.06] brightness-[0.86] transition-[filter] duration-700 ease-out group-hover:grayscale-[5%] group-hover:brightness-[0.94]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101112]/80 via-transparent to-[#101112]/20"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute right-4 top-4 text-[10px] font-medium uppercase tracking-[0.22em] text-[#F2F0E9]/70 tabular-nums"
              aria-hidden="true"
            >
              00 / PORTRAIT
            </span>
          </div>

          {/* Floating availability card */}
          <div className="hero-card relative z-20 -mt-8 ml-4 mr-4 flex items-center justify-between gap-4 border border-white/[0.12] bg-[#171819]/92 px-5 py-4 backdrop-blur-md sm:mr-auto sm:w-[270px] lg:absolute lg:-left-10 lg:bottom-8 lg:ml-0 lg:mt-0">
            <div className="flex items-start gap-3">
              <span className="relative mt-1.5 flex h-2 w-2 shrink-0 items-center justify-center">
                <span className="availability-pulse absolute inline-flex h-full w-full rounded-full bg-[#C5F467]" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#C5F467]" />
              </span>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#F2F0E9]">
                  {SITE.availabilitySub}
                </p>
                <p className="mt-0.5 text-[11px] text-[#929292]">
                  {SITE.availability}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Metadata Bar */}
      <div className="hero-reveal relative z-10 mx-auto mt-12 flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-6 pt-5 md:mt-10 md:px-10 lg:px-14">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault()
            const el = document.getElementById('about')
            if (el) {
              if (lenis) lenis.scrollTo(el, { duration: 1.15 })
              else el.scrollIntoView({ behavior: 'smooth' })
            }
          }}
          className="group inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-[#929292] transition-colors hover:text-[#C5F467]"
        >
          <span className="flex h-6 w-6 items-center justify-center border border-white/[0.14] transition-colors group-hover:border-[#C5F467]">
            <ArrowDown className="h-3 w-3 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span>Scroll to explore</span>
        </a>

        <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.22em] text-[#929292]">
          <span className="hidden sm:inline">{SITE.country}</span>
          <span className="hidden h-1 w-1 rounded-full bg-[#C5F467]/70 sm:inline-block" />
          <span className="tabular-nums text-[#F2F0E9]/85">
            {SITE.timeZoneLabel} {localTime}
          </span>
        </div>
      </div>
    </section>
  )
}