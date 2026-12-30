import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { USD_TO_INR_RATE, formatCurrency } from '../utils/format.js';

const CURRENCY_STORAGE_KEY = 'valence_currency';
const CurrencyContext = createContext(null);

export function CurrencyProvider({ children }) {
  const [currency, setCurrencyState] = useState(() => {
    try {
      const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
      return saved === 'INR' || saved === 'USD' ? saved : 'USD';
    } catch {
      return 'USD';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, currency);
    } catch {
      // Ignore storage error
    }
  }, [currency]);

  const setCurrency = useCallback((next) => {
    if (next === 'USD' || next === 'INR') {
      setCurrencyState(next);
    }
  }, []);

  const toggleCurrency = useCallback(() => {
    setCurrencyState((prev) => (prev === 'USD' ? 'INR' : 'USD'));
  }, []);

  const convertPrice = useCallback(
    (amountUSD) => {
      const num = Number(amountUSD || 0);
      return currency === 'INR' ? num * USD_TO_INR_RATE : num;
    },
    [currency]
  );

  const formatPrice = useCallback(
    (amountUSD, options = {}) => formatCurrency(amountUSD, currency, options),
    [currency]
  );

  const value = useMemo(
    () => ({
      currency,
      symbol: currency === 'INR' ? '₹' : '$',
      rate: currency === 'INR' ? USD_TO_INR_RATE : 1,
      setCurrency,
      toggleCurrency,
      convertPrice,
      formatPrice,
    }),
    [currency, setCurrency, toggleCurrency, convertPrice, formatPrice]
  );

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return ctx;
}
