import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import Button from '../components/Button';
import HeroSculpture from '../components/HeroSculpture';
import { MEDIA } from '../data/media';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Hero({ ready }) {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!ready || prefersReduced) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.fromTo(
        '[data-hero="eyebrow"]',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.75 }
      )
        .fromTo(
          '[data-hero="line"]',
          { yPercent: 110, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.11 },
          '-=0.45'
        )
        .fromTo(
          '[data-hero="sub"]',
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.85 },
          '-=0.58'
        )
        .fromTo(
          '[data-hero="cta"]',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.75, stagger: 0.08 },
          '-=0.55'
        )
        .fromTo(
          '[data-hero="sculpture"]',
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 1.3, ease: 'power3.out' },
          '-=1.1'
        )
        .fromTo(
          '[data-hero="footer"]',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.65'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready, prefersReduced]);

  const scrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#09090B] pt-28 pb-8 md:pt-32 md:pb-10"
    >
      {/* Subtle ambient background gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[680px] w-[680px] -translate-y-1/2 rounded-full bg-[#7C3AED]/[0.14] blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-[420px] w-[420px] rounded-full bg-[#A78BFA]/[0.06] blur-[130px]"
      />

      {/* Right / Background 3D Sculpture Stage */}
      <div
        data-hero="sculpture"
        className="pointer-events-none absolute right-[-22%] top-[16%] h-[82vw] max-h-[760px] w-[82vw] max-w-[760px] opacity-60 sm:right-[-8%] sm:top-1/2 sm:-translate-y-1/2 sm:opacity-85 md:h-[700px] md:w-[700px] lg:right-[-2%] lg:h-[740px] lg:w-[740px] lg:opacity-100 xl:right-[1%]"
      >
        <HeroSculpture fallbackImage={MEDIA.heroSculpture} />
      </div>

      {/* Top, Left & Bottom atmospheric scrims for razor-sharp legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[2] h-32 bg-gradient-to-b from-[#09090B]/90 via-[#09090B]/35 to-transparent lg:h-28 lg:from-[#09090B]/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#09090B] via-[#09090B]/72 to-transparent md:via-[#09090B]/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-40 bg-gradient-to-t from-[#09090B] to-transparent"
      />

      {/* Main Content */}
      <div className="aurora-container relative z-10 my-auto flex flex-col justify-center py-12 md:py-16">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div
            data-hero="eyebrow"
            className="mb-7 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#A1A1AA] md:mb-9"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA] shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
            <span>Independent Creative Technology Studio</span>
          </div>

          {/* Monumental Hero Headline */}
          <h1 className="font-display text-[clamp(3.3rem,9.2vw,8.6rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[#F5F3F0]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span data-hero="line" className="block">
                WE CREATE
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero="line" className="block">
                WHAT&rsquo;S{' '}
                <span className="font-serif-editorial italic font-normal tracking-[-0.01em] text-gradient-lavender text-[1.12em]">
                  NEXT.
                </span>
              </span>
            </span>
          </h1>

          {/* Supporting copy */}
          <p
            data-hero="sub"
            className="mt-7 max-w-[46ch] text-[clamp(1rem,1.35vw,1.22rem)] font-light leading-[1.68] text-[#A1A1AA] md:mt-9"
          >
            Where imagination meets intelligent engineering. We build distinctive digital experiences for brands shaping tomorrow.
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4 md:mt-11">
            <div data-hero="cta">
              <Button
                variant="primary"
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#work');
                }}
                cursorLabel="EXPLORE"
              >
                Explore Our Universe
              </Button>
            </div>
            <div data-hero="cta">
              <Button
                variant="secondary"
                icon={false}
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#services');
                }}
                cursorLabel="SERVICES"
              >
                Discover What We Do
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Metadata Bar */}
      <div
        data-hero="footer"
        className="aurora-container relative z-10 flex items-end justify-between gap-4 border-t border-white/[0.08] pt-5 text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#A1A1AA] sm:text-[11px]"
      >
        <span>Designing tomorrow, today.</span>

        <button
          type="button"
          onClick={() => scrollTo('#philosophy')}
          className="group inline-flex items-center gap-3 text-[#F5F3F0]/80 transition-colors hover:text-[#A78BFA]"
          data-cursor="SCROLL"
        >
          <span className="hidden sm:inline">Scroll to explore</span>
          <span className="sm:hidden">Scroll</span>
          <span className="relative flex h-6 w-px overflow-hidden bg-white/15">
            <span className="animate-scroll-line absolute left-0 top-0 h-3 w-full bg-[#A78BFA]" />
          </span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5 text-[#A78BFA]"
            strokeWidth={1.6}
          />
        </button>
      </div>
    </section>
  );
}
