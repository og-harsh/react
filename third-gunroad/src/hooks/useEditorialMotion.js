import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, registerEditorialReveals } from '../animations/gsapConfig';

/**
 * Custom hook wrapping GSAP context and ScrollTrigger cleanup safely across routes.
 */
export function useEditorialMotion(deps = [], extraSetup) {
  const scopeRef = useRef(null);

  useEffect(() => {
    const el = scopeRef.current;
    if (!el) return undefined;

    const ctx = gsap.context(() => {
      registerEditorialReveals(el);
      if (typeof extraSetup === 'function') {
        extraSetup(el);
      }
    }, el);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return scopeRef;
}
