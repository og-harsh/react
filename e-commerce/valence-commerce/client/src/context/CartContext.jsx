import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { promoApi } from '../services/api.js';
import { EXPRESS_SHIPPING_USD, WARRANTY_RATE, roundMoney } from '../utils/format.js';

const CART_STORAGE_KEY = 'valence_cart_items';
const PROMO_STORAGE_KEY = 'valence_cart_promo';

const CartContext = createContext(null);

function makeItemKey(productId, finishSkuSuffix = '') {
  return `${productId}::${finishSkuSuffix || 'STD'}`;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [promo, setPromo] = useState(() => {
    try {
      const saved = localStorage.getItem(PROMO_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage error
    }
  }, [items]);

  useEffect(() => {
    try {
      if (promo) {
        localStorage.setItem(PROMO_STORAGE_KEY, JSON.stringify(promo));
      } else {
        localStorage.removeItem(PROMO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage error
    }
  }, [promo]);

  const totals = useMemo(() => {
    let itemCount = 0;
    let itemsSubtotalUSD = 0;
    let warrantyTotalUSD = 0;

    for (const item of items) {
      const qty = Math.max(1, Number(item.quantity || 1));
      const unitPrice = roundMoney(item.unitPriceUSD || 0);
      const unitWarranty = item.includeWarranty ? roundMoney(unitPrice * WARRANTY_RATE) : 0;
      itemCount += qty;
      itemsSubtotalUSD = roundMoney(itemsSubtotalUSD + unitPrice * qty);
      warrantyTotalUSD = roundMoney(warrantyTotalUSD + unitWarranty * qty);
    }

    const subtotalUSD = roundMoney(itemsSubtotalUSD + warrantyTotalUSD);
    const shippingBaseUSD = items.length > 0 ? EXPRESS_SHIPPING_USD : 0;

    let discountUSD = 0;
    let shippingDiscountUSD = 0;
    let promoValidForCurrentSubtotal = Boolean(promo);

    if (promo && items.length > 0) {
      if (promo.code === 'LAUNCH20' && subtotalUSD <= 300) {
        promoValidForCurrentSubtotal = false;
      } else if (promo.type === 'percent') {
        discountUSD = roundMoney(subtotalUSD * (Number(promo.value || 0) / 100));
      } else if (promo.type === 'fixed') {
        discountUSD = roundMoney(Math.min(subtotalUSD, Number(promo.value || 0)));
      } else if (promo.type === 'shipping') {
        shippingDiscountUSD = shippingBaseUSD;
      }
    }

    const shippingUSD = roundMoney(Math.max(0, shippingBaseUSD - shippingDiscountUSD));
    const totalUSD = roundMoney(Math.max(0, subtotalUSD - discountUSD + shippingUSD));

    return {
      itemCount,
      itemsSubtotalUSD,
      warrantyTotalUSD,
      subtotalUSD,
      shippingBaseUSD,
      shippingDiscountUSD,
      shippingUSD,
      discountUSD,
      totalUSD,
      promoValidForCurrentSubtotal,
    };
  }, [items, promo]);

  const addItem = useCallback((product, options = {}) => {
    if (!product?.id) return;
    const {
      finish = product.finishes?.[0] || {
        name: 'Standard',
        hex: '#141416',
        priceDelta: 0,
        skuSuffix: '',
      },
      quantity = 1,
      includeWarranty = false,
      openDrawer = true,
    } = options;

    const unitPriceUSD = roundMoney(product.priceUSD + (finish.priceDelta || 0));
    const key = makeItemKey(product.id, finish.skuSuffix);
    const maxStock = Number.isFinite(product.stock) ? product.stock : 20;

    setItems((prev) => {
      const idx = prev.findIndex((i) => i.key === key);
      if (idx !== -1) {
        const next = [...prev];
        const existing = next[idx];
        next[idx] = {
          ...existing,
          quantity: Math.min(maxStock, existing.quantity + Math.max(1, quantity)),
          includeWarranty: includeWarranty || existing.includeWarranty,
        };
        return next;
      }

      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          sku: `${product.sku}${finish.skuSuffix || ''}`,
          name: product.name,
          category: product.category,
          image: product.images?.[0] || '',
          stock: maxStock,
          finish: {
            name: finish.name,
            hex: finish.hex,
            priceDelta: finish.priceDelta || 0,
            skuSuffix: finish.skuSuffix || '',
          },
          unitPriceUSD,
          quantity: Math.min(maxStock, Math.max(1, quantity)),
          includeWarranty: Boolean(includeWarranty),
        },
      ];
    });

    if (openDrawer) {
      setIsOpen(true);
    }
  }, []);

  const updateQuantity = useCallback((key, quantity) => {
    const qty = Number(quantity);
    if (qty <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.key === key
          ? { ...item, quantity: Math.min(item.stock || 20, Math.max(1, qty)) }
          : item
      )
    );
  }, []);

  const toggleWarranty = useCallback((key) => {
    setItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, includeWarranty: !item.includeWarranty } : item
      )
    );
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromo(null);
  }, []);

  const applyPromo = useCallback(
    async (rawCode) => {
      const code = String(rawCode || '').trim().toUpperCase();
      if (!code) {
        throw new Error('Please enter a promo code.');
      }
      const data = await promoApi.validate(code, totals.subtotalUSD, EXPRESS_SHIPPING_USD);
      setPromo(data.promo);
      return data.promo;
    },
    [totals.subtotalUSD]
  );

  const removePromo = useCallback(() => {
    setPromo(null);
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), []);

  const value = useMemo(
    () => ({
      items,
      promo,
      isOpen,
      totals,
      itemCount: totals.itemCount,
      addItem,
      updateQuantity,
      toggleWarranty,
      removeItem,
      clearCart,
      applyPromo,
      removePromo,
      openCart,
      closeCart,
      toggleCart,
    }),
    [
      items,
      promo,
      isOpen,
      totals,
      addItem,
      updateQuantity,
      toggleWarranty,
      removeItem,
      clearCart,
      applyPromo,
      removePromo,
      openCart,
      closeCart,
      toggleCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
