// Currency & Storefront Formatting Utilities
// Supports International (USD) and India (INR) storefronts as specified for VELORA®.

export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1, label: 'USD ($)' },
  INR: { code: 'INR', symbol: '₹', rate: 84, label: 'INR (₹)' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, label: 'EUR (€)' },
};

export function formatPrice(amountUSD, currencyCode = 'USD') {
  const currency = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const converted = amountUSD * currency.rate;
  if (currency.code === 'INR') {
    return `${currency.symbol}${Math.round(converted / 10) * 10}`.replace(
      /\B(?=(\d{3})+(?!\d))/g,
      ','
    );
  }
  const hasDecimals = Math.abs(converted % 1) > 0.001;
  return `${currency.symbol}${hasDecimals ? converted.toFixed(2) : Math.round(converted)}`;
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');
}

// Demo coupon system — clearly marked for frontend demonstration
export const PROMO_CODES = {
  VELORA10: {
    code: 'VELORA10',
    type: 'percent',
    value: 10,
    description: '10% off your first story',
  },
  SUMMER20: {
    code: 'SUMMER20',
    type: 'percent',
    value: 20,
    minSubtotal: 150,
    description: '20% off orders over $150',
  },
  SHIPFREE: {
    code: 'SHIPFREE',
    type: 'shipping',
    value: 0,
    description: 'Complimentary express shipping',
  },
};

export function evaluatePromoCode(rawCode, subtotal) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!code) return { valid: false, message: 'Enter a promo code to apply.' };
  const promo = PROMO_CODES[code];
  if (!promo) {
    return {
      valid: false,
      message: 'Code not recognized. Try VELORA10, SUMMER20, or SHIPFREE.',
    };
  }
  if (promo.minSubtotal && subtotal < promo.minSubtotal) {
    return {
      valid: false,
      message: `${code} requires a minimum subtotal of $${promo.minSubtotal}.`,
    };
  }
  return { valid: true, promo, message: `Applied ${code} — ${promo.description}` };
}

export function computeCartTotals(items, appliedPromo = null) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const freeShippingThreshold = 140;
  let shipping = items.length === 0 ? 0 : subtotal >= freeShippingThreshold ? 0 : 14;
  let discount = 0;

  if (appliedPromo && items.length > 0) {
    if (appliedPromo.type === 'percent') {
      if (!appliedPromo.minSubtotal || subtotal >= appliedPromo.minSubtotal) {
        discount = Math.round(subtotal * (appliedPromo.value / 100) * 100) / 100;
      }
    } else if (appliedPromo.type === 'shipping') {
      shipping = 0;
    }
  }

  const total = Math.max(0, Math.round((subtotal - discount + shipping) * 100) / 100);
  return {
    subtotal: Math.round(subtotal * 100) / 100,
    discount,
    shipping,
    total,
    freeShippingThreshold,
    amountUntilFreeShipping: Math.max(0, freeShippingThreshold - subtotal),
  };
}
