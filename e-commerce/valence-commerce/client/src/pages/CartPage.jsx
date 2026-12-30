import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Minus,
  Plus,
  ShieldCheck,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { WARRANTY_RATE, roundMoney } from '../utils/format.js';

const DEMO_PROMOS = [
  { code: 'VALENCE10', hint: '10% off' },
  { code: 'LAUNCH20', hint: '20% off >$300' },
  { code: 'FREESHIP', hint: 'Free express' },
];

export default function CartPage() {
  const {
    items,
    promo,
    totals,
    updateQuantity,
    toggleWarranty,
    removeItem,
    clearCart,
    applyPromo,
    removePromo,
  } = useCart();
  const { formatPrice } = useCurrency();
  const toast = useToast();

  const [promoInput, setPromoInput] = useState('');
  const [promoBusy, setPromoBusy] = useState(false);
  const [promoError, setPromoError] = useState('');

  const handleApplyPromo = async (codeOverride) => {
    const code = (codeOverride ?? promoInput).trim().toUpperCase();
    if (!code) {
      setPromoError('Enter a promo code.');
      return;
    }
    setPromoBusy(true);
    setPromoError('');
    try {
      const applied = await applyPromo(code);
      setPromoInput('');
      toast.success(`${applied.code} applied — ${applied.label}`, { code: 'PROMO' });
    } catch (err) {
      setPromoError(err.message || 'Invalid promo code.');
      toast.error(err.message || 'Promo code rejected');
    } finally {
      setPromoBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian pt-28 md:pt-36 pb-24 px-6 md:px-10">
      <div className="max-w-[1440px] mx-auto">
        <div className="pb-10 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
              Dispatch Manifest // Cart Ledger
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium text-titanium">
              Hardware Bag
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="tabular-nums-mono text-xs text-steel uppercase">
              {String(totals.itemCount).padStart(2, '0')} Unit(s) Selected
            </span>
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="font-mono text-[10px] tracking-telemetry uppercase text-steel hover:text-red-400 transition-colors"
              >
                Clear All
              </button>
            )}
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-12 py-24 bg-graphite hairline-border text-center px-6">
            <div className="font-mono text-xs tracking-telemetry uppercase text-steel mb-3">
              00 ITEMS
            </div>
            <h2 className="font-display text-3xl text-titanium">Your bag is currently empty</h2>
            <p className="text-sm text-steel mt-2 max-w-md mx-auto">
              Browse Series 04 hardware across Audio, Computing, Spatial, and Power to configure
              your dispatch.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 px-6 py-3.5 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[11px] font-semibold tracking-telemetry uppercase transition-colors"
            >
              Explore Hardware <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Items Column */}
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => {
                const unitWarranty = roundMoney(item.unitPriceUSD * WARRANTY_RATE);
                return (
                  <article
                    key={item.key}
                    className="p-5 md:p-6 bg-graphite hairline-border flex flex-col sm:flex-row gap-5"
                  >
                    <Link
                      to={`/product/${item.slug}`}
                      className="w-full sm:w-36 aspect-[4/3] sm:aspect-square bg-obsidian hairline-border shrink-0 overflow-hidden"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal">
                              {item.sku} · {item.category}
                            </div>
                            <Link
                              to={`/product/${item.slug}`}
                              className="block font-display text-xl font-medium text-titanium hover:text-signal transition-colors mt-1"
                            >
                              {item.name}
                            </Link>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="p-2 hairline-border text-steel hover:text-red-400 hover:border-red-400/40 transition-colors shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="inline-flex items-center gap-2 mt-2.5 px-2.5 py-1 bg-obsidian hairline-border">
                          <span
                            style={{ backgroundColor: item.finish?.hex }}
                            className="w-2.5 h-2.5 rounded-full ring-1 ring-white/30"
                          />
                          <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                            {item.finish?.name}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 hairline-t">
                        <div className="inline-flex items-center hairline-border bg-obsidian">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="w-9 h-9 flex items-center justify-center text-steel hover:text-titanium"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-10 text-center tabular-nums-mono text-sm text-titanium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={item.quantity >= (item.stock || 20)}
                            onClick={() => updateQuantity(item.key, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="w-9 h-9 flex items-center justify-center text-steel hover:text-titanium disabled:opacity-30"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleWarranty(item.key)}
                          className={`px-3 py-2 hairline-border flex items-center gap-2 text-[11px] transition-colors ${
                            item.includeWarranty
                              ? 'border-signal bg-signal/10 text-titanium'
                              : 'bg-obsidian text-steel hover:text-titanium'
                          }`}
                        >
                          <ShieldCheck
                            className={`w-3.5 h-3.5 ${
                              item.includeWarranty ? 'text-signal' : 'text-steel'
                            }`}
                          />
                          <span>Care+ 2YR</span>
                          <span className="tabular-nums-mono text-[10px]">
                            +{formatPrice(unitWarranty * item.quantity, { showDecimals: true })}
                          </span>
                        </button>

                        <div className="text-right">
                          <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel">
                            Line Total
                          </div>
                          <div className="tabular-nums-mono text-lg font-medium text-titanium">
                            {formatPrice(
                              (item.unitPriceUSD + (item.includeWarranty ? unitWarranty : 0)) *
                                item.quantity,
                              { showDecimals: true }
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              <Link
                to="/shop"
                className="inline-flex items-center gap-2 font-mono text-[10px] tracking-telemetry uppercase text-steel hover:text-titanium pt-3"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Continue Browsing Hardware
              </Link>
            </div>

            {/* Order Summary Column */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-graphite hairline-border p-6 space-y-6">
              <div>
                <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal">
                  Order Summary
                </div>
                <h2 className="font-display text-2xl font-medium text-titanium mt-1">
                  Ledger Breakdown
                </h2>
              </div>

              {/* Promo Code Input */}
              <div className="space-y-2.5 pt-2 hairline-t">
                <label className="font-mono text-[10px] tracking-telemetry uppercase text-steel flex items-center gap-1.5">
                  <Tag className="w-3 h-3 text-signal" /> Promo Code
                </label>

                {promo ? (
                  <div className="p-3 bg-signal/10 border border-signal/50 flex items-center justify-between gap-2">
                    <div>
                      <div className="font-mono text-xs font-semibold text-signal">
                        {promo.code}
                      </div>
                      <div className="text-[11px] text-titanium/80">{promo.label}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        removePromo();
                        toast.info('Promo code removed');
                      }}
                      aria-label="Remove promo code"
                      className="text-steel hover:text-titanium p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleApplyPromo();
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value.toUpperCase());
                        setPromoError('');
                      }}
                      placeholder="VALENCE10"
                      className="flex-1 bg-obsidian hairline-border px-3 py-2.5 font-mono text-xs text-titanium placeholder:text-steel outline-none focus:border-signal uppercase"
                    />
                    <button
                      type="submit"
                      disabled={promoBusy}
                      className="px-4 py-2.5 bg-surface hover:bg-titanium hover:text-obsidian hairline-border font-mono text-[10px] tracking-telemetry uppercase text-titanium transition-colors disabled:opacity-40"
                    >
                      {promoBusy ? '…' : 'Apply'}
                    </button>
                  </form>
                )}

                {promoError && <p className="font-mono text-[10px] text-red-400">{promoError}</p>}

                {/* Subtle Demo Promo Hints */}
                {!promo && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {DEMO_PROMOS.map((dp) => (
                      <button
                        key={dp.code}
                        type="button"
                        onClick={() => handleApplyPromo(dp.code)}
                        className="px-2 py-1 bg-obsidian hairline-border hover:border-signal font-mono text-[9px] text-steel hover:text-titanium transition-colors"
                      >
                        <span className="text-signal">{dp.code}</span> · {dp.hint}
                      </button>
                    ))}
                  </div>
                )}

                {promo && !totals.promoValidForCurrentSubtotal && (
                  <p className="font-mono text-[10px] text-amber-400">
                    Add more hardware above $300.00 to activate {promo.code}.
                  </p>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-2.5 pt-4 hairline-t text-xs">
                <div className="flex justify-between text-steel">
                  <span>Hardware Subtotal</span>
                  <span className="tabular-nums-mono text-titanium">
                    {formatPrice(totals.itemsSubtotalUSD, { showDecimals: true })}
                  </span>
                </div>
                {totals.warrantyTotalUSD > 0 && (
                  <div className="flex justify-between text-steel">
                    <span>Valence Care+ Coverage</span>
                    <span className="tabular-nums-mono text-titanium">
                      {formatPrice(totals.warrantyTotalUSD, { showDecimals: true })}
                    </span>
                  </div>
                )}
                {totals.discountUSD > 0 && (
                  <div className="flex justify-between text-signal">
                    <span>Discount ({promo?.code})</span>
                    <span className="tabular-nums-mono">
                      -{formatPrice(totals.discountUSD, { showDecimals: true })}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-steel">
                  <span>Priority Express Estimate</span>
                  <span className="tabular-nums-mono text-titanium">
                    {totals.shippingUSD === 0
                      ? 'FREE'
                      : formatPrice(totals.shippingUSD, { showDecimals: true })}
                  </span>
                </div>
                <div className="flex justify-between items-baseline pt-3.5 hairline-t">
                  <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                    Total Due
                  </span>
                  <span className="tabular-nums-mono text-2xl font-semibold text-titanium">
                    {formatPrice(totals.totalUSD, { showDecimals: true })}
                  </span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full py-4 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[11px] font-semibold tracking-telemetry uppercase flex items-center justify-center gap-2 transition-colors"
              >
                Proceed to Checkout <ArrowUpRight className="w-4 h-4" />
              </Link>

              <p className="font-mono text-[9px] tracking-telemetry uppercase text-steel text-center">
                Standard Free shipping selectable at checkout
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
