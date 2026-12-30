import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../animations/gsapConfig";

let activeLenis = null;

/**
 * Smoothly scrolls to a CSS selector, DOM element, or numeric y-offset.
 * Falls back cleanly to native scrolling when reduced motion is preferred.
 */
export function scrollToTarget(target, options = {}) {
  if (typeof window === "undefined") return;

  if (activeLenis && !prefersReducedMotion()) {
    activeLenis.scrollTo(target, {
      offset: 0,
      duration: 1.15,
      ...options,
    });
    return;
  }

  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: "auto" });
    return;
  }

  const element =
    typeof target === "string" ? document.querySelector(target) : target;
  element?.scrollIntoView({ behavior: "auto" });
}

export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      autoRaf: false,
    });

    activeLenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      activeLenis = null;
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}
