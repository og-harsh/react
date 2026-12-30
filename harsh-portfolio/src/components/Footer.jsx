import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { useLenis } from 'lenis/react'
import { SITE } from '../data/projects'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import MagneticButton from './MagneticButton'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef(null)
  const lenis = useLenis()
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const footer = footerRef.current
    if (!footer) return

    const ctx = gsap.context(() => {
      if (reducedMotion) return
      gsap.from('.footer-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footer,
          start: 'top 88%',
          once: true,
        },
      })
    }, footer)

    return () => ctx.revert()
  }, [reducedMotion])

  const handleBackToTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.3 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavigate = (e, href) => {
    e.preventDefault()
    if (href === '#home') {
      handleBackToTop()
      return
    }
    const target = document.querySelector(href)
    if (target) {
      if (lenis) lenis.scrollTo(target, { offset: -20, duration: 1.15 })
      else target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer
      ref={footerRef}
      className="relative w-full border-t border-white/[0.1] bg-[#171819] pb-8 pt-16 md:pb-10 md:pt-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-12 md:pb-20">
          {/* Brand Column */}
          <div className="footer-reveal flex flex-col justify-between md:col-span-6">
            <div>
              <p className="font-display text-[clamp(3rem,6.5vw,5.4rem)] font-bold leading-none tracking-[-0.055em] text-[#F2F0E9]">
                {SITE.name}
                <span className="text-[#C5F467]">.</span>
              </p>
              <p className="mt-3 text-sm tracking-[0.06em] text-[#929292]">
                {SITE.role}
              </p>
            </div>

            <div className="mt-8 inline-flex w-fit items-center gap-2.5 border border-white/[0.1] bg-[#101112] px-4 py-2">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="availability-pulse absolute inline-flex h-full w-full rounded-full bg-[#C5F467]" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#C5F467]" />
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D8D5CD]">
                {SITE.availability}
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="footer-reveal md:col-span-2">
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#929292]">
              Navigation
            </p>
            <ul className="flex flex-col gap-3">
              {SITE.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavigate(e, link.href)}
                    className="nav-link text-sm text-[#D8D5CD] transition-colors hover:text-[#C5F467]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials Column */}
          <div className="footer-reveal md:col-span-2">
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.24em] text-[#929292]">
              Connect
            </p>
            <ul className="flex flex-col gap-3">
              {SITE.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-[#D8D5CD] transition-colors hover:text-[#C5F467]"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#929292] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C5F467]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top */}
          <div className="footer-reveal flex items-start md:col-span-2 md:justify-end">
            <MagneticButton
              as="button"
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-2.5 border border-white/[0.14] px-4 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F2F0E9] transition-colors hover:border-[#C5F467] hover:text-[#C5F467]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="footer-reveal flex flex-col items-start justify-between gap-4 border-t border-white/[0.1] pt-6 text-[10px] uppercase tracking-[0.22em] text-[#929292] sm:flex-row sm:items-center">
          <p>Designed &amp; Developed With Intention.</p>
          <p className="tabular-nums">
            © {new Date().getFullYear()} {SITE.name}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}