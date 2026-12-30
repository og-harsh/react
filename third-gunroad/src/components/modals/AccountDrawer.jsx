import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowUpRight, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { CURRENCIES } from '../../utils/format';

export default function AccountDrawer() {
  const { accountOpen, setAccountOpen, currency, setCurrency, showToast } = useStore();
  const { wishlistCount } = useWishlist();
  const { itemCount } = useCart();
  const [email, setEmail] = useState('');
  const [signedInEmail, setSignedInEmail] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && accountOpen) setAccountOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [accountOpen, setAccountOpen]);

  if (!accountOpen) return null;

  const handleDemoSignIn = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email to preview your member drawer.');
      return;
    }
    setError('');
    setSignedInEmail(email.trim());
    setEmail('');
    showToast('Signed in to VELORA® demo account');
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Account and storefront preferences"
    >
      <button
        type="button"
        onClick={() => setAccountOpen(false)}
        className="absolute inset-0 bg-espresso/45 backdrop-blur-xs"
        aria-label="Close account drawer"
      />
      <div className="relative h-full w-full max-w-md bg-cream border-l border-espresso/15 p-7 sm:p-9 flex flex-col justify-between overflow-y-auto shadow-2xl">
        <div className="space-y-8">
          <div className="flex items-center justify-between border-b border-espresso/15 pb-5">
            <div>
              <p className="editorial-label text-espresso/50">Client Profile</p>
              <h2 className="font-display text-2xl mt-1">VELORA® Account</h2>
            </div>
            <button
              type="button"
              onClick={() => setAccountOpen(false)}
              className="p-2 border border-espresso/20 hover:bg-espresso hover:text-cream transition-colors"
              aria-label="Close drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {signedInEmail ? (
            <div className="p-5 bg-pistachio/45 border border-espresso/15 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-espresso">
                <Check className="w-4 h-4 text-espresso" /> Demo Session Active
              </div>
              <p className="text-sm text-espresso/85">
                Welcome back, <span className="font-medium">{signedInEmail}</span>. Your bag and wishlist stay synced in this browser via localStorage.
              </p>
              <button
                type="button"
                onClick={() => setSignedInEmail('')}
                className="link-editorial text-espresso hover:text-tomato"
              >
                Sign out
              </button>
            </div>
          ) : (
            <form onSubmit={handleDemoSignIn} noValidate className="space-y-4">
              <p className="text-sm text-espresso/75 leading-relaxed">
                Frontend preview only — enter any valid email to explore the member welcome state. No real credentials are collected or transmitted.
              </p>
              <div className="space-y-1.5">
                <label htmlFor="account-email" className="editorial-label text-espresso/60">
                  Email Address
                </label>
                <input
                  id="account-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@studio.com"
                  className="w-full bg-cream-light border border-espresso/25 px-4 py-3 text-sm focus:border-espresso focus:outline-none"
                />
                {error && <p className="text-xs text-tomato">{error}</p>}
              </div>
              <button type="submit" className="btn-espresso w-full">
                Continue (Demo Sign-In)
              </button>
            </form>
          )}

          {/* Region & Currency Switcher */}
          <div className="space-y-3 pt-6 border-t border-espresso/15">
            <span className="editorial-label text-espresso/55 block">Storefront Currency</span>
            <p className="text-xs text-espresso/65">
              Switch seamlessly between International (USD / EUR) and India (INR) storefronts.
            </p>
            <div className="grid grid-cols-3 gap-2">
              {Object.values(CURRENCIES).map((cur) => (
                <button
                  key={cur.code}
                  type="button"
                  onClick={() => {
                    setCurrency(cur.code);
                    showToast(`Storefront updated to ${cur.label}`);
                  }}
                  className={`py-2.5 px-2 text-xs font-medium tracking-wider border transition-colors ${
                    currency === cur.code
                      ? 'bg-espresso text-cream border-espresso'
                      : 'border-espresso/20 text-espresso hover:border-espresso'
                  }`}
                >
                  {cur.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="space-y-3 pt-6 border-t border-espresso/15">
            <span className="editorial-label text-espresso/55 block">Quick Links</span>
            <Link
              to="/wishlist"
              onClick={() => setAccountOpen(false)}
              className="flex items-center justify-between py-3 border-b border-espresso/12 text-sm hover:text-tomato transition-colors"
            >
              <span>Saved Wishlist ({wishlistCount})</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/cart"
              onClick={() => setAccountOpen(false)}
              className="flex items-center justify-between py-3 border-b border-espresso/12 text-sm hover:text-tomato transition-colors"
            >
              <span>Shopping Bag ({itemCount})</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              onClick={() => setAccountOpen(false)}
              className="flex items-center justify-between py-3 border-b border-espresso/12 text-sm hover:text-tomato transition-colors"
            >
              <span>Client Care &amp; Enquiries</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <p className="text-[11px] text-espresso/50 pt-8">
          VELORA® Demo Storefront by KALPA LABS. All cart, wishlist, and currency controls run locally in your browser.
        </p>
      </div>
    </div>
  );
}
