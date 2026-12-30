import React, { useState } from 'react';
import { ArrowRight, Tag, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/format';

export default function CartSummaryCard({ onCheckout }) {
  const { totals, appliedPromo, applyPromoCode, removePromoCode } = useCart();
  const { currency, showToast } = useStore();
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState(null);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.valid) {
      setPromoInput('');
      showToast(res.message);
    }
  };

  const progressPercent = Math.min(
    100,
    Math.round((totals.subtotal / totals.freeShippingThreshold) * 100)
  );

  return (
    <aside className="bg-cream-light border border-espresso/15 p-6 sm:p-8 space-y-6 lg:sticky lg:top-28">
      <div className="border-b border-espresso/15 pb-4 flex items-baseline justify-between">
        <h2 className="font-display text-2xl">Order Summary</h2>
        <span className="editorial-label text-espresso/50">Demo</span>
      </div>

      {/* Free Shipping Meter */}
      <div className="space-y-2">
        <p className="text-xs text-espresso/80">
          {totals.amountUntilFreeShipping === 0 || appliedPromo?.type === 'shipping' ? (
            <span className="font-medium text-electric">
              Complimentary express shipping unlocked.
            </span>
          ) : (
            <>
              Add{' '}
              <span className="font-semibold">
                {formatPrice(totals.amountUntilFreeShipping, currency)}
              </span>{' '}
              more for complimentary shipping.
            </>
          )}
        </p>
        <div className="h-1.5 w-full bg-espresso/10 overflow-hidden">
          <div
            className="h-full bg-tomato transition-all duration-500 ease-editorial"
            style={{ width: appliedPromo?.type === 'shipping' ? '100%' : `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Promo Code Input */}
      <div className="space-y-2.5 pt-2 border-t border-espresso/12">
        <span className="editorial-label text-espresso/60 flex items-center gap-1.5">
          <Tag className="w-3.5 h-3.5" /> Promo Code
        </span>
        {appliedPromo ? (
          <div className="flex items-center justify-between px-3.5 py-2.5 bg-pistachio/55 border border-espresso/15 text-xs">
            <span>
              <strong className="tracking-wider">{appliedPromo.code}</strong> —{' '}
              {appliedPromo.description}
            </span>
            <button
              type="button"
              onClick={() => {
                removePromoCode();
                setPromoFeedback(null);
              }}
              className="p-0.5 hover:text-tomato"
              aria-label="Remove promo code"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleApplyPromo} className="flex gap-2">
            <label htmlFor="promo-code" className="sr-only">
              Promo code
            </label>
            <input
              id="promo-code"
              type="text"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="VELORA10"
              className="flex-1 bg-cream border border-espresso/20 px-3.5 py-2.5 text-xs uppercase tracking-wider focus:border-espresso focus:outline-none"
            />
            <button type="submit" className="btn-outline !py-2.5 !px-4">
              Apply
            </button>
          </form>
        )}
        {promoFeedback && !promoFeedback.valid && (
          <p className="text-xs text-tomato">{promoFeedback.message}</p>
        )}
        <p className="text-[11px] text-espresso/50">
          Demo codes: <code>VELORA10</code> · <code>SUMMER20</code> ($150+) · <code>SHIPFREE</code>
        </p>
      </div>

      {/* Totals */}
      <dl className="space-y-3 pt-4 border-t border-espresso/15 text-sm">
        <div className="flex justify-between text-espresso/80">
          <dt>Subtotal</dt>
          <dd className="tabular-nums font-medium">{formatPrice(totals.subtotal, currency)}</dd>
        </div>
        {totals.discount > 0 && (
          <div className="flex justify-between text-tomato">
            <dt>Discount ({appliedPromo?.code})</dt>
            <dd className="tabular-nums font-medium">−{formatPrice(totals.discount, currency)}</dd>
          </div>
        )}
        <div className="flex justify-between text-espresso/80">
          <dt>Estimated Shipping</dt>
          <dd className="tabular-nums font-medium">
            {totals.shipping === 0 ? 'Complimentary' : formatPrice(totals.shipping, currency)}
          </dd>
        </div>
        <div className="flex justify-between pt-3 border-t border-espresso/20 text-base font-semibold text-espresso">
          <dt>Estimated Total</dt>
          <dd className="tabular-nums font-display text-2xl">{formatPrice(totals.total, currency)}</dd>
        </div>
      </dl>

      <button type="button" onClick={onCheckout} className="btn-primary w-full !py-4">
        Proceed to Checkout <ArrowRight className="w-4 h-4" />
      </button>

      <p className="text-[11px] text-espresso/55 leading-relaxed text-center">
        Simulated demo checkout. No real payment card is processed on this template preview.
      </p>
    </aside>
  );
}
