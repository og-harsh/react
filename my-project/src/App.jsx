import React, { useState, useEffect, useRef, useCallback, createContext, useContext } from 'react';
import {
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  ArrowLeft,
  X,
  Check,
  Copy,
  Sparkles,
} from 'lucide-react';

// ============================================================================
// 1. DATA LAYER (Cleanly separated for effortless editing)
// ============================================================================

const PROJECTS_DATA = [
  {
    id: 'vyoma',
    index: '01',
    name: 'VYOMA',
    category: 'Digital Experience / Creative Development',
    year: '2026',
    description: 'A premium futuristic digital platform.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400',
    layout: 'wide', // Asymmetrical editorial proportions
    role: 'Lead Creative Developer & UI Architect',
    overview:
      'VYOMA is an atmospheric web experience engineered to bridge spatial storytelling with high-performance frontend architecture. Built with restrained typography, fluid scroll choreography, and tactile micro-interactions.',
    deliverables: ['Creative Direction', 'Interactive Architecture', 'Motion System', 'Frontend Engineering'],
    stack: ['React', 'Tailwind CSS', 'WebGL / SVG', 'Motion Choreography'],
    liveUrl: '#works',
  },
  {
    id: 'elyxir',
    index: '02',
    name: 'ELYXIR',
    category: 'E-commerce / UI Engineering',
    year: '2025',
    description: 'A modern digital commerce experience.',
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=1400',
    layout: 'tall',
    role: 'UI Engineer & Frontend Developer',
    overview:
      'ELYXIR reimagines luxury digital retail through an editorial lens—replacing cluttered storefronts with generous negative space, instantaneous transitions, and a frictionless checkout flow.',
    deliverables: ['Design System', 'Storefront UI', 'Cart & Checkout Flow', 'Performance Optimization'],
    stack: ['React', 'Tailwind CSS', 'State Architecture', 'Responsive Grid'],
    liveUrl: '#works',
  },
  {
    id: 'nexora',
    index: '03',
    name: 'NEXORA',
    category: 'SaaS / Web Application',
    year: '2025',
    description: 'A clean and intelligent productivity platform.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400',
    layout: 'medium',
    role: 'Product Engineer & Interface Designer',
    overview:
      'NEXORA is a precision-crafted workspace designed for high-velocity teams. Focused on keyboard-first navigation, crisp typographic hierarchy, and real-time data clarity without visual noise.',
    deliverables: ['Web Application', 'Component Library', 'Data Visualization', 'UX Refinement'],
    stack: ['React', 'JavaScript ES6+', 'Tailwind CSS', 'REST APIs'],
    liveUrl: '#works',
  },
  {
    id: 'kalpa-labs',
    index: '04',
    name: 'KALPA LABS',
    category: 'Creative Technology / Branding',
    year: '2024',
    description: 'Exploring the intersection of imagination and technology.',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1400',
    layout: 'feature',
    role: 'Creative Technologist',
    overview:
      'KALPA LABS is an experimental digital laboratory and brand showcase. Combining bold editorial typography with interactive generative studies to express a forward-thinking studio identity.',
    deliverables: ['Digital Identity', 'Interactive Prototypes', 'Editorial Website', 'Custom Animations'],
    stack: ['React', 'Canvas / SVG', 'CSS Architecture', 'AI Exploration'],
    liveUrl: '#works',
  },
];

const EXPERTISE_DATA = [
  {
    index: '01',
    title: 'FRONTEND DEVELOPMENT',
    skills: 'React, JavaScript, Tailwind CSS, Responsive Interfaces.',
    detail: 'Building resilient, accessible, and fast web interfaces with modern React architecture.',
  },
  {
    index: '02',
    title: 'CREATIVE DEVELOPMENT',
    skills: 'GSAP, Motion Design, Interactive Experiences, Web Animations.',
    detail: 'Translating brand emotion into purposeful choreography, scroll storytelling, and tactile feedback.',
  },
  {
    index: '03',
    title: 'UI ENGINEERING',
    skills: 'Design Systems, Component Architecture, User Experience.',
    detail: 'Bridging design and code with scalable tokens, pixel-precise layouts, and clean modularity.',
  },
  {
    index: '04',
    title: 'BACKEND & AI',
    skills: 'Python, APIs, Databases, AI Integration.',
    detail: 'Connecting refined frontends to intelligent workflows, structured APIs, and modern AI capabilities.',
  },
];

const PROCESS_DATA = [
  {
    step: '01',
    title: 'DISCOVER',
    summary: 'Understanding the problem, audience, and vision.',
    note: 'Deep research, product alignment, and defining the core narrative before a single pixel is placed.',
  },
  {
    step: '02',
    title: 'STRATEGIZE',
    summary: 'Planning the structure, experience, and direction.',
    note: 'Information architecture, visual language, motion grammar, and technical stack selection.',
  },
  {
    step: '03',
    title: 'DESIGN & BUILD',
    summary: 'Turning ideas into refined digital experiences.',
    note: 'Iterative engineering with clean components, responsive precision, and expressive micro-interactions.',
  },
  {
    step: '04',
    title: 'REFINE & LAUNCH',
    summary: 'Testing, optimizing, and delivering the final product.',
    note: 'Cross-device QA, performance tuning, accessibility checks, and seamless deployment.',
  },
];

const STATS_DATA = [
  { value: '03+', label: 'Technologies explored' },
  { value: '05+', label: 'Creative projects' },
  { value: '100%', label: 'Curiosity driven' },
];

const INTERESTS_DATA = ['Technology', 'Design', 'Creativity', 'Learning', 'Innovation'];

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Works', href: '#works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
  { label: 'Instagram', href: 'https://instagram.com' },
];

// ============================================================================
// 2. CURSOR CONTEXT & CUSTOM HOOKS
// ============================================================================

const CursorContext = createContext({
  setCursor: () => {},
  resetCursor: () => {},
});

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

function useInView(options = { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.unobserve(el);
      }
    }, options);
    observer.observe(el);
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin]);

  return [ref, inView];
}

function useISTClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setTime(`${formatted} IST`);
      } catch {
        setTime('IST');
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

// ============================================================================
// 3. REUSABLE MOTION & INTERACTION PRIMITIVES
// ============================================================================

function Reveal({ children, delay = 0, className = '', y = 28 }) {
  const [ref, inView] = useInView();
  const reduced = usePrefersReducedMotion();

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: reduced || inView ? 1 : 0,
        transform: reduced || inView ? 'translate3d(0,0,0)' : `translate3d(0,${y}px,0)`,
        transition: reduced
          ? 'none'
          : `opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Hairline({ className = '', delay = 0 }) {
  const [ref, inView] = useInView({ threshold: 0.1, rootMargin: '0px' });
  const reduced = usePrefersReducedMotion();

  return (
    <div ref={ref} className={`w-full overflow-hidden ${className}`}>
      <div
        className="h-px w-full bg-white/[0.12] origin-left"
        style={{
          transform: reduced || inView ? 'scaleX(1)' : 'scaleX(0)',
          transition: reduced
            ? 'none'
            : `transform 1.1s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        }}
      />
    </div>
  );
}

function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  strength = 0.28,
  cursorLabel = '',
  ariaLabel,
  type = 'button',
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reduced = usePrefersReducedMotion();
  const { setCursor, resetCursor } = useContext(CursorContext);

  const handleMouseMove = (e) => {
    if (reduced || window.innerWidth < 1024) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleMouseEnter = () => {
    setCursor({ active: true, label: cursorLabel || '', variant: 'magnetic' });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
    resetCursor();
  };

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: offset.x === 0 && offset.y === 0
      ? 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)'
      : 'transform 0.12s ease-out',
  };

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label={ariaLabel}
        style={style}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={ariaLabel}
      style={style}
      className={className}
    >
      {children}
    </button>
  );
}

function CustomCursor({ cursorState }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const check = () => {
      const fine = window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 1024;
      setIsDesktop(fine);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (!isDesktop || reduced) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const onLeave = () => setVisible(false);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [isDesktop, reduced]);

  if (!isDesktop || reduced) return null;

  const hasLabel = Boolean(cursorState.label);
  const isActive = cursorState.active;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      {/* Center precision dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#C5F467] transition-opacity duration-200"
        style={{ opacity: hasLabel ? 0 : 1 }}
      />
      {/* Outer follower ring / contextual pill */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border transition-all duration-300 ease-out"
        style={{
          width: hasLabel ? '76px' : isActive ? '44px' : '32px',
          height: hasLabel ? '76px' : isActive ? '44px' : '32px',
          marginLeft: hasLabel ? '-38px' : isActive ? '-22px' : '-16px',
          marginTop: hasLabel ? '-38px' : isActive ? '-22px' : '-16px',
          backgroundColor: hasLabel ? '#C5F467' : isActive ? 'rgba(197, 244, 103, 0.08)' : 'transparent',
          borderColor: hasLabel ? '#C5F467' : isActive ? 'rgba(197, 244, 103, 0.65)' : 'rgba(242, 240, 233, 0.3)',
        }}
      >
        {hasLabel && (
          <span className="font-display text-[10px] font-semibold tracking-[0.18em] text-[#101112]">
            {cursorState.label}
          </span>
        )}
      </div>
    </div>
  );
}

function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      onComplete();
      return;
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 14) + 8;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => setExiting(true), 220);
        setTimeout(() => onComplete(), 950);
      } else {
        setProgress(current);
      }
    }, 55);

    return () => clearInterval(interval);
  }, [onComplete, reduced]);

  if (reduced) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#101112] px-6 py-8 md:px-12 md:py-10"
      style={{
        transform: exiting ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
        transition: 'transform 0.78s cubic-bezier(0.76, 0, 0.24, 1)',
      }}
      aria-label="Loading portfolio"
    >
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#929292]">
        <span>PORTFOLIO — 2026</span>
        <span>INDIA / WORLDWIDE</span>
      </div>

      <div className="flex flex-col items-center justify-center gap-6">
        <div className="font-display text-5xl font-bold tracking-[-0.04em] text-[#F2F0E9] sm:text-6xl">
          H<span className="text-[#C5F467]">.</span>
        </div>
        <div className="h-px w-48 overflow-hidden bg-white/[0.12] sm:w-64">
          <div
            className="h-full bg-[#C5F467] transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-end justify-between">
        <span className="text-[11px] uppercase tracking-[0.22em] text-[#929292]">
          INITIALIZING EXPERIENCE
        </span>
        <span className="font-display text-3xl font-medium tabular-nums tracking-[-0.03em] text-[#F2F0E9] sm:text-4xl">
          {String(progress).padStart(2, '0')}%
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// 4. SECTION 01 — NAVBAR
// ============================================================================

function Navbar({ onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { setCursor, resetCursor } = useContext(CursorContext);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#101112]/85 backdrop-blur-md border-b border-white/[0.12] py-4'
            : 'bg-transparent border-b border-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Monogram + Name */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            onMouseEnter={() => setCursor({ active: true, label: '' })}
            onMouseLeave={resetCursor}
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5F467]"
            aria-label="HARSH Home"
          >
            <span className="font-display text-xl font-bold tracking-[-0.04em] text-[#F2F0E9]">
              H<span className="text-[#C5F467]">.</span>
            </span>
            <span className="h-3.5 w-px bg-white/[0.16]" aria-hidden="true" />
            <span className="font-display text-xs font-medium tracking-[0.24em] text-[#F2F0E9] transition-colors group-hover:text-[#C5F467]">
              HARSH
            </span>
          </a>

          {/* Center: Desktop Links */}
          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                onMouseEnter={() => setCursor({ active: true, label: '' })}
                onMouseLeave={resetCursor}
                className="nav-link-underline text-[12px] font-medium uppercase tracking-[0.18em] text-[#929292] transition-colors duration-300 hover:text-[#F2F0E9] focus:outline-none focus-visible:text-[#C5F467]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Availability + CTA */}
          <div className="hidden items-center gap-6 md:flex">
            <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.18em] text-[#929292]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C5F467] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C5F467]" />
              </span>
              <span className="hidden lg:inline">AVAILABLE</span>
            </div>

            <MagneticButton
              onClick={onOpenContact}
              className="group inline-flex items-center gap-2 border border-white/[0.16] bg-[#171819] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F2F0E9] transition-all duration-300 hover:border-[#C5F467] hover:bg-[#C5F467] hover:text-[#101112] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5F467]"
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-white/[0.12] bg-[#171819]/80 md:hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5F467]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            <span
              className={`h-px w-5 bg-[#F2F0E9] transition-all duration-300 ${
                menuOpen ? 'translate-y-[3.5px] rotate-45 bg-[#C5F467]' : ''
              }`}
            />
            <span
              className={`h-px w-5 bg-[#F2F0E9] transition-all duration-300 ${
                menuOpen ? '-translate-y-[3.5px] -rotate-45 bg-[#C5F467]' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Navigation Overlay */}
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#101112] px-6 pb-10 pt-28 transition-all duration-500 md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex flex-col gap-2">
          <span className="mb-4 text-[11px] uppercase tracking-[0.22em] text-[#929292]">
            NAVIGATION
          </span>
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="group flex items-baseline justify-between border-b border-white/[0.1] py-4 font-display text-4xl font-semibold tracking-[-0.03em] text-[#F2F0E9] transition-all duration-300 hover:text-[#C5F467]"
              style={{
                transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
                opacity: menuOpen ? 1 : 0,
                transitionDelay: menuOpen ? `${idx * 60 + 80}ms` : '0ms',
              }}
            >
              <span>{link.label}</span>
              <span className="font-sans text-xs tracking-[0.2em] text-[#929292] group-hover:text-[#C5F467]">
                0{idx + 1}
              </span>
            </a>
          ))}
        </div>

        <div className="space-y-6">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenContact();
            }}
            className="flex w-full items-center justify-between bg-[#C5F467] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#101112]"
          >
            <span>LET&apos;S TALK</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <div className="flex items-center justify-between border-t border-white/[0.12] pt-5 text-[11px] uppercase tracking-[0.18em] text-[#929292]">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#C5F467]" />
              <span>AVAILABLE</span>
            </div>
            <div className="flex items-center gap-4">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#F2F0E9]"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ============================================================================
// 5. SECTION 02 — HERO SECTION
// ============================================================================

function Hero({ ready, onOpenContact }) {
  const istTime = useISTClock();
  const reduced = usePrefersReducedMotion();
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const onScroll = () => setScrollY(Math.min(window.scrollY, 900));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);

  const handleMouseMove = (e) => {
    if (reduced || window.innerWidth < 1024) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setPointer({ x: nx, y: ny });
  };

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#101112] pt-28 pb-8 sm:pt-32 lg:pt-36"
    >
      {/* Subtle Architectural Orbital Background Visual */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg
          className="absolute -right-24 top-1/2 h-[720px] w-[720px] -translate-y-1/2 opacity-[0.16] transition-transform duration-700 ease-out sm:h-[900px] sm:w-[900px]"
          viewBox="0 0 800 800"
          fill="none"
          style={{
            transform: `translate3d(${pointer.x * -18}px, calc(-50% + ${pointer.y * -18}px), 0)`,
          }}
        >
          <circle cx="400" cy="400" r="340" stroke="rgba(255,255,255,0.22)" strokeWidth="0.75" />
          <circle
            cx="400"
            cy="400"
            r="245"
            stroke="rgba(197,244,103,0.35)"
            strokeWidth="0.75"
            strokeDasharray="4 8"
          />
          <circle cx="400" cy="400" r="150" stroke="rgba(255,255,255,0.16)" strokeWidth="0.75" />
          <line x1="60" y1="400" x2="740" y2="400" stroke="rgba(255,255,255,0.12)" strokeWidth="0.75" />
          <line x1="400" y1="60" x2="400" y2="740" stroke="rgba(255,255,255,0.12)" strokeWidth="0.75" />
        </svg>
      </div>

      {/* Creative Vertical Side Label (Desktop) */}
      <div
        className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block"
        aria-hidden="true"
      >
        <div
          className="text-[10px] uppercase tracking-[0.28em] text-[#929292]/70"
          style={{ writingMode: 'vertical-rl' }}
        >
          CREATIVE DEVELOPER — PORTFOLIO
        </div>
      </div>

      {/* Main Hero Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left: Editorial Typography & CTAs */}
        <div className="lg:col-span-7 xl:col-span-7">
          {/* Intro Metadata */}
          <div
            className="mb-7 flex flex-col gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#929292] sm:flex-row sm:items-center sm:gap-4"
            style={{
              opacity: ready ? 1 : 0,
              transform: ready ? 'translateY(0)' : 'translateY(16px)',
              transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 100ms',
            }}
          >
            <span className="text-[#F2F0E9]">INDEPENDENT CREATIVE DEVELOPER</span>
            <span className="hidden h-1 w-1 rounded-full bg-[#C5F467] sm:inline-block" />
            <span>BASED IN INDIA · AVAILABLE WORLDWIDE</span>
          </div>

          {/* Oversized Headline */}
          <h1 className="font-display font-bold uppercase leading-[0.92] tracking-[-0.045em] text-[#F2F0E9]">
            <span className="block overflow-hidden">
              <span
                className="block"
                style={{
                  fontSize: 'clamp(3.15rem, 8.2vw, 7.6rem)',
                  transform: ready ? 'translateY(0)' : 'translateY(105%)',
                  transition: 'transform 0.95s cubic-bezier(0.16, 1, 0.3, 1) 180ms',
                }}
              >
                DESIGNING
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="block font-editorial italic font-normal text-[#C5F467]"
                style={{
                  fontSize: 'clamp(3.35rem, 8.6vw, 8.1rem)',
                  transform: ready ? 'translateY(0)' : 'translateY(105%)',
                  transition: 'transform 0.95s cubic-bezier(0.16, 1, 0.3, 1) 280ms',
                }}
              >
                DIGITAL
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className="block"
                style={{
                  fontSize: 'clamp(3.15rem, 8.2vw, 7.6rem)',
                  transform: ready ? 'translateY(0)' : 'translateY(105%)',
                  transition: 'transform 0.95s cubic-bezier(0.16, 1, 0.3, 1) 380ms',
                }}
              >
                EXPERIENCES<span className="text-[#C5F467]">.</span>
              </span>
            </span>
          </h1>

          {/* Supporting Paragraph */}
          <p
            className="mt-7 max-w-xl text-base leading-relaxed text-[#929292] sm:text-lg"
            style={{
              opacity: ready ? 1 : 0,
              transform: ready ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 480ms',
            }}
          >
            I build thoughtful digital experiences that combine design, technology, and creativity
            to turn ambitious ideas into meaningful products.
          </p>

          {/* Hero CTAs */}
          <div
            className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5"
            style={{
              opacity: ready ? 1 : 0,
              transform: ready ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.9s cubic-bezier(0.16, 1, 0.3, 1) 580ms',
            }}
          >
            <MagneticButton
              onClick={() => scrollToSection('#works')}
              cursorLabel="EXPLORE"
              className="group inline-flex items-center gap-3 bg-[#C5F467] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#101112] transition-all duration-300 hover:bg-[#d5f88d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F467] focus-visible:ring-offset-2 focus-visible:ring-offset-[#101112]"
            >
              <span>EXPLORE MY WORK</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={onOpenContact}
              className="group inline-flex items-center gap-2 border border-white/[0.16] bg-transparent px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#F2F0E9] transition-all duration-300 hover:border-[#F2F0E9] hover:bg-[#171819] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5F467]"
            >
              <span>LET&apos;S CONNECT</span>
            </MagneticButton>
          </div>
        </div>

        {/* Right: Editorial Portrait + Floating Availability Card */}
        <div className="relative lg:col-span-5 xl:col-span-5">
          <div
            className="relative ml-auto w-full max-w-[480px] overflow-hidden border border-white/[0.12] bg-[#171819]"
            style={{
              opacity: ready ? 1 : 0,
              transform: ready
                ? `translate3d(0, ${reduced ? 0 : scrollY * 0.05}px, 0) scale(1)`
                : 'translate3d(0, 24px, 0) scale(1.06)',
              transition: 'opacity 1.1s cubic-bezier(0.16, 1, 0.3, 1) 300ms, transform 1.1s cubic-bezier(0.16, 1, 0.3, 1) 300ms',
            }}
          >
            <div className="aspect-[4/5] w-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200"
                alt="Portrait of Harsh, Independent Creative Developer"
                className="h-full w-full object-cover object-center grayscale contrast-[1.12] brightness-[0.86] transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Subtle cinematic vignette */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(16,17,18,0.12) 0%, rgba(16,17,18,0) 45%, rgba(16,17,18,0.72) 100%)',
              }}
            />

            {/* Top-left editorial frame tag */}
            <div className="absolute left-4 top-4 flex items-center gap-2 border border-white/[0.14] bg-[#101112]/75 px-3 py-1.5 backdrop-blur-sm">
              <span className="font-display text-[10px] uppercase tracking-[0.2em] text-[#F2F0E9]">
                H. / 00
              </span>
            </div>

            {/* Floating Availability Card */}
            <div className="absolute bottom-4 left-4 right-4 border border-white/[0.14] bg-[#101112]/88 p-4 backdrop-blur-md sm:left-5 sm:right-5 sm:bottom-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C5F467] opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C5F467]" />
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#F2F0E9]">
                    OPEN FOR COLLABORATION
                  </span>
                </div>
                <span className="font-mono text-[10px] tabular-nums tracking-[0.12em] text-[#C5F467]">
                  {istTime || 'IST'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Bottom Bar */}
      <div className="relative z-10 mx-auto mt-14 w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.12] pt-5 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => scrollToSection('#about')}
            className="group flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#929292] transition-colors hover:text-[#F2F0E9] focus:outline-none"
          >
            <span className="relative flex h-6 w-px overflow-hidden bg-white/[0.16]">
              <span className="scroll-line-anim h-full w-full bg-[#C5F467]" />
            </span>
            <span>SCROLL TO EXPLORE</span>
          </button>

          <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.2em] text-[#929292]">
            <span>INDIA (IN)</span>
            <span className="h-3 w-px bg-white/[0.12]" />
            <span className="tabular-nums text-[#F2F0E9]">{istTime || 'IST'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 6. SECTION 03 — INTRODUCTION / ABOUT
// ============================================================================

function About() {
  return (
    <section id="about" className="relative bg-[#101112] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Hairline className="mb-12 sm:mb-16" />

        <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Oversized subtle background index */}
          <div
            className="pointer-events-none absolute -top-6 right-0 hidden select-none font-display text-[11rem] font-bold leading-none tracking-[-0.06em] text-white/[0.025] lg:block"
            aria-hidden="true"
          >
            01
          </div>

          {/* Left Column: Label & Headline */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-block text-[11px] font-medium uppercase tracking-[0.24em] text-[#C5F467]">
                01 / A LITTLE INTRODUCTION
              </span>
              <h2
                className="mt-5 font-display font-bold uppercase leading-[0.98] tracking-[-0.04em] text-[#F2F0E9]"
                style={{ fontSize: 'clamp(2.25rem, 4.6vw, 4.25rem)' }}
              >
                NOT JUST CODE.
                <br />I CREATE{' '}
                <span className="font-editorial italic font-normal text-[#C5F467]">
                  EXPERIENCES.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={140} className="mt-8 border-l border-[#C5F467]/60 pl-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#929292]">PHILOSOPHY</p>
              <p className="mt-2 font-display text-lg font-medium text-[#F2F0E9]">
                Design with restraint, engineer with precision.
              </p>
            </Reveal>
          </div>

          {/* Right Column: Narrative + Stats */}
          <div className="flex flex-col justify-between lg:col-span-7 lg:pl-8">
            <Reveal delay={100} className="space-y-6">
              <p className="text-xl leading-relaxed text-[#F2F0E9] sm:text-2xl sm:leading-[1.45]">
                I&apos;m a creative developer passionate about building digital products that are
                visually distinctive, technically powerful, and meaningful to people.
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-[#929292]">
                Working at the intersection of interface design and modern frontend engineering, I
                focus on craft—clean architecture, deliberate typography, and fluid motion that
                serves the story rather than distracting from it.
              </p>
            </Reveal>

            {/* Editable Statistics Area */}
            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/[0.12] pt-8 sm:grid-cols-3 sm:gap-0">
              {STATS_DATA.map((stat, idx) => (
                <Reveal
                  key={stat.label}
                  delay={180 + idx * 90}
                  className={`${
                    idx !== 0 ? 'sm:border-l sm:border-white/[0.12] sm:pl-7' : ''
                  } ${idx !== STATS_DATA.length - 1 ? 'sm:pr-7' : ''}`}
                >
                  <div className="font-display text-4xl font-bold tracking-[-0.04em] text-[#F2F0E9] sm:text-5xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-xs uppercase tracking-[0.18em] text-[#929292]">
                    {stat.label}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 7. SECTION 04 — SELECTED WORKS + PROJECT DETAIL MODAL
// ============================================================================

function ProjectCard({ project, onSelect, className = '', aspectClass = 'aspect-[16/10]' }) {
  const { setCursor, resetCursor } = useContext(CursorContext);

  return (
    <Reveal className={className}>
      <article
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        onMouseEnter={() => setCursor({ active: true, label: 'VIEW' })}
        onMouseLeave={resetCursor}
        tabIndex={0}
        role="button"
        aria-label={`View project ${project.name}`}
        className="group cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5F467]"
      >
        {/* Framed Editorial Image */}
        <div className="relative overflow-hidden border border-white/[0.12] bg-[#171819]">
          <div className={`w-full overflow-hidden ${aspectClass}`}>
            <img
              src={project.image}
              alt={`${project.name} — ${project.category}`}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            />
          </div>

          {/* Subtle dark editorial sheen */}
          <div className="pointer-events-none absolute inset-0 bg-[#101112]/20 transition-opacity duration-500 group-hover:opacity-0" />

          {/* Top metadata bar */}
          <div className="absolute left-4 top-4 flex items-center gap-2 border border-white/[0.14] bg-[#101112]/80 px-3 py-1 backdrop-blur-sm">
            <span className="font-mono text-[11px] text-[#C5F467]">{project.index}</span>
            <span className="h-2.5 w-px bg-white/[0.16]" />
            <span className="font-mono text-[11px] text-[#F2F0E9]">{project.year}</span>
          </div>
        </div>

        {/* Project Editorial Caption */}
        <div className="mt-5 flex flex-col justify-between gap-3 border-b border-white/[0.12] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#929292]">
              {project.category}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-[-0.03em] text-[#F2F0E9] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-3xl">
              {project.name}
            </h3>
            <p className="mt-1.5 text-sm text-[#929292]">{project.description}</p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F2F0E9] transition-colors group-hover:text-[#C5F467]">
            <span>VIEW PROJECT</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectModal({ project, onClose, onSelectProject }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const currentIndex = PROJECTS_DATA.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS_DATA[(currentIndex + 1) % PROJECTS_DATA.length];
  const prevProject = PROJECTS_DATA[(currentIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length];

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} project details`}
    >
      <div
        className="relative h-full w-full max-w-3xl overflow-y-auto border-l border-white/[0.12] bg-[#101112] p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/[0.12] pb-5">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#929292]">
            <span className="text-[#C5F467]">{project.index} / 04</span>
            <span>SELECTED WORK</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.14] text-[#F2F0E9] transition-colors hover:border-[#C5F467] hover:text-[#C5F467] focus:outline-none"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Title & Meta */}
        <div className="mt-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[#C5F467]">{project.category}</p>
          <h3 className="mt-3 font-display text-4xl font-bold uppercase tracking-[-0.04em] text-[#F2F0E9] sm:text-5xl">
            {project.name}
          </h3>
        </div>

        {/* Hero Image */}
        <div className="mt-7 overflow-hidden border border-white/[0.12] bg-[#171819]">
          <img
            src={project.image}
            alt={project.name}
            className="aspect-[16/10] w-full object-cover"
          />
        </div>

        {/* Metadata Grid */}
        <div className="mt-8 grid grid-cols-2 gap-6 border-y border-white/[0.12] py-6 sm:grid-cols-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#929292]">YEAR</p>
            <p className="mt-1.5 font-display text-sm font-medium text-[#F2F0E9]">{project.year}</p>
          </div>
          <div className="col-span-1 sm:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#929292]">ROLE</p>
            <p className="mt-1.5 font-display text-sm font-medium text-[#F2F0E9]">{project.role}</p>
          </div>
        </div>

        {/* Concept Overview */}
        <div className="mt-8 space-y-4">
          <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#929292]">OVERVIEW</h4>
          <p className="text-base leading-relaxed text-[#F2F0E9]/90">{project.overview}</p>
        </div>

        {/* Deliverables & Stack */}
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#929292]">DELIVERABLES</h4>
            <ul className="mt-3 space-y-2 text-sm text-[#F2F0E9]">
              {project.deliverables.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span className="h-1 w-1 rounded-full bg-[#C5F467]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#929292]">TECHNOLOGY</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/[0.14] bg-[#171819] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#F2F0E9]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Next / Prev Project Navigation */}
        <div className="mt-12 flex items-center justify-between border-t border-white/[0.12] pt-6">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#929292] transition-colors hover:text-[#F2F0E9]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span>{prevProject.name}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C5F467] transition-colors hover:text-[#F2F0E9]"
          >
            <span>NEXT: {nextProject.name}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Projects({ onSelectProject }) {
  return (
    <section id="works" className="relative bg-[#171819] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <span className="inline-block text-[11px] font-medium uppercase tracking-[0.24em] text-[#C5F467]">
              02 / SELECTED PROJECTS
            </span>
            <h2
              className="mt-4 font-display font-bold uppercase leading-[0.94] tracking-[-0.045em] text-[#F2F0E9]"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
            >
              FEATURED WORKS<span className="text-[#C5F467]">.</span>
            </h2>
          </Reveal>

          <Reveal delay={120}>
            <p className="max-w-sm text-sm leading-relaxed text-[#929292]">
              A curated selection of digital platforms, interfaces, and creative experiments crafted
              with intention.
            </p>
          </Reveal>
        </div>

        <Hairline className="my-12 sm:my-16" />

        {/* Asymmetrical Editorial Showcase Grid */}
        <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-24">
          {/* Project 01 — Wide Landscape */}
          <ProjectCard
            project={PROJECTS_DATA[0]}
            onSelect={onSelectProject}
            className="lg:col-span-7"
            aspectClass="aspect-[16/10]"
          />

          {/* Project 02 — Tall Portrait Offset */}
          <ProjectCard
            project={PROJECTS_DATA[1]}
            onSelect={onSelectProject}
            className="lg:col-span-5 lg:mt-24"
            aspectClass="aspect-[4/5]"
          />

          {/* Project 03 — Editorial Medium Offset */}
          <ProjectCard
            project={PROJECTS_DATA[2]}
            onSelect={onSelectProject}
            className="lg:col-span-5"
            aspectClass="aspect-[4/4.3]"
          />

          {/* Project 04 — Wide Feature */}
          <ProjectCard
            project={PROJECTS_DATA[3]}
            onSelect={onSelectProject}
            className="lg:col-span-7 lg:mt-16"
            aspectClass="aspect-[16/10]"
          />
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 8. SECTION 05 — EXPERTISE / WHAT I DO
// ============================================================================

function Expertise() {
  const { setCursor, resetCursor } = useContext(CursorContext);

  return (
    <section id="expertise" className="relative bg-[#101112] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <span className="inline-block text-[11px] font-medium uppercase tracking-[0.24em] text-[#C5F467]">
              03 / MY EXPERTISE
            </span>
            <h2
              className="mt-4 font-display font-bold uppercase leading-[0.95] tracking-[-0.04em] text-[#F2F0E9]"
              style={{ fontSize: 'clamp(2.3rem, 5.2vw, 4.75rem)' }}
            >
              CRAFTING DIGITAL
              <br />
              WITH{' '}
              <span className="font-editorial italic font-normal text-[#C5F467]">PURPOSE.</span>
            </h2>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-[#929292] lg:ml-auto lg:max-w-sm">
              Focused disciplines honed to deliver cohesive, production-grade digital products from
              concept to deployment.
            </p>
          </Reveal>
        </div>

        {/* Pure Editorial Typography Rows */}
        <div className="mt-14 sm:mt-20">
          <Hairline />
          {EXPERTISE_DATA.map((item, idx) => (
            <div key={item.index}>
              <Reveal delay={idx * 70}>
                <div
                  onMouseEnter={() => setCursor({ active: true, label: '' })}
                  onMouseLeave={resetCursor}
                  className="group grid grid-cols-1 items-baseline gap-4 px-2 py-8 transition-colors duration-300 hover:bg-[#171819] sm:px-6 sm:py-10 lg:grid-cols-12 lg:gap-8"
                >
                  <div className="font-mono text-xs tracking-[0.2em] text-[#929292] transition-colors duration-300 group-hover:text-[#C5F467] lg:col-span-1">
                    {item.index}
                  </div>

                  <div className="lg:col-span-5">
                    <h3 className="font-display text-2xl font-semibold uppercase tracking-[-0.03em] text-[#F2F0E9] transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl">
                      {item.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-6">
                    <p className="text-sm font-medium text-[#F2F0E9]/90 sm:text-base">
                      {item.skills}
                    </p>
                    <p className="mt-1.5 text-sm text-[#929292]">{item.detail}</p>
                  </div>
                </div>
              </Reveal>
              <Hairline delay={idx * 50} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 9. SECTION 06 — MY APPROACH (HORIZONTAL DESKTOP / VERTICAL MOBILE TIMELINE)
// ============================================================================

function Process() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="relative bg-[#171819] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <span className="inline-block text-[11px] font-medium uppercase tracking-[0.24em] text-[#C5F467]">
            04 / THE PROCESS
          </span>
          <h2
            className="mt-4 font-display font-bold uppercase leading-[0.95] tracking-[-0.04em] text-[#F2F0E9]"
            style={{ fontSize: 'clamp(2.3rem, 5.2vw, 4.75rem)' }}
          >
            FROM IDEA TO
            <br />
            DIGITAL REALITY<span className="text-[#C5F467]">.</span>
          </h2>
        </Reveal>

        {/* Desktop Horizontal Timeline */}
        <div className="mt-16 hidden lg:block">
          {/* Connected Track Line */}
          <div className="relative mb-10 flex items-center">
            <div className="h-px w-full bg-white/[0.12]" />
            <div
              className="absolute left-0 top-0 h-px bg-[#C5F467] transition-all duration-500 ease-out"
              style={{ width: `${((activeStep + 1) / PROCESS_DATA.length) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-4 gap-8">
            {PROCESS_DATA.map((item, idx) => {
              const isActive = idx === activeStep;
              return (
                <Reveal key={item.step} delay={idx * 90}>
                  <button
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    className={`group w-full border-t-0 text-left transition-all duration-300 focus:outline-none ${
                      isActive ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <div className="mb-6 flex items-center gap-3">
                      <span
                        className={`flex h-8 w-8 items-center justify-center border font-mono text-xs transition-colors duration-300 ${
                          isActive
                            ? 'border-[#C5F467] bg-[#C5F467] font-semibold text-[#101112]'
                            : 'border-white/[0.16] text-[#929292]'
                        }`}
                      >
                        {item.step}
                      </span>
                      <span className="h-px flex-1 bg-white/[0.1]" />
                    </div>

                    <h3
                      className={`font-display text-2xl font-bold uppercase tracking-[-0.03em] transition-colors ${
                        isActive ? 'text-[#C5F467]' : 'text-[#F2F0E9]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm font-medium leading-relaxed text-[#F2F0E9]/90">
                      {item.summary}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#929292]">{item.note}</p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="relative mt-12 space-y-8 border-l border-white/[0.14] pl-7 lg:hidden">
          {PROCESS_DATA.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 80} className="relative">
              <span className="absolute -left-[33px] top-1 flex h-3 w-3 items-center justify-center rounded-full border border-[#C5F467] bg-[#171819]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C5F467]" />
              </span>
              <span className="font-mono text-xs tracking-[0.2em] text-[#C5F467]">
                {item.step}
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-[-0.03em] text-[#F2F0E9]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#F2F0E9]/90">{item.summary}</p>
              <p className="mt-1.5 text-sm text-[#929292]">{item.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 10. SECTION 07 — ABOUT / PERSONALITY
// ============================================================================

function Personal() {
  return (
    <section id="personal" className="relative bg-[#101112] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Larger Moody Editorial Portrait */}
          <Reveal className="relative lg:col-span-6">
            <div className="relative overflow-hidden border border-white/[0.12] bg-[#171819]">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1200"
                alt="Harsh personal portrait"
                loading="lazy"
                className="aspect-[4/4.6] w-full object-cover object-center grayscale contrast-[1.08] brightness-[0.88] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(16,17,18,0.15) 0%, rgba(16,17,18,0) 50%, rgba(16,17,18,0.65) 100%)',
                }}
              />

              {/* Minimal Floating Architectural Annotations */}
              <div className="absolute left-4 top-4 border border-white/[0.14] bg-[#101112]/80 px-3.5 py-2 backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#929292]">MINDSET</p>
                <p className="mt-0.5 font-display text-xs font-medium tracking-[0.12em] text-[#F2F0E9]">
                  CRAFT FIRST
                </p>
              </div>

              <div className="absolute bottom-4 right-4 border border-white/[0.14] bg-[#101112]/80 px-3.5 py-2 text-right backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#929292]">LOCATION</p>
                <p className="mt-0.5 font-display text-xs font-medium tracking-[0.12em] text-[#C5F467]">
                  INDIA
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Personality Bio & Interests */}
          <div className="lg:col-span-6">
            <Reveal delay={100}>
              <span className="inline-block text-[11px] font-medium uppercase tracking-[0.24em] text-[#929292]">
                BEYOND THE EDITOR
              </span>
              <h2
                className="mt-4 font-display font-bold uppercase leading-[0.96] tracking-[-0.04em] text-[#F2F0E9]"
                style={{ fontSize: 'clamp(2.2rem, 4.8vw, 4.25rem)' }}
              >
                CURIOUS BY NATURE.
                <br />
                <span className="font-editorial italic font-normal text-[#C5F467]">
                  CREATIVE
                </span>{' '}
                BY CHOICE.
              </h2>

              <div className="mt-7 space-y-5 text-base leading-relaxed text-[#929292]">
                <p>
                  I believe the most memorable digital products happen when engineering rigor meets
                  aesthetic curiosity. Every detail—from typographic rhythm to how a button responds
                  under a cursor—shapes how people feel when they use software.
                </p>
                <p>
                  When I&apos;m not building interfaces or experimenting with motion, I&apos;m
                  usually studying visual design, exploring emerging AI tools, and learning new ways
                  to turn complex ideas into simple, human-centered experiences.
                </p>
              </div>

              {/* Interests */}
              <div className="mt-10 border-t border-white/[0.12] pt-8">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#929292]">
                  INTERESTS &amp; FOCUS
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {INTERESTS_DATA.map((interest) => (
                    <span
                      key={interest}
                      className="border border-white/[0.14] bg-[#171819] px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#F2F0E9] transition-colors duration-300 hover:border-[#C5F467] hover:text-[#C5F467]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 11. SECTION 08 — CONTACT CTA + INTERACTIVE INQUIRY MODAL
// ============================================================================

function ContactModal({ open, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Creative Website');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const scopes = ['Creative Website', 'Web Application', 'UI Engineering', 'Collaboration'];

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-label="Start a conversation"
    >
      <div
        className="relative w-full max-w-xl border border-white/[0.14] bg-[#101112] p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/[0.12] pb-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#C5F467]">INQUIRY</p>
            <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-[-0.03em] text-[#F2F0E9]">
              START A CONVERSATION
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/[0.14] text-[#F2F0E9] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
            aria-label="Close contact dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#C5F467] bg-[#C5F467]/10 text-[#C5F467]">
              <Check className="h-5 w-5" />
            </div>
            <h4 className="mt-5 font-display text-2xl font-bold uppercase tracking-[-0.02em] text-[#F2F0E9]">
              MESSAGE RECEIVED.
            </h4>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#929292]">
              Thank you{name ? `, ${name}` : ''}. Your inquiry has been noted—I&apos;ll get back to
              you shortly.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-8 bg-[#C5F467] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#101112]"
            >
              RETURN TO PORTFOLIO
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="mt-2 w-full border border-white/[0.14] bg-[#171819] px-4 py-3 text-sm text-[#F2F0E9] placeholder-[#929292]/50 focus:border-[#C5F467] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@studio.com"
                  className="mt-2 w-full border border-white/[0.14] bg-[#171819] px-4 py-3 text-sm text-[#F2F0E9] placeholder-[#929292]/50 focus:border-[#C5F467] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                PROJECT SCOPE
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {scopes.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setScope(item)}
                    className={`border px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                      scope === item
                        ? 'border-[#C5F467] bg-[#C5F467] font-semibold text-[#101112]'
                        : 'border-white/[0.14] bg-[#171819] text-[#929292] hover:text-[#F2F0E9]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-[#929292]">
                TELL ME ABOUT YOUR IDEA
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your vision, timeline, or goals..."
                className="mt-2 w-full resize-none border border-white/[0.14] bg-[#171819] px-4 py-3 text-sm text-[#F2F0E9] placeholder-[#929292]/50 focus:border-[#C5F467] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-2 bg-[#C5F467] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#101112] transition-colors hover:bg-[#d5f88d]"
            >
              <span>SEND MESSAGE</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function Contact({ onOpenContact }) {
  const [copied, setCopied] = useState(false);
  const email = 'hello@example.com';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#171819] py-28 sm:py-36 lg:py-44"
    >
      {/* Subtle Animated Architectural Rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <div className="h-[520px] w-[520px] animate-[spin_48s_linear_infinite] rounded-full border border-white/[0.06] sm:h-[760px] sm:w-[760px]" />
        <div className="absolute h-[360px] w-[360px] animate-[spin_36s_linear_infinite_reverse] rounded-full border border-dashed border-[#C5F467]/[0.14] sm:h-[520px] sm:w-[520px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-12">
        <Reveal>
          <span className="inline-block text-[11px] font-medium uppercase tracking-[0.26em] text-[#C5F467]">
            05 / HAVE A PROJECT IN MIND?
          </span>

          <h2
            className="mx-auto mt-6 max-w-5xl font-display font-bold uppercase leading-[0.92] tracking-[-0.045em] text-[#F2F0E9]"
            style={{ fontSize: 'clamp(2.8rem, 7.6vw, 7rem)' }}
          >
            LET&apos;S MAKE
            <br />
            SOMETHING{' '}
            <span className="font-editorial italic font-normal text-[#C5F467]">MEANINGFUL.</span>
          </h2>
        </Reveal>

        <Reveal delay={140} className="mt-10 flex flex-col items-center justify-center gap-6">
          <MagneticButton
            onClick={onOpenContact}
            cursorLabel="OPEN"
            className="group inline-flex items-center gap-3 bg-[#C5F467] px-9 py-5 text-xs font-semibold uppercase tracking-[0.2em] text-[#101112] transition-all duration-300 hover:bg-[#d5f88d] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F467]"
          >
            <span>START A CONVERSATION</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </MagneticButton>

          {/* Direct Email + One-Click Copy */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${email}`}
              className="font-display text-lg tracking-[-0.01em] text-[#F2F0E9] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#C5F467] hover:decoration-[#C5F467] sm:text-xl"
            >
              {email}
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 border border-white/[0.14] bg-[#101112] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#929292] transition-colors hover:border-[#C5F467] hover:text-[#C5F467] focus:outline-none"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#C5F467]" />
                  <span className="text-[#C5F467]">COPIED TO CLIPBOARD</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>COPY EMAIL</span>
                </>
              )}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============================================================================
// 12. SECTION 09 — FOOTER
// ============================================================================

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#101112] pt-16 pb-10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-12">
            {/* Brand */}
            <div className="md:col-span-5">
              <div className="font-display text-2xl font-bold tracking-[-0.03em] text-[#F2F0E9]">
                HARSH<span className="text-[#C5F467]">.</span>
              </div>
              <p className="mt-2 text-sm text-[#929292]">
                HARSH. — Creative Developer
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#929292]">NAVIGATION</p>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNav(e, link.href)}
                      className="text-sm text-[#F2F0E9]/85 transition-colors hover:text-[#C5F467]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div className="md:col-span-4">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#929292]">SOCIAL</p>
              <ul className="mt-4 space-y-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm text-[#F2F0E9]/85 transition-colors hover:text-[#C5F467]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#929292] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5F467]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Hairline />

          {/* Bottom Bar */}
          <div className="mt-8 flex flex-col items-start justify-between gap-5 text-[11px] uppercase tracking-[0.18em] text-[#929292] sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-4">
              <span>DESIGNED &amp; DEVELOPED WITH INTENTION.</span>
              <span className="hidden h-3 w-px bg-white/[0.14] sm:inline-block" />
              <span>© {currentYear} HARSH</span>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C5F467] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C5F467]" />
                </span>
                <span>AVAILABLE</span>
              </div>

              <button
                type="button"
                onClick={scrollToTop}
                className="group inline-flex items-center gap-1.5 text-[#F2F0E9] transition-colors hover:text-[#C5F467] focus:outline-none"
              >
                <span>BACK TO TOP</span>
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

// ============================================================================
// 13. MAIN APPLICATION
// ============================================================================

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [cursorState, setCursorState] = useState({ active: false, label: '' });

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const setCursor = useCallback((next) => {
    setCursorState((prev) => ({ ...prev, ...next }));
  }, []);

  const resetCursor = useCallback(() => {
    setCursorState({ active: false, label: '' });
  }, []);

  return (
    <CursorContext.Provider value={{ setCursor, resetCursor }}>
      {/* Global Typography, Film Grain, and Editorial Micro-Interaction Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;1,400;1,500&family=Space+Grotesk:wght@400;500;600;700&display=swap');

        :root {
          --bg-primary: #101112;
          --bg-secondary: #171819;
          --text-primary: #F2F0E9;
          --text-secondary: #929292;
          --accent: #C5F467;
          --border-hairline: rgba(255, 255, 255, 0.12);
          --surface-muted: #202122;
        }

        html {
          scroll-behavior: smooth;
          background-color: #101112;
          color: #F2F0E9;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background-color: #101112;
          color: #F2F0E9;
          overflow-x: clip;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        ::selection {
          background-color: #C5F467;
          color: #101112;
        }

        .font-display {
          font-family: 'Space Grotesk', sans-serif;
        }

        .font-editorial {
          font-family: 'Playfair Display', Georgia, serif;
        }

        /* Animated underline for navbar links */
        .nav-link-underline {
          position: relative;
        }
        .nav-link-underline::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -4px;
          width: 100%;
          height: 1px;
          background-color: #C5F467;
          transform: scaleX(0);
          transform-origin: right;
          transition: transform 0.38s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .nav-link-underline:hover::after {
          transform: scaleX(1);
          transform-origin: left;
        }

        /* Hero scroll line indicator animation */
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .scroll-line-anim {
          animation: scrollLine 1.8s cubic-bezier(0.65, 0, 0.35, 1) infinite;
        }

        /* Subtle film grain overlay */
        .film-grain {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        }

        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .scroll-line-anim { animation: none; }
        }
      `}</style>

      <div className="relative min-h-screen overflow-x-clip bg-[#101112] text-[#F2F0E9]">
        {/* Subtle Global Film Grain Overlay */}
        <div
          className="film-grain pointer-events-none fixed inset-0 z-[70] opacity-[0.035]"
          aria-hidden="true"
        />

        {/* Preloader */}
        {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}

        {/* Desktop-only Custom Cursor */}
        <CustomCursor cursorState={cursorState} />

        {/* Section 01: Navigation */}
        <Navbar onOpenContact={() => setContactOpen(true)} />

        {/* Main Semantic Content */}
        <main>
          {/* Section 02: Hero */}
          <Hero ready={preloaderDone} onOpenContact={() => setContactOpen(true)} />

          {/* Section 03: Introduction / About */}
          <About />

          {/* Section 04: Selected Works */}
          <Projects onSelectProject={(project) => setSelectedProject(project)} />

          {/* Section 05: Expertise */}
          <Expertise />

          {/* Section 06: Process */}
          <Process />

          {/* Section 07: Personality */}
          <Personal />

          {/* Section 08: Contact CTA */}
          <Contact onOpenContact={() => setContactOpen(true)} />
        </main>

        {/* Section 09: Footer */}
        <Footer />

        {/* Interactive Project Detail Drawer */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        {/* Interactive Contact Inquiry Modal */}
        <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      </div>
    </CursorContext.Provider>
  );
}