import { useEffect } from 'react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import Button from './Button';

export default function ProjectModal({ project, onClose, onNext, onInquire }) {
  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="animate-modal-backdrop fixed inset-0 bg-[#050507]/85 backdrop-blur-xl"
        onClick={onClose}
      />

      <div className="animate-modal-panel relative z-10 max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] shadow-[0_32px_120px_rgba(0,0,0,0.85)]">
        {/* Sticky header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/[0.08] bg-[#111114]/90 px-6 py-4 backdrop-blur-xl sm:px-10">
          <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.24em] text-[#A1A1AA]">
            <span className="tabular-nums text-[#A78BFA]">{project.number}</span>
            <span>/</span>
            <span>{project.industry}</span>
            <span className="hidden sm:inline">/</span>
            <span className="hidden sm:inline tabular-nums">{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project case study"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-[#F5F3F0] transition-colors hover:border-[#A78BFA] hover:text-[#A78BFA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Hero image */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#09090B]">
          <img
            src={project.image}
            alt={project.alt}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-transparent opacity-65" />
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-10 sm:right-10">
            <h2
              id="project-modal-title"
              className="font-display text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-none tracking-[-0.03em] text-[#F5F3F0]"
            >
              {project.name}
            </h2>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-10 px-6 py-8 sm:px-10 sm:py-12">
          {/* Meta row */}
          <div className="grid grid-cols-2 gap-6 border-b border-white/[0.08] pb-8 md:grid-cols-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">Client</div>
              <div className="mt-1.5 text-sm text-[#F5F3F0]">{project.client}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">Location</div>
              <div className="mt-1.5 text-sm text-[#F5F3F0]">{project.location}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">Year</div>
              <div className="mt-1.5 text-sm tabular-nums text-[#F5F3F0]">{project.year}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">Discipline</div>
              <div className="mt-1.5 text-sm text-[#F5F3F0]">{project.services.join(', ')}</div>
            </div>
          </div>

          {/* Overview */}
          <p className="max-w-3xl text-[clamp(1.1rem,1.8vw,1.35rem)] font-light leading-[1.6] text-[#F5F3F0]/90">
            {project.overview}
          </p>

          {/* Challenge & Solution */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-white/[0.08] bg-[#19191F]/60 p-6 sm:p-7">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A78BFA]">
                The Challenge
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                {project.challenge}
              </p>
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#19191F]/60 p-6 sm:p-7">
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#A78BFA]">
                The Craft
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Impact metrics */}
          <div className="grid grid-cols-3 gap-6 border-y border-white/[0.08] py-8">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-display text-[clamp(1.5rem,3vw,2.4rem)] font-medium tracking-[-0.03em] text-[#F5F3F0] tabular-nums">
                  {m.value}
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Footer actions */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <Button
              variant="primary"
              onClick={() => {
                onClose();
                onInquire(`Project similar to ${project.name}`);
              }}
            >
              Discuss a Similar Project
            </Button>

            <button
              type="button"
              onClick={onNext}
              className="group inline-flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.2em] text-[#F5F3F0] transition-colors hover:text-[#A78BFA]"
            >
              <span>Next Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
