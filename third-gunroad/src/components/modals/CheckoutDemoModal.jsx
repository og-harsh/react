import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Check, ShieldCheck } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/format';

export default function CheckoutDemoModal({ open, onClose }) {
  const { items, totals, clearCart } = useCart();
  const { currency, showToast } = useStore();
  const [form, setForm] = useState({
    name: '',
    email: '',
    city: '',
    country: 'India',
  });
  const [error, setError] = useState('');
  const [orderRef, setOrderRef] = useState('');

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) || !form.city.trim()) {
      setError('Please complete your name, valid email, and city to place a demo order.');
      return;
    }
    setError('');
    const ref = `VLR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderRef(ref);
    clearCart();
    showToast(`Demo order ${ref} confirmed.`);
  };

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Simulated demo checkout"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-espresso/55 backdrop-blur-xs"
        aria-label="Close checkout preview"
      />

      <div className="relative w-full max-w-lg bg-cream border border-espresso/20 p-6 sm:p-9 shadow-2xl max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 border border-espresso/20 hover:bg-espresso hover:text-cream transition-colors"
          aria-label="Close checkout modal"
        >
          <X className="w-4 h-4" />
        </button>

        {orderRef ? (
          <div className="py-6 space-y-5 text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-pistachio flex items-center justify-center">
              <Check className="w-6 h-6 text-espresso" />
            </div>
            <p className="editorial-label text-tomato">Demo Order Placed</p>
            <h2 className="font-display text-3xl text-espresso">Thank you, {form.name || 'guest'}.</h2>
            <p className="text-sm text-espresso/75 leading-relaxed">
              Your simulated order reference is{' '}
              <strong className="font-mono text-espresso">{orderRef}</strong>. Because this is a
              frontend demo storefront by KALPA LABS, no payment was charged and no shipment was created.
            </p>
            <div className="pt-3 flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/shop" onClick={onClose} className="btn-espresso">
                Continue Exploring
              </Link>
              <button type="button" onClick={onClose} className="btn-outline">
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="pr-10 space-y-1">
              <p className="editorial-label text-electric">Simulated Checkout Preview</p>
              <h2 className="font-display text-3xl text-espresso">Complete Demo Order</h2>
            </div>

            <div className="flex items-start gap-2.5 p-3.5 bg-cream-dark/60 border border-espresso/12 text-xs text-espresso/80">
              <ShieldCheck className="w-4 h-4 text-electric shrink-0 mt-0.5" />
              <span>
                Demo mode only — no credit card or real payment provider is connected. Ready to connect Stripe or Razorpay in production.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 space-y-1.5">
                <label htmlFor="chk-name" className="editorial-label text-espresso/60">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Riya Kapoor"
                  className="w-full bg-cream-light border border-espresso/20 px-4 py-3 text-sm focus:border-espresso focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label htmlFor="chk-email" className="editorial-label text-espresso/60">
                  Email *
                </label>
                <input
                  id="chk-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="riya@example.com"
                  className="w-full bg-cream-light border border-espresso/20 px-4 py-3 text-sm focus:border-espresso focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="chk-city" className="editorial-label text-espresso/60">
                  City *
                </label>
                <input
                  id="chk-city"
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Mumbai / London"
                  className="w-full bg-cream-light border border-espresso/20 px-4 py-3 text-sm focus:border-espresso focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="chk-country" className="editorial-label text-espresso/60">
                  Region
                </label>
                <select
                  id="chk-country"
                  value={form.country}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="w-full bg-cream-light border border-espresso/20 px-4 py-3 text-sm focus:border-espresso focus:outline-none"
                >
                  <option>India</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>European Union</option>
                  <option>Australia</option>
                </select>
              </div>
            </div>

            {error && <p className="text-xs text-tomato font-medium">{error}</p>}

            <div className="pt-4 border-t border-espresso/15 flex items-baseline justify-between">
              <span className="text-xs text-espresso/65 uppercase tracking-wider">
                {items.reduce((s, i) => s + i.quantity, 0)} items · Demo Total
              </span>
              <span className="font-display text-2xl tabular-nums">
                {formatPrice(totals.total, currency)}
              </span>
            </div>

            <button type="submit" className="btn-primary w-full !py-4">
              Place Demo Order
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
