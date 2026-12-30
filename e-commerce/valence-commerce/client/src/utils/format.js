export const USD_TO_INR_RATE = 84.0;
export const EXPRESS_SHIPPING_USD = 25;
export const WARRANTY_RATE = 0.08;

export const ORDER_STATUSES = [
  'Confirmed',
  'Assembling',
  'Quality Check',
  'Shipped',
  'Delivered',
];

export function roundMoney(value) {
  return Math.round((Number(value || 0) + Number.EPSILON) * 100) / 100;
}

export function formatCurrency(amountUSD, currency = 'USD', { showDecimals = false } = {}) {
  const num = Number(amountUSD || 0);
  if (currency === 'INR') {
    const inr = num * USD_TO_INR_RATE;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: showDecimals ? 2 : 0,
      maximumFractionDigits: showDecimals ? 2 : 0,
    }).format(inr);
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(num);
}

export function formatDate(isoString, includeTime = false) {
  if (!isoString) return '—';
  const date = new Date(isoString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    ...(includeTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  }).format(date);
}
