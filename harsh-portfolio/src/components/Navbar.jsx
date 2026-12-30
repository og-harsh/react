import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { SITE } from '../data/projects'
import { useLocalClock } from '../hooks/useClock'
import MagneticButton from './MagneticButton'

export default function Navbar({ onOpenContact }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')
  const lenis = useLenis()
  const localTime = useLocalClock()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = SITE.navLinks.map((l) => l.id)
    const observers = []

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(id)
          })
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
      lenis?.stop()
    } else {
      document.body.style.overflow = ''
      lenis?.start()
    }
    return () => {
      document.body.style.overflow = ''
      lenis?.start()
    }
  }, [menuOpen, lenis])

  const handleNavigate = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    if (href === '#home') {
      if (lenis) lenis.scrollTo(0, { duration: 1.15 })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = document.querySelector(href)
    if (target) {
      if (lenis) lenis.scrollTo(target, { offset: -24, duration: 1.15 })
      else target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ease-out ${
          scrolled
            ? 'border-b border-white/[0.1] bg-[#101112]/80 py-3.5 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-14">
          {/* Left: Monogram + Name */}
          <a
            href="#home"
            onClick={(e) => handleNavigate(e, '#home')}
            className="group flex items-center gap-3.5 text-[#F2F0E9]"
            aria-label={`${SITE.name} Home`}
          >
            <span className="font-display text-2xl font-bold leading-none tracking-[-0.06em]">
              {SITE.monogramLetter}
              <span className="inline-block text-[#C5F467] transition-transform duration-300 group-hover:scale-125">
                .
              </span>
            </span>
            <span className="h-3.5 w-[1px] bg-white/15" aria-hidden="true" />
            <span className="font-display text-xs font-medium uppercase tracking-[0.26em] text-[#F2F0E9]/90 transition-colors group-hover:text-[#C5F467]">
              {SITE.name}
            </span>
          </a>

          {/* Center: Navigation Links */}
          <nav
            className="hidden items-center gap-9 md:flex"
            aria-label="Primary navigation"
          >
            {SITE.navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavigate(e, link.href)}
                data-active={activeId === link.id}
                className={`nav-link text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                  activeId === link.id
                    ? 'text-[#F2F0E9]'
                    : 'text-[#929292] hover:text-[#F2F0E9]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Availability + CTA */}
          <div className="hidden items-center gap-6 md:flex">
            <div className="hidden items-center gap-2.5 lg:flex">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="availability-pulse absolute inline-flex h-full w-full rounded-full bg-[#C5F467]" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#C5F467]" />
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#929292]">
                {SITE.availabilityShort}
              </span>
            </div>

            <MagneticButton
              as="button"
              type="button"
              onClick={onOpenContact}
              className="group relative inline-flex items-center gap-2 overflow-hidden border border-white/[0.16] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F2F0E9] transition-colors duration-300 hover:border-[#C5F467] hover:text-[#101112]"
            >
              <span
                className="absolute inset-0 -translate-y-full bg-[#C5F467] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                aria-hidden="true"
              />
              <span className="relative z-10">Let&apos;s Talk</span>
              <ArrowUpRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="relative z-[70] inline-flex items-center gap-2 border border-white/[0.14] px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F2F0E9] transition-colors hover:border-[#C5F467] hover:text-[#C5F467] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
            {menuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#101112] px-6 pb-10 pt-28 md:hidden"
          >
            <nav className="flex flex-col border-t border-white/[0.1]" aria-label="Mobile navigation">
              {SITE.navLinks.map((link, index) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavigate(e, link.href)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    delay: 0.12 + index * 0.06,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-baseline justify-between border-b border-white/[0.1] py-5"
                >
                  <span className="font-display text-4xl font-medium tracking-[-0.03em] text-[#F2F0E9] transition-colors group-hover:text-[#C5F467]">
                    {link.label}
                  </span>
                  <span className="text-xs tracking-[0.18em] text-[#929292] tabular-nums">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.45 }}
              className="flex flex-col gap-6"
            >
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  onOpenContact()
                }}
                className="flex w-full items-center justify-between bg-[#C5F467] px-5 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#101112]"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#929292]">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C5F467]" />
                  <span>{SITE.availabilityShort}</span>
                </div>
                <span className="tabular-nums">
                  {SITE.countryCode} · {localTime} {SITE.timeZoneLabel}
                </span>
              </div>

              <div className="flex gap-6 border-t border-white/[0.1] pt-5">
                {SITE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] uppercase tracking-[0.18em] text-[#929292] transition-colors hover:text-[#C5F467]"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}