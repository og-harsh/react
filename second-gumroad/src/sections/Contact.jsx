import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import Button from '../components/Button';

export default function Contact({ onOpenContact }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText('hello@aurora.studio');
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-[82svh] items-center overflow-hidden border-t border-white/[0.06] bg-[#060608] py-28 md:py-40"
    >
      {/* Deep atmospheric lavender radial halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.18)_0%,rgba(124,58,237,0.11)_36%,transparent_70%)] blur-[90px] animate-aura"
      />

      <div className="aurora-container relative z-10 text-center">
        <div
          data-reveal="label"
          className="mb-9 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#A1A1AA]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA] shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
          <span>Have Something in Mind?</span>
        </div>

        <h2
          data-reveal="heading"
          className="mx-auto max-w-5xl font-display text-[clamp(3rem,9vw,8.4rem)] font-medium leading-[0.93] tracking-[-0.04em] text-[#F5F3F0]"
        >
          <span data-line className="block">
            LET&rsquo;S MAKE
          </span>
          <span data-line className="block">
            SOMETHING
          </span>
          <span data-line className="block">
            <span className="font-serif-editorial italic font-normal text-gradient-lavender text-[1.12em]">
              MATTER.
            </span>
          </span>
        </h2>

        <p
          data-reveal="solo"
          className="mx-auto mt-8 max-w-[44ch] text-[clamp(1rem,1.4vw,1.22rem)] font-light leading-[1.7] text-[#A1A1AA] md:mt-10"
        >
          Have an ambitious idea? Let&rsquo;s turn it into an extraordinary digital experience.
        </p>

        <div
          data-reveal="solo"
          className="mt-11 flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-7"
        >
          <Button
            variant="primary"
            onClick={onOpenContact}
            className="px-9 py-4 text-[14px]"
            cursorLabel="START"
          >
            Start a Conversation
          </Button>

          <div className="inline-flex items-center gap-2.5">
            <a
              href="mailto:hello@aurora.studio"
              className="editorial-link text-[15px] font-medium tracking-[0.02em] text-[#F5F3F0]/90 transition-colors hover:text-[#A78BFA]"
              data-cursor="MAIL"
            >
              hello@aurora.studio
            </a>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy email address"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-[#A1A1AA] transition-colors hover:border-[#A78BFA]/70 hover:text-[#A78BFA]"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#A78BFA]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {copied && (
          <p
            role="status"
            className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[#A78BFA]"
          >
            Email copied to clipboard
          </p>
        )}
      </div>
    </section>
  );
}
