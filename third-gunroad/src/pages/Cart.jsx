import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import CartSummaryCard from '../components/cart/CartSummaryCard';
import CheckoutDemoModal from '../components/modals/CheckoutDemoModal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Cart() {
  useDocumentTitle('Shopping Bag');
  const { items, itemCount, updateQuantity, removeItem, clearCart } = useCart();
  const { currency, showToast } = useStore();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  if (items.length === 0) {
    return (
      <div className="page-enter max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
        <div className="max-w-xl mx-auto text-center space-y-6 border border-espresso/15 bg-cream-light p-10 sm:p-16">
          <div className="w-16 h-16 mx-auto rounded-full bg-cream-dark flex items-center justify-center">
            <ShoppingBag className="w-7 h-7 text-espresso/60" strokeWidth={1.5} />
          </div>
          <p className="editorial-label text-tomato">Your Bag Is Empty</p>
          <h1 className="font-display text-3xl sm:text-4xl text-espresso">
            Nothing folded in here <span className="font-italic-editorial font-normal">yet.</span>
          </h1>
          <p className="text-sm text-espresso/70 leading-relaxed">
            Explore our latest Spring–Summer 2027 silhouettes, crisp poplin essentials, and saturated Mediterranean tailoring.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/shop" className="btn-primary">
              Explore the Shop
            </Link>
            <Link to="/collections" className="btn-outline">
              Browse Collections
            </Link>
          </div>
        </div>
        <CheckoutDemoModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
      </div>
    );
  }

  return (
    <div className="page-enter max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-espresso/15">
        <div className="space-y-2">
          <p className="editorial-label text-espresso/55">Your Selection</p>
          <h1 className="text-display-md text-espresso">
            Shopping <span className="font-italic-editorial font-normal">Bag.</span>
            <span className="ml-3 font-sans text-base font-normal text-espresso/50 align-middle tabular-nums">
              ({itemCount} {itemCount === 1 ? 'item' : 'items'})
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-6">
          <Link to="/shop" className="inline-flex items-center gap-2 editorial-label text-espresso hover:text-tomato transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> Continue Shopping
          </Link>
          <button
            type="button"
            onClick={() => {
              clearCart();
              showToast('Cleared shopping bag');
            }}
            className="text-xs text-espresso/50 hover:text-tomato underline underline-offset-4 transition-colors"
          >
            Clear Bag
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-8 items-start">
        {/* Line Items */}
        <div className="lg:col-span-8 divide-y divide-espresso/15 border-b border-espresso/15">
          {items.map((item) => (
            <article
              key={item.lineId}
              className="py-6 sm:py-8 grid grid-cols-12 gap-4 sm:gap-6 items-start"
            >
              <Link
                to={`/product/${item.slug}`}
                className="col-span-4 sm:col-span-3 img-frame aspect-[3/4] block"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-top"
                />
              </Link>

              <div className="col-span-8 sm:col-span-9 flex flex-col justify-between gap-5 min-h-full">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="space-y-1.5">
                    <p className="editorial-label text-espresso/45 text-[10px]">
                      {item.category}
                    </p>
                    <Link
                      to={`/product/${item.slug}`}
                      className="font-display text-xl sm:text-2xl text-espresso hover:text-tomato transition-colors block leading-snug"
                    >
                      {item.name}
                    </Link>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-espresso/70 pt-1">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="w-3 h-3 rounded-full border border-espresso/25"
                          style={{ backgroundColor: item.colorHex }}
                        />
                        {item.color}
                      </span>
                      <span>Size: <strong className="text-espresso">{item.size}</strong></span>
                      <span>Unit: {formatPrice(item.price, currency)}</span>
                    </div>
                  </div>

                  <p className="font-medium text-base sm:text-lg tabular-nums text-espresso shrink-0">
                    {formatPrice(item.price * item.quantity, currency)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-2">
                  <div className="inline-flex items-center border border-espresso/25 bg-cream-light">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.lineId, item.quantity - 1)}
                      aria-label={`Decrease quantity of ${item.name}`}
                      className="w-9 h-9 flex items-center justify-center hover:bg-espresso/10 transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 text-center text-xs font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.lineId, item.quantity + 1)}
                      aria-label={`Increase quantity of ${item.name}`}
                      className="w-9 h-9 flex items-center justify-center hover:bg-espresso/10 transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      removeItem(item.lineId);
                      showToast(`Removed ${item.name} from bag`);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-espresso/60 hover:text-tomato transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-4">
          <CartSummaryCard onCheckout={() => setCheckoutOpen(true)} />
        </div>
      </div>

      <CheckoutDemoModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </div>
  );
}
