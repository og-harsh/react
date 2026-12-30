import { useEffect } from 'react';
import { X } from 'lucide-react';

const LEGAL_COPY = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective January 2027',
    sections: [
      {
        heading: 'Information We Collect',
        text: 'AURORA® (operated by KALPA LABS) only collects information you voluntarily submit through our inquiry form, such as your name, email address, company name, and project brief.',
      },
      {
        heading: 'How We Use Information',
        text: 'Submitted details are used solely to evaluate project inquiries, prepare creative proposals, and communicate directly with you. We never sell, rent, or trade contact information with third parties.',
      },
      {
        heading: 'Analytics & Storage',
        text: 'This demonstration experience runs cleanly in your browser without intrusive tracking pixels or third-party advertising cookies.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Effective January 2027',
    sections: [
      {
        heading: 'Intellectual Property',
        text: 'All creative direction, visual compositions, typography systems, code architecture, and fictional case studies showcased on this page belong to AURORA® / KALPA LABS unless otherwise attributed.',
      },
      {
        heading: 'Concept & Portfolio Work',
        text: 'Selected projects NOVA, MONARCH, VERTEX, and FORMA are presented as illustrative studio concept showcases demonstrating creative technology and editorial direction capabilities.',
      },
      {
        heading: 'Contact & Governance',
        text: 'For licensing inquiries, collaboration terms, or data requests, contact our studio directly at hello@aurora.studio.',
      },
    ],
  },
};

export default function LegalModal({ type, onClose }) {
  useEffect(() => {
    if (!type) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [type, onClose]);

  if (!type || !LEGAL_COPY[type]) return null;
  const doc = LEGAL_COPY[type];

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div
        className="animate-modal-backdrop fixed inset-0 bg-[#050507]/85 backdrop-blur-lg"
        onClick={onClose}
      />
      <div className="animate-modal-panel relative z-10 max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#111114] p-7 sm:p-10">
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div>
            <h2
              id="legal-modal-title"
              className="font-display text-2xl font-medium tracking-[-0.02em] text-[#F5F3F0]"
            >
              {doc.title}
            </h2>
            <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              {doc.updated}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/12 text-[#F5F3F0] transition-colors hover:border-[#A78BFA] hover:text-[#A78BFA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-7 space-y-6">
          {doc.sections.map((s) => (
            <div key={s.heading} className="space-y-2">
              <h3 className="text-[13px] font-medium uppercase tracking-[0.16em] text-[#A78BFA]">
                {s.heading}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#A1A1AA]">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
