import { useEffect } from 'react';

/**
 * Updates document title and closes overlays cleanly on route transitions.
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    const prev = document.title;
    document.title = title ? `${title} — VELORA®` : 'VELORA® — Wear Your Own Story';
    return () => {
      document.title = prev;
    };
  }, [title]);
}
