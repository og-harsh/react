import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const COMPARE_STORAGE_KEY = 'valence_compare_items';
export const MAX_COMPARE_ITEMS = 3;

const CompareContext = createContext(null);

export function CompareProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(COMPARE_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed.slice(0, MAX_COMPARE_ITEMS) : [];
    } catch {
      return [];
    }
  });

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage error
    }
  }, [items]);

  const isInCompare = useCallback(
    (productId) => items.some((p) => p.id === productId),
    [items]
  );

  const addToCompare = useCallback((product) => {
    if (!product?.id) return { ok: false, reason: 'invalid' };
    let outcome = { ok: true, action: 'added' };

    setItems((prev) => {
      if (prev.some((p) => p.id === product.id)) {
        outcome = { ok: true, action: 'exists' };
        return prev;
      }
      if (prev.length >= MAX_COMPARE_ITEMS) {
        outcome = { ok: false, reason: 'limit', max: MAX_COMPARE_ITEMS };
        return prev;
      }
      return [...prev, product];
    });

    return outcome;
  }, []);

  const removeFromCompare = useCallback((productId) => {
    setItems((prev) => prev.filter((p) => p.id !== productId));
  }, []);

  const toggleCompare = useCallback((product) => {
    if (!product?.id) return { ok: false, reason: 'invalid' };
    let outcome = { ok: true, action: 'added' };

    setItems((prev) => {
      if (prev.some((p) => p.id === product.id)) {
        outcome = { ok: true, action: 'removed' };
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= MAX_COMPARE_ITEMS) {
        outcome = { ok: false, reason: 'limit', max: MAX_COMPARE_ITEMS };
        return prev;
      }
      outcome = { ok: true, action: 'added' };
      return [...prev, product];
    });

    return outcome;
  }, []);

  const clearCompare = useCallback(() => {
    setItems([]);
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      maxItems: MAX_COMPARE_ITEMS,
      isFull: items.length >= MAX_COMPARE_ITEMS,
      isOpen,
      setIsOpen,
      isInCompare,
      addToCompare,
      removeFromCompare,
      toggleCompare,
      clearCompare,
    }),
    [items, isOpen, isInCompare, addToCompare, removeFromCompare, toggleCompare, clearCompare]
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) {
    throw new Error('useCompare must be used within a CompareProvider');
  }
  return ctx;
}
