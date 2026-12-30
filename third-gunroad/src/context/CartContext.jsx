import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { computeCartTotals, evaluatePromoCode } from '../utils/format';

const CartContext = createContext(null);
const CART_STORAGE_KEY = 'velora_cart_v1';
const PROMO_STORAGE_KEY = 'velora_promo_v1';

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readStorage(CART_STORAGE_KEY, []));
  const [appliedPromo, setAppliedPromo] = useState(() => readStorage(PROMO_STORAGE_KEY, null));

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [items]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(appliedPromo));
    } catch {
      // Ignore
    }
  }, [appliedPromo]);

  const addItem = (product, options = {}) => {
    const color = options.color || product.colors?.[0]?.name || 'Default';
    const colorHex =
      options.colorHex ||
      product.colors?.find((c) => c.name === color)?.hex ||
      product.colors?.[0]?.hex ||
      '#292820';
    const size = options.size || product.sizes?.[0] || 'One Size';
    const quantity = Math.max(1, Number(options.quantity || 1));
    const lineId = `${product.id}__${color}__${size}`;

    setItems((prev) => {
      const existing = prev.find((i) => i.lineId === lineId);
      if (existing) {
        return prev.map((i) =>
          i.lineId === lineId ? { ...i, quantity: Math.min(20, i.quantity + quantity) } : i
        );
      }
      return [
        ...prev,
        {
          lineId,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          category: product.category,
          price: product.price,
          image: product.images?.[0] || '',
          color,
          colorHex,
          size,
          quantity,
        },
      ];
    });
  };

  const updateQuantity = (lineId, nextQuantity) => {
    if (nextQuantity <= 0) {
      setItems((prev) => prev.filter((i) => i.lineId !== lineId));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.lineId === lineId ? { ...i, quantity: Math.min(20, nextQuantity) } : i))
    );
  };

  const removeItem = (lineId) => {
    setItems((prev) => prev.filter((i) => i.lineId !== lineId));
  };

  const clearCart = () => {
    setItems([]);
    setAppliedPromo(null);
  };

  const totals = useMemo(() => computeCartTotals(items, appliedPromo), [items, appliedPromo]);

  const applyPromoCode = (code) => {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const result = evaluatePromoCode(code, subtotal);
    if (result.valid) {
      setAppliedPromo(result.promo);
    }
    return result;
  };

  const removePromoCode = () => setAppliedPromo(null);

  const itemCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const value = {
    items,
    itemCount,
    totals,
    appliedPromo,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    applyPromoCode,
    removePromoCode,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
