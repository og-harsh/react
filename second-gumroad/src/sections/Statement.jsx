import StatementCanvas from '../components/StatementCanvas';

export default function Statement() {
  return (
    <section
      id="statement"
      className="relative flex min-h-[78svh] items-center justify-center overflow-hidden border-t border-white/[0.06] bg-[#09090B] py-28 md:py-40"
    >
      {/* Subtle 3D-projected parametric ribbon sculpture */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-95">
        <StatementCanvas />
      </div>

      {/* Atmospheric violet core aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7C3AED]/[0.12] blur-[140px] animate-aura"
      />

      {/* Vignette edge mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_28%,#09090B_88%)]"
      />

      <div className="aurora-container relative z-10 text-center">
        <div
          data-reveal="label"
          className="mb-8 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[#A1A1AA]"
        >
          <span className="h-px w-7 bg-[#A78BFA]/60" />
          <span>AURORA® Manifesto</span>
          <span className="h-px w-7 bg-[#A78BFA]/60" />
        </div>

        <h2
          data-reveal="heading"
          className="mx-auto max-w-5xl font-display text-[clamp(2.9rem,8.4vw,7.8rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[#F5F3F0]"
        >
          <span data-line className="block">
            THE FUTURE
          </span>
          <span data-line className="block">
            ISN&rsquo;T FOUND.
          </span>
          <span data-line className="block">
            IT&rsquo;S{' '}
            <span className="font-serif-editorial italic font-normal text-gradient-lavender text-[1.12em]">
              CREATED.
            </span>
          </span>
        </h2>

        <p
          data-reveal="solo"
          className="mx-auto mt-10 max-w-[44ch] font-serif-editorial italic text-[clamp(1.25rem,2vw,1.65rem)] text-[#A1A1AA]"
        >
          &ldquo;Beyond the ordinary. Into the extraordinary.&rdquo;
        </p>
      </div>
    </section>
  );
}
