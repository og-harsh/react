import { ArrowUp, ArrowUpRight } from 'lucide-react';
import AuroraLogo from './AuroraLogo';

const FOOTER_LINKS = [
  { label: 'Studio', href: '#philosophy' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Insights', href: '#insights' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Behance', href: 'https://behance.net' },
  { label: 'Dribbble', href: 'https://dribbble.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
];

export default function Footer({ onOpenLegal, onOpenContact }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (e, href) => {
    e.preventDefault();
    if (href === '#contact') {
      const target = document.querySelector('#contact');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.09] bg-[#09090B]">
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[320px] w-[720px] -translate-x-1/2 rounded-full bg-[#7C3AED]/[0.07] blur-[140px]"
        aria-hidden="true"
      />

      <div className="aurora-container relative z-10 pt-20 pb-12 md:pt-24 md:pb-14">
        {/* Main columns */}
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10" data-reveal-group>
          {/* Brand */}
          <div className="md:col-span-5 lg:col-span-6 space-y-6" data-reveal="up">
            <a href="#hero" onClick={(e) => handleNav(e, '#hero')} className="group inline-flex">
              <AuroraLogo size={32} />
            </a>
            <p className="max-w-sm text-[15px] leading-relaxed text-[#A1A1AA]">
              Independent creative technology studio crafting digital experiences for tomorrow.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.02] px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" aria-hidden="true" />
                Powered by <span className="text-[#F5F3F0]">KALPA LABS</span>
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 lg:col-span-3 space-y-5" data-reveal="up">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A1A1AA]">
              Navigation
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="editorial-link text-[15px] text-[#F5F3F0]/85 transition-colors hover:text-[#A78BFA]"
                    data-cursor="LINK"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-4 lg:col-span-3 space-y-5" data-reveal="up">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A1A1AA]">
              Connect
            </h3>
            <ul className="space-y-3">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-1.5 text-[15px] text-[#F5F3F0]/85 transition-colors hover:text-[#A78BFA]"
                    data-cursor="LINK"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#A1A1AA] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A78BFA]"
                      strokeWidth={1.6}
                    />
                  </a>
                </li>
              ))}
            </ul>
            <div className="pt-3">
              <button
                type="button"
                onClick={onOpenContact}
                className="text-left text-[13px] text-[#A1A1AA] transition-colors hover:text-[#F5F3F0]"
                data-cursor="TALK"
              >
                New inquiries — <span className="text-[#A78BFA]">hello@aurora.studio</span>
              </button>
            </div>
          </div>
        </div>

        {/* Giant subtle editorial wordmark */}
        <div
          className="mt-16 md:mt-24 overflow-hidden select-none border-t border-white/[0.06] pt-10"
          aria-hidden="true"
        >
          <div className="font-display text-[clamp(3.6rem,14.2vw,13.5rem)] font-light leading-[0.86] tracking-[-0.04em] text-white/[0.04] text-center">
            AURORA<span className="font-serif-editorial italic font-light text-[#A78BFA]/[0.09]">®</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-5 border-t border-white/[0.08] pt-8 text-[12px] text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>© 2027 AURORA®. All rights reserved.</span>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="transition-colors hover:text-[#F5F3F0]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="transition-colors hover:text-[#F5F3F0]"
            >
              Terms &amp; Conditions
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            data-cursor="TOP"
            className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-white/12 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#F5F3F0] transition-all duration-400 hover:border-[#A78BFA]/70 hover:bg-white/[0.04]"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 text-[#A78BFA]"
              strokeWidth={1.6}
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
