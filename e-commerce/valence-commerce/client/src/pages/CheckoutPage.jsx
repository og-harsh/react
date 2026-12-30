import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CreditCard,
  Printer,
  ShieldCheck,
  Smartphone,
  Truck,
  Zap,
} from 'lucide-react';
import { ordersApi } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { EXPRESS_SHIPPING_USD, formatDate, roundMoney } from '../utils/format.js';

const STEPS = [
  { id: 1, label: 'Shipping' },
  { id: 2, label: 'Delivery' },
  { id: 3, label: 'Payment' },
];

export default function CheckoutPage() {
  const { user, isAuthenticated } = useAuth();
  const { items, promo, totals, clearCart } = useCart();
  const { formatPrice } = useCurrency();
  const toast = useToast();

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const [formError, setFormError] = useState('');

  // Step 1: Contact & Address
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [address, setAddress] = useState({
    line1: '',
    line2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
  });
  const [notes, setNotes] = useState('');

  // Step 2: Delivery Tier
  const [deliveryTier, setDeliveryTier] = useState('express'); // 'standard' | 'express'

  // Step 3: Sandbox Payment
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'upi' | 'applepay'
  const [card, setCard] = useState({
    number: '',
    expiry: '',
    cvc: '',
    holder: '',
  });
  const [upiId, setUpiId] = useState('');

  // Auto-fill when signed in
  useEffect(() => {
    if (isAuthenticated && user) {
      setCustomer((prev) => ({
        ...prev,
        name: prev.name || user.name || '',
        email: prev.email || user.email || '',
      }));
      setCard((prev) => ({
        ...prev,
        holder: prev.holder || user.name || '',
      }));
    }
  }, [isAuthenticated, user]);

  // Compute tier-aware live shipping & final total matching server logic
  const baseShippingUSD = deliveryTier === 'standard' ? 0 : EXPRESS_SHIPPING_USD;
  const freeShipWaived = deliveryTier === 'express' && promo?.code === 'FREESHIP';
  const effectiveShippingUSD = freeShipWaived ? 0 : baseShippingUSD;
  const grandTotalUSD = roundMoney(
    Math.max(0, totals.subtotalUSD - totals.discountUSD + effectiveShippingUSD)
  );

  const validateStep1 = () => {
    if (customer.name.trim().length < 2) return 'Recipient full name is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      return 'Enter a valid contact email.';
    }
    if (!address.line1.trim() || !address.city.trim() || !address.postalCode.trim() || !address.country.trim()) {
      return 'Complete all required shipping address fields.';
    }
    return '';
  };

  const validateStep3 = () => {
    if (paymentMethod === 'card') {
      const digits = card.number.replace(/\s+/g, '');
      if (digits.length < 13 || digits.length > 19 || !/^\d+$/.test(digits)) {
        return 'Enter a valid sandbox card number (13–19 digits).';
      }
      if (!/^\d{2}\/\d{2}$/.test(card.expiry.trim())) {
        return 'Enter card expiry as MM/YY.';
      }
      if (!/^\d{3,4}$/.test(card.cvc.trim())) {
        return 'Enter a 3- or 4-digit CVC code.';
      }
      if (card.holder.trim().length < 2) {
        return 'Enter the cardholder name.';
      }
    } else if (paymentMethod === 'upi') {
      if (!/^[a-zA-Z0-9._-]+@[a-zA-Z]{2,}$/.test(upiId.trim())) {
        return 'Enter a valid UPI ID (e.g., alex@okaxis).';
      }
    }
    return '';
  };

  const handleNext = () => {
    setFormError('');
    if (step === 1) {
      const err = validateStep1();
      if (err) {
        setFormError(err);
        return;
      }
    }
    setStep((s) => Math.min(3, s + 1));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setFormError('');

    const step1Err = validateStep1();
    if (step1Err) {
      setStep(1);
      setFormError(step1Err);
      return;
    }

    const payErr = validateStep3();
    if (payErr) {
      setFormError(payErr);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          finishSkuSuffix: item.finish?.skuSuffix || '',
          finishName: item.finish?.name || '',
          includeWarranty: Boolean(item.includeWarranty),
        })),
        customer: {
          name: customer.name.trim(),
          email: customer.email.trim(),
          phone: customer.phone.trim(),
        },
        shippingAddress: {
          line1: address.line1.trim(),
          line2: address.line2.trim(),
          city: address.city.trim(),
          state: address.state.trim(),
          postalCode: address.postalCode.trim(),
          country: address.country.trim(),
        },
        deliveryTier,
        promoCode:
          promo?.code && totals.promoValidForCurrentSubtotal ? promo.code : '',
        paymentMethod,
        notes: notes.trim(),
      };

      const res = await ordersApi.create(payload);
      setReceipt(res.order);
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      toast.success(`Order ${res.order.id} confirmed!`, { code: 'DISPATCHED' });
    } catch (err) {
      setFormError(err.message || 'Unable to process order. Please verify details.');
      toast.error(err.message || 'Checkout failed');
    } finally {
      setSubmitting(false);
    }
  };

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  // ── ORDER CONFIRMATION RECEIPT / PRINTABLE INVOICE ──────────────────────
  if (receipt) {
    return (
      <div className="min-h-screen bg-obsidian pt-28 md:pt-36 pb-24 px-6 md:px-10">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Action Banner */}
          <div className="no-print flex flex-wrap items-center justify-between gap-4 pb-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 bg-signal text-obsidian flex items-center justify-center">
                <Check className="w-4 h-4" strokeWidth={2.5} />
              </span>
              <div>
                <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal">
                  Dispatch Confirmed
                </div>
                <div className="font-display text-xl text-titanium">
                  Thank you, {receipt.customer?.name}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2.5 bg-graphite hairline-border hover:border-signal font-mono text-[10px] tracking-telemetry uppercase text-titanium flex items-center gap-2 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" /> Print / Save Invoice
              </button>
              <Link
                to={isAuthenticated ? '/account' : '/shop'}
                className="px-4 py-2.5 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase flex items-center gap-1.5"
              >
                {isAuthenticated ? 'Track Order' : 'Continue'} <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Printable Receipt Card */}
          <section className="printable-invoice bg-graphite hairline-border p-7 md:p-10 shadow-hud">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-8 hairline-b">
              <div>
                <div className="font-display text-2xl font-semibold tracking-[0.12em] uppercase">
                  VALENCE<span className="print-accent text-signal">®</span>
                </div>
                <p className="font-mono text-[10px] tracking-telemetry uppercase text-steel mt-1">
                  Precision Industrial Hardware · Official Receipt
                </p>
              </div>
              <div className="sm:text-right">
                <div className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                  Order Reference
                </div>
                <div className="tabular-nums-mono text-2xl font-semibold text-titanium mt-0.5">
                  {receipt.id}
                </div>
                <div className="font-mono text-[10px] text-steel mt-1">
                  {formatDate(receipt.createdAt, true)}
                </div>
              </div>
            </div>

            {/* Meta Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-7 hairline-b text-xs">
              <div>
                <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel mb-2">
                  Ship To
                </div>
                <div className="text-titanium font-medium">{receipt.customer?.name}</div>
                <div className="text-steel mt-1">{receipt.shippingAddress?.line1}</div>
                {receipt.shippingAddress?.line2 && (
                  <div className="text-steel">{receipt.shippingAddress.line2}</div>
                )}
                <div className="text-steel">
                  {receipt.shippingAddress?.city}
                  {receipt.shippingAddress?.state ? `, ${receipt.shippingAddress.state}` : ''}{' '}
                  {receipt.shippingAddress?.postalCode}
                </div>
                <div className="text-steel">{receipt.shippingAddress?.country}</div>
              </div>

              <div>
                <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel mb-2">
                  Tracking Telemetry
                </div>
                <div className="tabular-nums-mono text-titanium">{receipt.trackingNumber}</div>
                <div className="text-steel mt-1 capitalize">
                  {receipt.deliveryTier === 'standard'
                    ? 'Standard Ground (Free)'
                    : 'Priority Air Express'}
                </div>
                <div className="text-steel mt-1">
                  Est. Arrival: {formatDate(receipt.estimatedDelivery)}
                </div>
              </div>

              <div>
                <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel mb-2">
                  Status & Payment
                </div>
                <div className="print-accent font-mono text-xs uppercase text-signal">
                  {receipt.status}
                </div>
                <div className="text-steel mt-1 uppercase">
                  {receipt.paymentMethod} · Sandbox Auth
                </div>
                <div className="text-steel mt-1">{receipt.customer?.email}</div>
              </div>
            </div>

            {/* Line Items */}
            <div className="py-6 hairline-b overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[480px]">
                <thead>
                  <tr className="font-mono text-[9px] tracking-telemetry uppercase text-steel hairline-b">
                    <th className="pb-3">SKU</th>
                    <th className="pb-3">Instrument</th>
                    <th className="pb-3 text-center">Qty</th>
                    <th className="pb-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {(receipt.items || []).map((item, idx) => (
                    <tr key={`${item.sku}-${idx}`}>
                      <td className="py-3.5 font-mono text-[10px] text-steel">{item.sku}</td>
                      <td className="py-3.5">
                        <div className="text-titanium font-medium">{item.name}</div>
                        <div className="text-[10px] text-steel">
                          {item.finish?.name}
                          {item.includeWarranty ? ' · +2YR Valence Care+' : ''}
                        </div>
                      </td>
                      <td className="py-3.5 text-center tabular-nums-mono text-titanium">
                        {item.quantity}
                      </td>
                      <td className="py-3.5 text-right tabular-nums-mono text-titanium">
                        {formatPrice(item.lineTotalUSD, { showDecimals: true })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals Breakdown */}
            <div className="pt-6 ml-auto max-w-xs space-y-2 text-xs">
              <div className="flex justify-between text-steel">
                <span>Hardware Subtotal</span>
                <span className="tabular-nums-mono text-titanium">
                  {formatPrice(receipt.pricing?.itemsSubtotalUSD, { showDecimals: true })}
                </span>
              </div>
              {receipt.pricing?.warrantyTotalUSD > 0 && (
                <div className="flex justify-between text-steel">
                  <span>Valence Care+</span>
                  <span className="tabular-nums-mono text-titanium">
                    {formatPrice(receipt.pricing.warrantyTotalUSD, { showDecimals: true })}
                  </span>
                </div>
              )}
              {receipt.pricing?.discountUSD > 0 && (
                <div className="flex justify-between print-accent text-signal">
                  <span>Promo ({receipt.promo?.code})</span>
                  <span className="tabular-nums-mono">
                    -{formatPrice(receipt.pricing.discountUSD, { showDecimals: true })}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-steel">
                <span>Shipping</span>
                <span className="tabular-nums-mono text-titanium">
                  {receipt.pricing?.shippingUSD === 0
                    ? 'FREE'
                    : formatPrice(receipt.pricing?.shippingUSD, { showDecimals: true })}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-3 hairline-t">
                <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                  Total Authorized
                </span>
                <span className="tabular-nums-mono text-xl font-semibold text-titanium">
                  {formatPrice(receipt.pricing?.totalUSD, { showDecimals: true })}
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  // ── EMPTY CART GUARD ────────────────────────────────────────────────────
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-obsidian pt-36 pb-24 px-6 flex items-start justify-center">
        <div className="max-w-lg w-full bg-graphite hairline-border p-10 text-center">
          <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
            Checkout // No Active Items
          </div>
          <h1 className="font-display text-3xl text-titanium">Your bag is empty</h1>
          <p className="text-sm text-steel mt-2">
            Add hardware to your bag before initiating precision dispatch.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-signal text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase"
          >
            Browse Catalog <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  // ── 3-STEP CHECKOUT FLOW ────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-obsidian pt-28 md:pt-36 pb-24 px-6 md:px-10">
      <div className="max-w-[1440px] mx-auto">
        <div className="pb-8 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
              Encrypted Dispatch // 3-Step Flow
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-titanium">
              Checkout
            </h1>
          </div>

          {/* Progress Rail */}
          <div className="flex items-center gap-2 sm:gap-4">
            {STEPS.map((s, idx) => {
              const completed = step > s.id;
              const current = step === s.id;
              return (
                <div key={s.id} className="flex items-center gap-2 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => (s.id < step ? setStep(s.id) : null)}
                    className={`flex items-center gap-2 font-mono text-[10px] tracking-telemetry uppercase transition-colors ${
                      current
                        ? 'text-titanium'
                        : completed
                          ? 'text-signal cursor-pointer'
                          : 'text-steel'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 flex items-center justify-center border text-[10px] ${
                        current
                          ? 'border-signal bg-signal text-obsidian font-semibold'
                          : completed
                            ? 'border-signal text-signal'
                            : 'border-white/20 text-steel'
                      }`}
                    >
                      {completed ? <Check className="w-3 h-3" /> : `0${s.id}`}
                    </span>
                    <span className="hidden sm:inline">{s.label}</span>
                  </button>
                  {idx < STEPS.length - 1 && <span className="w-6 sm:w-10 h-px bg-white/15" />}
                </div>
              );
            })}
          </div>
        </div>

        <form
          onSubmit={handlePlaceOrder}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Form Panel */}
          <div className="lg:col-span-8 bg-graphite hairline-border p-6 md:p-9">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between pb-4 hairline-b">
                    <h2 className="font-display text-2xl text-titanium">
                      01 · Contact & Shipping Address
                    </h2>
                    {!isAuthenticated && (
                      <Link
                        to="/auth?redirect=/checkout"
                        className="font-mono text-[10px] tracking-telemetry uppercase text-signal hover:underline"
                      >
                        Sign In to Autofill
                      </Link>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.name}
                        onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                        placeholder="Alex Mercer"
                        className="w-full bg-obsidian hairline-border px-3.5 py-3 text-sm text-titanium outline-none focus:border-signal"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={customer.email}
                        onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                        placeholder="alex@valence.tech"
                        className="w-full bg-obsidian hairline-border px-3.5 py-3 text-sm text-titanium outline-none focus:border-signal font-mono text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                      Phone (Courier Alerts)
                    </label>
                    <input
                      type="tel"
                      value={customer.phone}
                      onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                      placeholder="+1 (415) 555-0194"
                      className="w-full bg-obsidian hairline-border px-3.5 py-3 text-sm text-titanium outline-none focus:border-signal font-mono text-xs"
                    />
                  </div>

                  <div className="pt-2 hairline-t space-y-4">
                    <div>
                      <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        required
                        value={address.line1}
                        onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                        placeholder="742 Brannan St, Studio 4B"
                        className="w-full bg-obsidian hairline-border px-3.5 py-3 text-sm text-titanium outline-none focus:border-signal"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                        Apartment / Suite / Floor
                      </label>
                      <input
                        type="text"
                        value={address.line2}
                        onChange={(e) => setAddress({ ...address, line2: e.target.value })}
                        placeholder="Optional"
                        className="w-full bg-obsidian hairline-border px-3.5 py-3 text-sm text-titanium outline-none focus:border-signal"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                          City *
                        </label>
                        <input
                          type="text"
                          required
                          value={address.city}
                          onChange={(e) => setAddress({ ...address, city: e.target.value })}
                          placeholder="San Francisco"
                          className="w-full bg-obsidian hairline-border px-3.5 py-3 text-sm text-titanium outline-none focus:border-signal"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                          State / Region
                        </label>
                        <input
                          type="text"
                          value={address.state}
                          onChange={(e) => setAddress({ ...address, state: e.target.value })}
                          placeholder="CA"
                          className="w-full bg-obsidian hairline-border px-3.5 py-3 text-sm text-titanium outline-none focus:border-signal"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                          Postal Code *
                        </label>
                        <input
                          type="text"
                          required
                          value={address.postalCode}
                          onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                          placeholder="94103"
                          className="w-full bg-obsidian hairline-border px-3.5 py-3 text-sm text-titanium outline-none focus:border-signal font-mono text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                        Country *
                      </label>
                      <input
                        type="text"
                        required
                        value={address.country}
                        onChange={(e) => setAddress({ ...address, country: e.target.value })}
                        placeholder="United States"
                        className="w-full bg-obsidian hairline-border px-3.5 py-3 text-sm text-titanium outline-none focus:border-signal"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <h2 className="font-display text-2xl text-titanium pb-4 hairline-b">
                    02 · Select Delivery Tier
                  </h2>

                  <div className="space-y-3">
                    {[
                      {
                        id: 'standard',
                        title: 'Standard Ground Freight',
                        eta: '5–7 Business Days',
                        desc: 'Carbon-neutral consolidated dispatch in anti-static shock packaging.',
                        priceLabel: 'FREE',
                        icon: Truck,
                      },
                      {
                        id: 'express',
                        title: 'Priority Air Express',
                        eta: '2–3 Business Days',
                        desc: 'Direct Zurich air-cargo lane with real-time customs clearance & signature.',
                        priceLabel:
                          promo?.code === 'FREESHIP'
                            ? 'FREE (FREESHIP)'
                            : formatPrice(EXPRESS_SHIPPING_USD, { showDecimals: true }),
                        icon: Zap,
                      },
                    ].map((tier) => {
                      const active = deliveryTier === tier.id;
                      const Icon = tier.icon;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setDeliveryTier(tier.id)}
                          className={`w-full p-5 text-left hairline-border transition-colors flex items-start justify-between gap-4 ${
                            active
                              ? 'border-signal bg-signal/10'
                              : 'bg-obsidian hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-start gap-4">
                            <span
                              className={`w-10 h-10 hairline-border flex items-center justify-center shrink-0 ${
                                active ? 'text-signal border-signal' : 'text-steel'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </span>
                            <div>
                              <div className="font-display text-lg text-titanium">{tier.title}</div>
                              <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mt-0.5">
                                {tier.eta}
                              </div>
                              <p className="text-xs text-steel mt-2 leading-relaxed">{tier.desc}</p>
                            </div>
                          </div>
                          <span className="tabular-nums-mono text-sm font-medium text-titanium shrink-0">
                            {tier.priceLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                      Courier / Assembly Notes (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Concierge desk instructions, gate code, calibration sheet request…"
                      className="w-full bg-obsidian hairline-border px-3.5 py-2.5 text-sm text-titanium outline-none focus:border-signal resize-none"
                    />
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 hairline-b">
                    <h2 className="font-display text-2xl text-titanium">
                      03 · Payment Authorization
                    </h2>
                    <span className="font-mono text-[9px] tracking-telemetry uppercase px-2.5 py-1 bg-amber-400/15 border border-amber-400/40 text-amber-300">
                      Sandbox Demo Mode
                    </span>
                  </div>

                  <p className="text-xs text-steel flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-signal shrink-0" />
                    No real funds are charged. Enter any valid-format test details to generate an
                    order receipt.
                  </p>

                  {/* Payment Method Selector */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: 'card', label: 'Card', icon: CreditCard },
                      { id: 'upi', label: 'UPI', icon: Smartphone },
                      { id: 'applepay', label: 'Apple Pay', icon: Zap },
                    ].map((pm) => {
                      const active = paymentMethod === pm.id;
                      const Icon = pm.icon;
                      return (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => {
                            setPaymentMethod(pm.id);
                            setFormError('');
                          }}
                          className={`py-3.5 hairline-border flex flex-col items-center gap-1.5 font-mono text-[10px] tracking-telemetry uppercase transition-colors ${
                            active
                              ? 'border-signal bg-signal/10 text-titanium'
                              : 'bg-obsidian text-steel hover:text-titanium'
                          }`}
                        >
                          <Icon className={`w-4 h-4 ${active ? 'text-signal' : ''}`} />
                          {pm.label}
                        </button>
                      );
                    })}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="space-y-4 pt-2">
                      <div>
                        <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                          Card Number
                        </label>
                        <input
                          type="text"
                          value={card.number}
                          onChange={(e) =>
                            setCard({ ...card, number: formatCardNumber(e.target.value) })
                          }
                          placeholder="4242 4242 4242 4242"
                          className="w-full bg-obsidian hairline-border px-3.5 py-3 font-mono text-sm text-titanium outline-none focus:border-signal"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                            Expiry (MM/YY)
                          </label>
                          <input
                            type="text"
                            maxLength={5}
                            value={card.expiry}
                            onChange={(e) => {
                              let v = e.target.value.replace(/[^\d/]/g, '');
                              if (v.length === 2 && !v.includes('/') && card.expiry.length < v.length) {
                                v = `${v}/`;
                              }
                              setCard({ ...card, expiry: v });
                            }}
                            placeholder="08/29"
                            className="w-full bg-obsidian hairline-border px-3.5 py-3 font-mono text-sm text-titanium outline-none focus:border-signal"
                          />
                        </div>
                        <div>
                          <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                            CVC
                          </label>
                          <input
                            type="text"
                            maxLength={4}
                            value={card.cvc}
                            onChange={(e) =>
                              setCard({ ...card, cvc: e.target.value.replace(/\D/g, '') })
                            }
                            placeholder="424"
                            className="w-full bg-obsidian hairline-border px-3.5 py-3 font-mono text-sm text-titanium outline-none focus:border-signal"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          value={card.holder}
                          onChange={(e) => setCard({ ...card, holder: e.target.value })}
                          placeholder="ALEX MERCER"
                          className="w-full bg-obsidian hairline-border px-3.5 py-3 text-sm text-titanium outline-none focus:border-signal"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'upi' && (
                    <div className="pt-2">
                      <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                        UPI Virtual Payment Address
                      </label>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="alex@okaxis"
                        className="w-full bg-obsidian hairline-border px-3.5 py-3 font-mono text-sm text-titanium outline-none focus:border-signal"
                      />
                    </div>
                  )}

                  {paymentMethod === 'applepay' && (
                    <div className="p-5 bg-obsidian hairline-border text-xs text-steel leading-relaxed">
                      Express biometric token authorization simulated. Click{' '}
                      <span className="text-titanium font-mono">Authorize & Place Order</span> to
                      finalize your sandbox receipt immediately.
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {formError && (
              <div className="mt-6 p-3.5 bg-red-500/10 border border-red-500/40 font-mono text-[11px] text-red-400">
                {formError}
              </div>
            )}

            {/* Step Navigation Buttons */}
            <div className="mt-8 pt-6 hairline-t flex items-center justify-between gap-4">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setFormError('');
                    setStep((s) => s - 1);
                  }}
                  className="px-5 py-3 hairline-border hover:border-white/30 font-mono text-[10px] tracking-telemetry uppercase text-titanium flex items-center gap-2 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
              ) : (
                <Link
                  to="/cart"
                  className="font-mono text-[10px] tracking-telemetry uppercase text-steel hover:text-titanium flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Edit Bag
                </Link>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-7 py-3.5 bg-titanium hover:bg-signal text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase flex items-center gap-2 transition-colors"
                >
                  Continue <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-7 py-3.5 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[11px] font-semibold tracking-telemetry uppercase flex items-center gap-2 transition-colors disabled:opacity-40"
                >
                  {submitting
                    ? 'Authorizing…'
                    : `Authorize & Place Order · ${formatPrice(grandTotalUSD, {
                        showDecimals: true,
                      })}`}
                </button>
              )}
            </div>
          </div>

          {/* Right Live Order Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-graphite hairline-border p-6 space-y-5">
            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal">
              Manifest Summary ({totals.itemCount})
            </div>

            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1" data-lenis-prevent>
              {items.map((item) => (
                <div key={item.key} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt=""
                    className="w-12 h-12 object-cover bg-obsidian hairline-border shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-titanium truncate">{item.name}</div>
                    <div className="font-mono text-[9px] text-steel">
                      {item.quantity}× · {item.finish?.name}
                      {item.includeWarranty ? ' · Care+' : ''}
                    </div>
                  </div>
                  <span className="tabular-nums-mono text-xs text-titanium shrink-0">
                    {formatPrice(item.unitPriceUSD * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-4 hairline-t text-xs">
              <div className="flex justify-between text-steel">
                <span>Hardware Subtotal</span>
                <span className="tabular-nums-mono text-titanium">
                  {formatPrice(totals.itemsSubtotalUSD, { showDecimals: true })}
                </span>
              </div>
              {totals.warrantyTotalUSD > 0 && (
                <div className="flex justify-between text-steel">
                  <span>Valence Care+</span>
                  <span className="tabular-nums-mono text-titanium">
                    {formatPrice(totals.warrantyTotalUSD, { showDecimals: true })}
                  </span>
                </div>
              )}
              {totals.discountUSD > 0 && (
                <div className="flex justify-between text-signal">
                  <span>Promo ({promo?.code})</span>
                  <span className="tabular-nums-mono">
                    -{formatPrice(totals.discountUSD, { showDecimals: true })}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-steel">
                <span>{deliveryTier === 'standard' ? 'Standard Freight' : 'Air Express'}</span>
                <span className="tabular-nums-mono text-titanium">
                  {effectiveShippingUSD === 0
                    ? 'FREE'
                    : formatPrice(effectiveShippingUSD, { showDecimals: true })}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-3 hairline-t">
                <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                  Total Due
                </span>
                <span className="tabular-nums-mono text-xl font-semibold text-titanium">
                  {formatPrice(grandTotalUSD, { showDecimals: true })}
                </span>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
