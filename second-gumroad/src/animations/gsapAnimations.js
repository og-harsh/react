import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers coherent editorial scroll-triggered animations across the page.
 * Returns a cleanup function suitable for useEffect / gsap.context().
 */
export function initScrollAnimations(scope, prefersReduced) {
  if (!scope || prefersReduced) return () => {};

  const ctx = gsap.context(() => {
    // 1. Subtle label reveals
    gsap.utils.toArray('[data-reveal="label"]').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, x: -16 },
        {
          opacity: 1,
          x: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    });

    // 2. Editorial masked headline line reveals
    gsap.utils.toArray('[data-reveal="heading"]').forEach((el) => {
      const lines = el.querySelectorAll('[data-line]');
      const targets = lines.length ? lines : el;
      gsap.fromTo(
        targets,
        { opacity: 0, y: 42 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });

    // 3. Staggered reveal groups (cards, philosophy rows, articles, footer cols)
    gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
      const items = group.querySelectorAll('[data-reveal="up"]');
      if (!items.length) return;
      gsap.fromTo(
        items,
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        }
      );
    });

    // 4. Image curtain clip reveals
    gsap.utils.toArray('[data-reveal="clip"]').forEach((el) => {
      const img = el.querySelector('img');
      gsap.fromTo(
        el,
        { clipPath: 'inset(10% 0% 10% 0% round 12px)', opacity: 0.35 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 12px)',
          opacity: 1,
          duration: 1.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.12 },
          {
            scale: 1,
            duration: 1.35,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    });

    // 5. Gentle scroll parallax on marked imagery
    gsap.utils.toArray('[data-parallax]').forEach((el) => {
      const amount = Number(el.getAttribute('data-parallax')) || 36;
      gsap.fromTo(
        el,
        { y: -amount },
        {
          y: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    // 6. Approach timeline vertical progress line & active stage reveals
    const timeline = document.querySelector('[data-approach-timeline]');
    const progressLine = document.querySelector('[data-approach-progress]');
    if (timeline && progressLine) {
      gsap.fromTo(
        progressLine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.4,
          },
        }
      );
    }

    gsap.utils.toArray('[data-approach-step]').forEach((step) => {
      const dot = step.querySelector('[data-step-dot]');
      ScrollTrigger.create({
        trigger: step,
        start: 'top 70%',
        onEnter: () => {
          step.classList.add('is-active');
          if (dot) dot.classList.add('is-active');
        },
        onLeaveBack: () => {
          step.classList.remove('is-active');
          if (dot) dot.classList.remove('is-active');
        },
      });
    });

    // 7. Standalone fade-up items not inside reveal groups
    gsap.utils.toArray('[data-reveal="solo"]').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });
  }, scope);

  return () => ctx.revert();
}
