import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { gsap, MOTION, prefersReducedMotion } from "./animations/gsapConfig";
import { SITE_CONFIG } from "./data/siteConfig";

const SURFACE_SWATCHES = [
  { name: "Obsidian Base", hex: "#08090D", swatchClass: "bg-bg-primary hairline-border" },
  { name: "Midnight Slate", hex: "#0D1018", swatchClass: "bg-bg-secondary hairline-border" },
  { name: "Elevated Surface", hex: "#141923", swatchClass: "bg-surface hairline-border" },
  { name: "Cobalt Accent", hex: "#638CFF", swatchClass: "bg-accent" },
  { name: "Ice Sky Band", hex: "#C3D6EA", swatchClass: "bg-surface-sky-light" },
  { name: "Ivory Paper", hex: "#EFECE6", swatchClass: "bg-surface-ivory" },
];

function App() {
  const containerRef = useRef(null);

  useSmoothScroll();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from(".phase-reveal", {
        y: 24,
        opacity: 0,
        duration: MOTION.duration.base,
        ease: MOTION.ease.cinematic,
        stagger: MOTION.stagger.base,
        clearProps: "transform",
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="bg-hero-atmosphere min-h-screen text-text-primary"
    >
      <main className="container-editorial flex min-h-screen flex-col justify-between py-10">
        <header className="phase-reveal flex items-center justify-between border-b border-border-subtle pb-5">
          <span className="font-sans text-base font-semibold tracking-tight text-text-primary">
            {SITE_CONFIG.brandWordmark}
            <span className="text-accent">.</span>
          </span>
          <span className="section-eyebrow">
            Phase 01 · Design System Ready
          </span>
        </header>

        <section className="my-auto py-16">
          <p className="phase-reveal section-eyebrow mb-6 text-accent-light">
            {SITE_CONFIG.hero.eyebrow} · {SITE_CONFIG.location}
          </p>

          <h1 className="phase-reveal display-editorial text-[clamp(2.75rem,7vw,5.75rem)] text-text-primary">
            Editorial Serif &amp;{" "}
            <span className="display-italic-accent">Atmospheric</span>
            <br />
            Motion Foundation.
          </h1>

          <p className="phase-reveal mt-6 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
            Reference-aligned tokens active: Cormorant Garamond display serif
            with italic highlights, Inter UI typography, JetBrains Mono eyebrows,
            alternating dark, sky-blue, and ivory surface tokens, plus GSAP and
            Lenis integration.
          </p>

          <div className="phase-reveal mt-8 flex flex-wrap items-center gap-6">
            <span className="pill-cta cursor-default">
              <span className="pill-cta-badge">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span>{SITE_CONFIG.hero.ctaLabel}</span>
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-muted">
              {SITE_CONFIG.availability}
            </span>
          </div>

          <div className="phase-reveal mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {SURFACE_SWATCHES.map((token) => (
              <div
                key={token.name}
                className="hairline-border rounded-lg bg-bg-secondary/90 p-3.5"
              >
                <div className={`mb-3 h-7 w-7 rounded ${token.swatchClass}`} />
                <p className="text-xs font-medium text-text-primary">
                  {token.name}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-text-muted">
                  {token.hex}
                </p>
              </div>
            ))}
          </div>
        </section>

        <footer className="phase-reveal flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-text-muted">
          <span>GSAP + ScrollTrigger + Lenis + Tailwind v4</span>
          <span className="inline-flex items-center gap-1.5 text-text-secondary">
            Awaiting Phase 02 confirmation
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
          </span>
        </footer>
      </main>
    </div>
  );
}

export default App;
