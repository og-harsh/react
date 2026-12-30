import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import Button from './Button';
import ServiceArtwork from './ServiceArtwork';

export default function ServiceDrawer({ service, onClose, onInquire }) {
  useEffect(() => {
    if (!service) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-drawer-title"
    >
      <div
        className="animate-modal-backdrop fixed inset-0 bg-[#050507]/75 backdrop-blur-md"
        onClick={onClose}
      />

      <aside className="animate-drawer-panel relative z-10 flex h-full w-full max-w-xl flex-col justify-between overflow-y-auto border-l border-white/10 bg-[#111114] p-7 sm:p-11">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A78BFA] tabular-nums">
              Capability {service.number} / 04
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close service details"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-[#F5F3F0] transition-colors hover:border-[#A78BFA] hover:text-[#A78BFA]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="group h-36 rounded-xl border border-white/[0.08] bg-[#09090B]/80 p-5">
            <ServiceArtwork id={service.id} />
          </div>

          <div className="space-y-4">
            <h2
              id="service-drawer-title"
              className="font-display text-[clamp(2rem,4vw,2.75rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#F5F3F0]"
            >
              {service.title}
            </h2>
            <p className="text-[15px] leading-[1.75] text-[#A1A1AA]">{service.fullDesc}</p>
          </div>

          <div className="space-y-4 border-t border-white/[0.08] pt-6">
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#A1A1AA]">
              Core Capabilities
            </h3>
            <ul className="space-y-3">
              {service.capabilities.map((cap) => (
                <li key={cap} className="flex items-center gap-3 text-[15px] text-[#F5F3F0]/90">
                  <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#A78BFA]/40 bg-[#A78BFA]/10 text-[#A78BFA]">
                    <Check className="h-3 w-3" strokeWidth={2.2} />
                  </span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-xl border border-white/[0.08] bg-[#19191F]/60 p-5 sm:grid-cols-2">
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">
                Typical Timeline
              </div>
              <div className="mt-1 text-sm text-[#F5F3F0]">{service.timeline}</div>
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#A1A1AA]">
                Primary Deliverable
              </div>
              <div className="mt-1 text-sm text-[#F5F3F0]">{service.deliverable}</div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/[0.08] pt-6">
          <Button
            variant="primary"
            className="w-full py-4"
            onClick={() => {
              onClose();
              onInquire(service.title);
            }}
          >
            Start a {service.title} Brief
          </Button>
        </div>
      </aside>
    </div>
  );
}
