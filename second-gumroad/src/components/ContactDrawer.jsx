import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import Button from './Button';

const INQUIRY_SCOPES = [
  'Digital Experience',
  'Creative Development',
  'Brand & Identity',
  'Digital Strategy',
];

const BUDGET_RANGES = ['$15k – $35k', '$35k – $75k', '$75k – $150k', '$150k+'];

export default function ContactDrawer({ open, initialTopic = '', onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [scope, setScope] = useState('Digital Experience');
  const [budget, setBudget] = useState('$35k – $75k');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      setSubmitted(false);
      setError('');
      if (initialTopic) {
        const matched = INQUIRY_SCOPES.find((s) =>
          initialTopic.toLowerCase().includes(s.toLowerCase().split(' ')[0])
        );
        if (matched) setScope(matched);
        setMessage(`Inquiry regarding: ${initialTopic}\n`);
      }
      const onKey = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', onKey);
      };
    }
    return undefined;
  }, [open, initialTopic, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('hello@aurora.studio');
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-[105] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-drawer-title"
    >
      <div
        className="animate-modal-backdrop fixed inset-0 bg-[#050507]/80 backdrop-blur-lg"
        onClick={onClose}
      />

      <aside className="animate-drawer-panel relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-white/10 bg-[#0E0E12] p-7 sm:p-11">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#A78BFA]">
            New Project Inquiry
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact panel"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 text-[#F5F3F0] transition-colors hover:border-[#A78BFA] hover:text-[#A78BFA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8">
          <h2
            id="contact-drawer-title"
            className="font-display text-[clamp(2rem,4vw,2.85rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#F5F3F0]"
          >
            Let's build something{' '}
            <span className="font-serif-editorial italic font-normal text-[#A78BFA]">
              extraordinary.
            </span>
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#A1A1AA]">
            Share a few lines about your vision. Our creative directors respond within two business days.
          </p>
        </div>

        {submitted ? (
          <div className="my-auto py-16 text-center space-y-6">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#A78BFA]/50 bg-[#A78BFA]/10 text-[#A78BFA]">
              <Check className="h-7 w-7" strokeWidth={1.7} />
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-2xl font-medium text-[#F5F3F0]">
                Brief Received
              </h3>
              <p className="mx-auto max-w-sm text-[15px] leading-relaxed text-[#A1A1AA]">
                Thank you, {name}. Your {scope.toLowerCase()} inquiry has been noted by the AURORA® studio team. We will write to{' '}
                <span className="text-[#F5F3F0]">{email}</span> shortly.
              </p>
            </div>
            <Button variant="secondary" icon={false} onClick={onClose}>
              Return to Studio
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-6" noValidate>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="block space-y-2">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                  Name *
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full border-b border-white/15 bg-transparent py-2.5 text-[15px] text-[#F5F3F0] placeholder:text-white/25 transition-colors focus:border-[#A78BFA] focus:outline-none"
                />
              </label>
              <label className="block space-y-2">
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                  Email *
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@brand.com"
                  className="w-full border-b border-white/15 bg-transparent py-2.5 text-[15px] text-[#F5F3F0] placeholder:text-white/25 transition-colors focus:border-[#A78BFA] focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                Company / Organization
              </span>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Optional"
                className="w-full border-b border-white/15 bg-transparent py-2.5 text-[15px] text-[#F5F3F0] placeholder:text-white/25 transition-colors focus:border-[#A78BFA] focus:outline-none"
              />
            </label>

            <div className="space-y-3">
              <span className="block text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                Discipline
              </span>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_SCOPES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setScope(item)}
                    className={`rounded-full border px-4 py-1.5 text-[12px] transition-all duration-300 ${
                      scope === item
                        ? 'border-[#A78BFA] bg-[#A78BFA]/15 text-[#F5F3F0]'
                        : 'border-white/12 text-[#A1A1AA] hover:border-white/30 hover:text-[#F5F3F0]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <span className="block text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                Estimated Investment
              </span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {BUDGET_RANGES.map((range) => (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setBudget(range)}
                    className={`rounded-lg border px-2.5 py-2 text-[11.5px] tabular-nums transition-all duration-300 ${
                      budget === range
                        ? 'border-[#A78BFA] bg-[#A78BFA]/15 text-[#F5F3F0]'
                        : 'border-white/12 text-[#A1A1AA] hover:border-white/30 hover:text-[#F5F3F0]'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>

            <label className="block space-y-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                Project Vision
              </span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your objectives, timeline, and what makes this project ambitious..."
                className="w-full resize-none rounded-xl border border-white/12 bg-white/[0.02] p-3.5 text-[15px] leading-relaxed text-[#F5F3F0] placeholder:text-white/25 transition-colors focus:border-[#A78BFA] focus:outline-none"
              />
            </label>

            {error && (
              <p className="text-[13px] text-rose-300" role="alert">
                {error}
              </p>
            )}

            <Button type="submit" variant="primary" className="w-full py-4">
              Send Project Brief
            </Button>
          </form>
        )}

        <div className="mt-10 flex items-center justify-between border-t border-white/[0.08] pt-6 text-[13px] text-[#A1A1AA]">
          <span>Direct: hello@aurora.studio</span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#F5F3F0] transition-colors hover:text-[#A78BFA]"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-[#A78BFA]" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </aside>
    </div>
  );
}
