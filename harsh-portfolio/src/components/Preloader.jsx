import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { SITE } from '../data/projects'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'

export default function Preloader({ onRevealStart, onComplete }) {
  const containerRef = useRef(null)
  const barRef = useRef(null)
  const [percent, setPercent] = useState(0)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    if (reducedMotion) {
      onRevealStart?.()
      onComplete?.()
      return
    }

    const counter = { value: 0 }
    const tl = gsap.timeline({
      onComplete: () => {
        onComplete?.()
      },
    })

    tl.to(counter, {
      value: 100,
      duration: 1.05,
      ease: 'power2.inOut',
      onUpdate: () => {
        setPercent(Math.round(counter.value))
      },
    })
      .to(
        barRef.current,
        {
          scaleX: 1,
          duration: 1.05,
          ease: 'power2.inOut',
        },
        0,
      )
      .to('.preloader-fade', {
        y: -16,
        opacity: 0,
        duration: 0.32,
        stagger: 0.04,
        ease: 'power3.in',
      })
      .to(
        container,
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.78,
          ease: 'power4.inOut',
          onStart: () => {
            onRevealStart?.()
          },
        },
        '-=0.12',
      )

    return () => {
      tl.kill()
    }
  }, [onRevealStart, onComplete, reducedMotion])

  if (reducedMotion) return null

  return (
    <div
      ref={containerRef}
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#101112] px-6 py-8 md:px-12 md:py-10"
      aria-label="Loading portfolio"
    >
      <div className="preloader-fade flex items-center justify-between border-b border-white/[0.08] pb-5">
        <div className="flex items-center gap-3">
          <span className="font-display text-2xl font-semibold tracking-[-0.04em] text-[#F2F0E9]">
            {SITE.monogramLetter}
            <span className="text-[#C5F467]">.</span>
          </span>
          <span className="hidden text-[11px] uppercase tracking-[0.22em] text-[#929292] sm:inline">
            {SITE.displayName} — {SITE.role}
          </span>
        </div>
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#929292] tabular-nums">
          VOL. 01 · {new Date().getFullYear()}
        </span>
      </div>

      <div className="preloader-fade my-auto flex flex-col gap-5">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#929292]">
          Curating Digital Experience
        </p>
        <div className="h-[1px] w-full overflow-hidden bg-white/[0.1]">
          <div
            ref={barRef}
            className="h-full w-full origin-left scale-x-0 bg-[#C5F467]"
          />
        </div>
      </div>

      <div className="preloader-fade flex items-end justify-between">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#929292]">
          {SITE.locationShort}
        </span>
        <span className="font-display text-6xl font-light leading-none tracking-[-0.05em] text-[#F2F0E9] tabular-nums sm:text-8xl">
          {String(percent).padStart(2, '0')}
          <span className="ml-1 text-2xl text-[#C5F467] sm:text-4xl">%</span>
        </span>
      </div>
    </div>
  )
}