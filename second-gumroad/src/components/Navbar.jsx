import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import AuroraLogo from './AuroraLogo';
import Button from './Button';
import { useScrollSpy } from '../hooks/useScrollSpy';

const NAV_ITEMS = [
  { label: 'Studio', href: '#philosophy', id: 'philosophy' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Approach', href: '#approach', id: 'approach' },
  { label: 'Insights', href: '#insights', id: 'insights' },
];

const SECTION_IDS = ['hero', 'philosophy', 'services', 'work', 'approach', 'statement', 'insights', 'contact'];

export default function Navbar({ onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useScrollSpy(SECTION_IDS, 260);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        data-nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#09090B]/75 py-3.5 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent py-6'
        }`}
      >
        <div className="aurora-container flex items-center justify-between gap-6">
          {/* Left: Brand */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="group relative z-10 inline-flex items-center"
            aria-label="AURORA Home"
            data-cursor="LINK"
          >
            <AuroraLogo size={28} />
          </a>

          {/* Center: Desktop Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  data-cursor="LINK"
                  className={`group relative py-1 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                    isActive
                      ? 'text-[#F5F3F0]'
                      : 'text-[#A1A1AA] hover:text-[#F5F3F0]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#A78BFA] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'scale-x-100 origin-left'
                        : 'scale-x-0 origin-right group-hover:scale-x-100 group-hover:origin-left'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Button
              variant="nav"
              onClick={onOpenContact}
              className="hidden sm:inline-flex"
              cursorLabel="TALK"
            >
              Let's Talk
            </Button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#F5F3F0] transition-colors hover:border-[#A78BFA]/70 lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Animated Mobile Menu */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#09090B]/98 px-6 pt-28 pb-10 backdrop-blur-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          menuOpen
            ? 'pointer-events-auto opacity-100 visible'
            : 'pointer-events-none opacity-0 invisible'
        }`}
      >
        <div
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#7C3AED]/15 blur-[110px]"
          aria-hidden="true"
        />

        <nav aria-label="Mobile navigation" className="relative z-10 flex flex-col">
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              style={{
                transitionDelay: menuOpen ? `${80 + idx * 55}ms` : '0ms',
              }}
              className={`group flex items-baseline justify-between border-b border-white/[0.08] py-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <span className="font-display text-[clamp(2rem,9vw,3rem)] font-normal tracking-[-0.03em] text-[#F5F3F0] group-hover:text-[#A78BFA] transition-colors">
                {item.label}
              </span>
              <span className="text-xs tabular-nums tracking-[0.2em] text-[#A1A1AA]">
                0{idx + 1}
              </span>
            </a>
          ))}
        </nav>

        <div
          className={`relative z-10 space-y-6 transition-all duration-500 delay-300 ${
            menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <Button
            variant="primary"
            onClick={() => {
              setMenuOpen(false);
              onOpenContact();
            }}
            className="w-full py-4"
          >
            Let's Talk
          </Button>
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
            <span>hello@aurora.studio</span>
            <span>KALPA LABS</span>
          </div>
        </div>
      </div>
    </>
  );
}
