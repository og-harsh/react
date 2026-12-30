import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);
  const counterRef = useRef(null);
  const lineRef = useRef(null);
  const markRef = useRef(null);
  const [hidden, setHidden] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      setHidden(true);
      onComplete?.();
      return;
    }

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setHidden(true);
          onComplete?.();
        },
      });

      tl.fromTo(
        markRef.current,
        { opacity: 0, scale: 0.9, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power3.out' }
      )
        .to(
          counter,
          {
            value: 100,
            duration: 0.95,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = String(
                  Math.round(counter.value)
                ).padStart(3, '0');
              }
            },
          },
          '-=0.2'
        )
        .to(
          lineRef.current,
          {
            scaleX: 1,
            duration: 0.95,
            ease: 'power2.inOut',
          },
          '<'
        )
        .to(
          markRef.current,
          {
            opacity: 0,
            y: -22,
            duration: 0.35,
            ease: 'power3.in',
          },
          '+=0.08'
        )
        .to(
          containerRef.current,
          {
            yPercent: -100,
            duration: 0.85,
            ease: 'expo.inOut',
          },
          '-=0.16'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete, prefersReduced]);

  if (hidden) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#09090B] px-[clamp(1.25rem,4vw,3.75rem)] py-8 md:py-10"
      role="status"
      aria-label="Loading AURORA Studio"
    >
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.26em] text-[#A1A1AA]">
        <span>KALPA LABS</span>
        <span className="tabular-nums text-[#F5F3F0]" ref={counterRef}>
          000
        </span>
      </div>

      <div ref={markRef} className="flex flex-col items-center gap-6">
        <svg
          width="48"
          height="48"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="animate-slow-spin"
        >
          <circle cx="18" cy="18" r="11.5" stroke="#F5F3F0" strokeWidth="1" strokeOpacity="0.85" />
          <ellipse
            cx="18"
            cy="18"
            rx="15"
            ry="5.2"
            transform="rotate(-32 18 18)"
            stroke="#A78BFA"
            strokeWidth="1.1"
          />
          <circle cx="18" cy="18" r="2.1" fill="#F5F3F0" />
        </svg>
        <div className="font-display text-[clamp(1.6rem,3.6vw,3rem)] font-medium tracking-[0.34em] text-[#F5F3F0] pl-[0.34em]">
          AURORA<sup className="text-[0.42em] text-[#A78BFA] tracking-normal ml-1 top-[-0.65em]">®</sup>
        </div>
        <p className="font-serif-editorial italic text-lg text-[#A1A1AA]">
          Beyond the ordinary. Into the extraordinary.
        </p>
      </div>

      <div className="w-full">
        <div className="relative h-px w-full overflow-hidden bg-white/10">
          <div
            ref={lineRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#7C3AED] via-[#A78BFA] to-[#F5F3F0]"
          />
        </div>
        <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#A1A1AA]/80">
          <span>Preparing digital experience</span>
          <span>Edition 2027</span>
        </div>
      </div>
    </div>
  );
}
