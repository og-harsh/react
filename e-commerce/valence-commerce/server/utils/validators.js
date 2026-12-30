import crypto from 'crypto';

export const ORDER_STATUSES = [
  'Confirmed',
  'Assembling',
  'Quality Check',
  'Shipped',
  'Delivered',
];

export const ORDER_STATUS_META = {
  Confirmed: {
    location: 'VALENCE Digital Dispatch',
    note: 'Order verified and assigned to precision assembly queue.',
  },
  Assembling: {
    location: 'Zurich Micro-Assembly Bay 03',
    note: 'CNC chassis serialization and acoustic/optical core installation complete.',
  },
  'Quality Check': {
    location: 'Metrology & Burn-In Lab',
    note: 'Passed 12-hour thermal cycling, tolerance verification, and firmware flash.',
  },
  Shipped: {
    location: 'Global Air Cargo Hub',
    note: 'Sealed in anti-static flight case and handed off to priority courier.',
  },
  Delivered: {
    location: 'Destination Terminal',
    note: 'Signed receipt confirmed. Warranty telemetry activated.',
  },
};

export const CATEGORIES = ['Audio', 'Computing', 'Spatial', 'Power'];

export const EXPRESS_SHIPPING_USD = 25;
export const WARRANTY_RATE = 0.08; // 8% of unit price for 2-Year Valence Care+

export function roundMoney(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

export function sanitizeUser(user) {
  if (!user) return null;
  const { passwordHash, ...safe } = user;
  return safe;
}

export function generateOrderId(existingOrders = []) {
  const existingIds = new Set(existingOrders.map((o) => o.id));
  const year = new Date().getFullYear();
  for (let i = 0; i < 50; i += 1) {
    const code = crypto.randomInt(1000, 10000);
    const candidate = `VL-${year}-${code}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }
  return `VL-${year}-${Date.now().toString().slice(-6)}`;
}

export function computeRatingStats(reviews = []) {
  if (!reviews.length) {
    return { rating: 0, reviewCount: 0 };
  }
  const sum = reviews.reduce((acc, r) => acc + Number(r.rating || 0), 0);
  return {
    rating: Math.round((sum / reviews.length) * 10) / 10,
    reviewCount: reviews.length,
  };
}

/**
 * Validates and calculates a promo code discount against a subtotal and shipping fee.
 */
export function evaluatePromoCode(promoCodes = [], rawCode, subtotalUSD, baseShippingUSD = EXPRESS_SHIPPING_USD) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) {
    return { valid: false, reason: 'Please enter a promo code.' };
  }

  const promo = promoCodes.find((p) => p.code.toUpperCase() === code && p.active !== false);
  if (!promo) {
    return { valid: false, reason: `Promo code "${code}" is invalid or expired.` };
  }

  const subtotal = roundMoney(subtotalUSD);
  if (promo.minSubtotalUSD && subtotal <= promo.minSubtotalUSD) {
    return {
      valid: false,
      reason: `${promo.code} requires an order subtotal above $${promo.minSubtotalUSD.toFixed(2)}.`,
    };
  }

  let discountUSD = 0;
  let shippingDiscountUSD = 0;

  if (promo.type === 'percent') {
    discountUSD = roundMoney(subtotal * (promo.value / 100));
  } else if (promo.type === 'fixed') {
    discountUSD = roundMoney(Math.min(subtotal, promo.value));
  } else if (promo.type === 'shipping') {
    shippingDiscountUSD = roundMoney(baseShippingUSD);
  }

  const finalShippingUSD = roundMoney(Math.max(0, baseShippingUSD - shippingDiscountUSD));
  const totalDiscountUSD = roundMoney(discountUSD + shippingDiscountUSD);

  return {
    valid: true,
    code: promo.code,
    type: promo.type,
    value: promo.value,
    label: promo.label,
    description: promo.description,
    discountUSD,
    shippingDiscountUSD,
    totalDiscountUSD,
    shippingUSD: finalShippingUSD,
    estimatedTotalUSD: roundMoney(Math.max(0, subtotal - discountUSD + finalShippingUSD)),
  };
}
