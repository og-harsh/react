import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShieldCheck, ArrowUpRight, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { WARRANTY_RATE, roundMoney } from '../utils/format.js';

const PRIORITY_THRESHOLD_USD = 300;

export default function CartDrawer() {
  const {
    items,
    promo,
    isOpen,
    totals,
    closeCart,
    updateQuantity,
    toggleWarranty,
    removeItem,
    applyPromo,
  } = useCart();
  const { formatPrice } = useCurrency();
  const toast = useToast();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeCart]);

  const progressPct = Math.min(100, Math.round((totals.subtotalUSD / PRIORITY_THRESHOLD_USD) * 100));
  const remainingForPerk = Math.max(0, roundMoney(PRIORITY_THRESHOLD_USD - totals.subtotalUSD));
  const freeShipActive = promo?.code === 'FREESHIP';

  const handleApplyFreeShip = async () => {
    try {
      await applyPromo('FREESHIP');
      toast.success('Free express shipping unlocked', { code: 'FREESHIP' });
    } catch (err) {
      toast.error(err.message || 'Unable to apply FREESHIP');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCart}
            className="fixed inset-0 z-[800] bg-obsidian/70 backdrop-blur-sm"
          />

          <motion.aside
            key="cart-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[810] w-full max-w-[460px] bg-graphite hairline-l flex flex-col shadow-hud"
          >
            {/* Header */}
            <div className="px-6 py-5 hairline-b flex items-center justify-between">
              <div>
                <div className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                  HARDWARE MANIFEST
                </div>
                <h2 className="font-display text-xl font-medium text-titanium mt-0.5 flex items-center gap-2">
                  Active Bag
                  <span className="tabular-nums-mono text-xs px-2 py-0.5 bg-surface hairline-border text-signal">
                    {String(totals.itemCount).padStart(2, '0')}
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close bag"
                className="w-9 h-9 hairline-border hover:border-signal flex items-center justify-center text-titanium transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Express Shipping / Priority Progress Bar */}
            {items.length > 0 && (
              <div className="px-6 py-3.5 hairline-b bg-obsidian/60">
                <div className="flex items-center justify-between gap-2 text-[11px] mb-2">
                  <span className="flex items-center gap-1.5 text-titanium/90">
                    <Truck className="w-3.5 h-3.5 text-signal" />
                    {freeShipActive ? (
                      'Free express air-cargo dispatch active'
                    ) : remainingForPerk > 0 ? (
                      <>
                        Add{' '}
                        <span className="tabular-nums-mono text-titanium font-medium">
                          {formatPrice(remainingForPerk)}
                        </span>{' '}
                        for priority shipping perk
                      </>
                    ) : (
                      'Eligible for Free Express Shipping & LAUNCH20'
                    )}
                  </span>
                  <span className="tabular-nums-mono text-[10px] text-steel">{progressPct}%</span>
                </div>
                <div className="h-[2px] w-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${freeShipActive ? 100 : progressPct}%` }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-signal"
                  />
                </div>
                {remainingForPerk === 0 && !freeShipActive && (
                  <button
                    type="button"
                    onClick={handleApplyFreeShip}
                    className="mt-2 font-mono text-[9px] tracking-telemetry uppercase text-signal hover:underline"
                  >
                    + Apply Code FREESHIP ({formatPrice(25)} waived)
                  </button>
                )}
              </div>
            )}

            {/* Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4" data-lenis-prevent>
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 hairline-border flex items-center justify-center mb-5 text-steel font-mono text-xs">
                    00
                  </div>
                  <p className="font-display text-xl text-titanium">Manifest is empty</p>
                  <p className="text-xs text-steel mt-2 max-w-[240px] leading-relaxed">
                    Add serialized hardware instruments from the catalog to configure dispatch.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeCart}
                    className="mt-6 px-5 py-3 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[11px] font-semibold tracking-telemetry uppercase transition-colors flex items-center gap-2"
                  >
                    Explore Hardware <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                items.map((item) => {
                  const unitWarranty = roundMoney(item.unitPriceUSD * WARRANTY_RATE);
                  return (
                    <div
                      key={item.key}
                      className="p-4 bg-obsidian/70 hairline-border flex flex-col gap-3"
                    >
                      <div className="flex gap-3.5">
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="w-20 h-20 bg-surface hairline-border shrink-0 overflow-hidden"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="font-mono text-[9px] tracking-telemetry uppercase text-steel">
                                {item.sku}
                              </span>
                              <Link
                                to={`/product/${item.slug}`}
                                onClick={closeCart}
                                className="block font-display text-sm font-medium text-titanium hover:text-signal transition-colors truncate"
                              >
                                {item.name}
                              </Link>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="text-steel hover:text-red-400 transition-colors p-1 shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Finish Badge */}
                          <div className="flex items-center gap-1.5 mt-1.5">
                            <span
                              style={{ backgroundColor: item.finish?.hex }}
                              className="w-2.5 h-2.5 rounded-full ring-1 ring-white/25"
                            />
                            <span className="font-mono text-[10px] text-steel">
                              {item.finish?.name}
                            </span>
                          </div>

                          {/* Qty Stepper + Price */}
                          <div className="flex items-center justify-between gap-2 mt-3">
                            <div className="inline-flex items-center hairline-border bg-graphite">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, item.quantity - 1)}
                                aria-label="Decrease quantity"
                                className="w-7 h-7 flex items-center justify-center text-steel hover:text-titanium transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-8 text-center tabular-nums-mono text-xs text-titanium">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, item.quantity + 1)}
                                aria-label="Increase quantity"
                                disabled={item.quantity >= (item.stock || 20)}
                                className="w-7 h-7 flex items-center justify-center text-steel hover:text-titanium transition-colors disabled:opacity-30"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <span className="tabular-nums-mono text-sm font-medium text-titanium">
                              {formatPrice(item.unitPriceUSD * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* 2-Year Valence Care+ Warranty Toggle */}
                      <button
                        type="button"
                        onClick={() => toggleWarranty(item.key)}
                        className={`w-full px-3 py-2 hairline-border text-left flex items-center justify-between gap-2 transition-colors ${
                          item.includeWarranty
                            ? 'bg-signal/10 border-signal/50 text-titanium'
                            : 'bg-surface/40 text-steel hover:text-titanium hover:border-white/20'
                        }`}
                      >
                        <span className="flex items-center gap-2 text-[11px]">
                          <ShieldCheck
                            className={`w-3.5 h-3.5 ${
                              item.includeWarranty ? 'text-signal' : 'text-steel'
                            }`}
                          />
                          <span>2-Year Valence Care+</span>
                        </span>
                        <span className="tabular-nums-mono text-[10px]">
                          {item.includeWarranty ? 'ADDED · ' : '+'}
                          {formatPrice(unitWarranty * item.quantity, { showDecimals: true })}
                        </span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Totals & CTAs */}
            {items.length > 0 && (
              <div className="p-6 hairline-t bg-obsidian/85 space-y-4">
                <div className="space-y-1.5 text-xs">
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
                      <span>Promo ({promo?.code})</span>
                      <span className="tabular-nums-mono">
                        -{formatPrice(totals.discountUSD, { showDecimals: true })}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-steel">
                    <span>Express Dispatch</span>
                    <span className="tabular-nums-mono text-titanium">
                      {totals.shippingUSD === 0
                        ? 'FREE'
                        : formatPrice(totals.shippingUSD, { showDecimals: true })}
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2.5 hairline-t">
                    <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                      Estimated Total
                    </span>
                    <span className="tabular-nums-mono text-lg font-semibold text-titanium">
                      {formatPrice(totals.totalUSD, { showDecimals: true })}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/cart"
                    onClick={closeCart}
                    className="py-3.5 hairline-border hover:border-white/40 text-center font-mono text-[10px] tracking-telemetry uppercase text-titanium transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={closeCart}
                    className="py-3.5 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase flex items-center justify-center gap-1.5 transition-colors"
                  >
                    Checkout <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
