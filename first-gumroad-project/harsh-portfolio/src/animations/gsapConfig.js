import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const MOTION = {
  ease: {
    primary: "power3.out",
    cinematic: "expo.out",
    smooth: "power2.inOut",
  },
  duration: {
    fast: 0.45,
    base: 0.85,
    slow: 1.25,
  },
  stagger: {
    tight: 0.06,
    base: 0.1,
  },
  scroll: {
    start: "top 82%",
    scrubSmooth: 0.9,
  },
};

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const refreshScrollTriggers = () => {
  ScrollTrigger.refresh();
};

export { gsap, ScrollTrigger };
