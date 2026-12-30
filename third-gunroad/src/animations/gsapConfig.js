import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Sets up reusable ScrollTrigger reveals inside a given container ref.
 * Always call inside gsap.context(() => ..., containerRef) and revert on unmount.
 */
export function registerEditorialReveals(scopeEl) {
  if (!scopeEl || prefersReducedMotion()) return;

  const revealNodes = scopeEl.querySelectorAll('[data-reveal]');
  revealNodes.forEach((node) => {
    const mode = node.getAttribute('data-reveal');
    const delay = Number(node.getAttribute('data-reveal-delay') || 0);

    if (mode === 'up') {
      gsap.fromTo(
        node,
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 88%',
            once: true,
          },
        }
      );
    } else if (mode === 'image') {
      gsap.fromTo(
        node,
        { clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.65 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.05,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 88%',
            once: true,
          },
        }
      );
    } else if (mode === 'fade') {
      gsap.fromTo(
        node,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          delay,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }
  });

  // Staggered grids
  const staggerGroups = scopeEl.querySelectorAll('[data-stagger]');
  staggerGroups.forEach((group) => {
    const items = group.querySelectorAll('[data-stagger-item]');
    if (!items.length) return;
    gsap.fromTo(
      items,
      { opacity: 0, y: 28 },
      {
        opacity: 1,
        y: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: group,
          start: 'top 85%',
          once: true,
        },
      }
    );
  });

  // Subtle parallax drift on editorial photography
  const parallaxNodes = scopeEl.querySelectorAll('[data-parallax]');
  parallaxNodes.forEach((node) => {
    const strength = Number(node.getAttribute('data-parallax') || 24);
    gsap.fromTo(
      node,
      { y: -strength },
      {
        y: strength,
        ease: 'none',
        scrollTrigger: {
          trigger: node.parentElement || node,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.9,
        },
      }
    );
  });
}

export { gsap, ScrollTrigger };
