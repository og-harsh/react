import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, X, ArrowUpRight, RotateCcw, Star } from 'lucide-react';
import { productsApi } from '../services/api.js';
import { useCompare, MAX_COMPARE_ITEMS } from '../context/CompareContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function ComparePage() {
  const [catalog, setCatalog] = useState([]);
  const [loading, setLoading] = useState(true);
  const [highlightDiff, setHighlightDiff] = useState(true);

  const { items, addToCompare, removeFromCompare, clearCompare } = useCompare();
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();
  const toast = useToast();

  useEffect(() => {
    productsApi
      .list({ sort: 'featured' })
      .then((res) => setCatalog(res.products || []))
      .catch(() => setCatalog([]))
      .finally(() => setLoading(false));
  }, []);

  // Build 3 fixed slots: populated product or null
  const slots = useMemo(
    () => Array.from({ length: MAX_COMPARE_ITEMS }, (_, idx) => items[idx] || null),
    [items]
  );

  // Union of all spec keys across mounted items
  const specKeys = useMemo(() => {
    const keys = new Set();
    items.forEach((p) => {
      Object.keys(p.specs || {}).forEach((k) => keys.add(k));
    });
    return Array.from(keys);
  }, [items]);

  const handleSelectSlot = (slotIdx, productId) => {
    if (!productId) return;
    const picked = catalog.find((p) => p.id === productId);
    if (!picked) return;
    if (items.some((p) => p.id === picked.id)) {
      toast.info(`${picked.sku} is already mounted.`);
      return;
    }
    const existingAtSlot = slots[slotIdx];
    if (existingAtSlot) {
      removeFromCompare(existingAtSlot.id);
    }
    addToCompare(picked);
  };

  const valuesDiffer = (vals) => {
    const nonEmpty = vals.filter((v) => v !== null && v !== undefined && v !== '—');
    if (nonEmpty.length < 2) return false;
    return new Set(nonEmpty.map((v) => String(v).trim().toLowerCase())).size > 1;
  };

  const renderRow = (label, rawValues, formatter = (v) => v) => {
    const isDiff = highlightDiff && valuesDiffer(rawValues);
    return (
      <tr
        key={label}
        className={`transition-colors ${isDiff ? 'bg-signal/[0.06]' : 'hover:bg-surface/40'}`}
      >
        <th className="py-4 px-4 text-left font-mono text-[10px] tracking-telemetry uppercase text-steel w-52 align-top sticky left-0 bg-graphite border-r border-white/[0.07]">
          <div className="flex items-center gap-2">
            {isDiff && <span className="w-1.5 h-1.5 bg-signal shrink-0" />}
            <span>{label}</span>
          </div>
        </th>
        {slots.map((prod, idx) => (
          <td
            key={idx}
            className="py-4 px-5 text-sm text-titanium align-top min-w-[240px] border-r border-white/[0.05] last:border-r-0"
          >
            {prod ? formatter(rawValues[idx], prod) : <span className="text-steel/40">—</span>}
          </td>
        ))}
      </tr>
    );
  };

  return (
    <div className="min-h-screen bg-obsidian pt-28 md:pt-36 pb-24 px-6 md:px-10">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="pb-10 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
              Telemetry Matrix // Up to 03 Units
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium text-titanium">
              Compare Hardware
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={highlightDiff}
                onChange={(e) => setHighlightDiff(e.target.checked)}
                className="sr-only"
              />
              <span
                className={`w-8 h-4 border relative transition-colors ${
                  highlightDiff ? 'border-signal bg-signal/20' : 'border-white/20 bg-graphite'
                }`}
              >
                <span
                  className={`absolute top-0.5 w-2.5 h-2.5 transition-all ${
                    highlightDiff ? 'left-4 bg-signal' : 'left-0.5 bg-steel'
                  }`}
                />
              </span>
              <span className="font-mono text-[10px] tracking-telemetry uppercase text-titanium">
                Highlight Differences
              </span>
            </label>

            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCompare}
                className="px-4 py-2 hairline-border font-mono text-[10px] tracking-telemetry uppercase text-steel hover:text-signal flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3 h-3" /> Clear Matrix
              </button>
            )}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mt-10 overflow-x-auto hairline-border bg-graphite">
          <table className="w-full min-w-[940px] border-collapse">
            <thead>
              <tr className="hairline-b bg-obsidian/70">
                <th className="p-5 text-left align-bottom w-52 sticky left-0 bg-obsidian border-r border-white/[0.07]">
                  <div className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                    Instrument Slots
                  </div>
                  <div className="tabular-nums-mono text-xs text-titanium mt-1">
                    {items.length} / {MAX_COMPARE_ITEMS} Active
                  </div>
                </th>

                {slots.map((prod, idx) => (
                  <th
                    key={idx}
                    className="p-5 text-left align-top min-w-[240px] border-r border-white/[0.05] last:border-r-0 font-normal"
                  >
                    <div className="space-y-4">
                      {/* Slot Dropdown Picker */}
                      <div className="flex items-center gap-2">
                        <select
                          value={prod?.id || ''}
                          onChange={(e) => handleSelectSlot(idx, e.target.value)}
                          disabled={loading}
                          aria-label={`Select product for slot ${idx + 1}`}
                          className="flex-1 h-9 px-2.5 bg-graphite hairline-border focus:border-signal outline-none font-mono text-[10px] text-titanium"
                        >
                          <option value="">
                            {loading ? 'Loading catalog…' : `+ Select Slot 0${idx + 1}`}
                          </option>
                          {catalog.map((c) => (
                            <option
                              key={c.id}
                              value={c.id}
                              disabled={items.some((i) => i.id === c.id && i.id !== prod?.id)}
                            >
                              {c.sku} — {c.name}
                            </option>
                          ))}
                        </select>
                        {prod && (
                          <button
                            type="button"
                            onClick={() => removeFromCompare(prod.id)}
                            aria-label={`Remove ${prod.name}`}
                            className="h-9 w-9 hairline-border flex items-center justify-center text-steel hover:text-signal transition-colors shrink-0"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {prod ? (
                        <div>
                          <Link
                            to={`/product/${prod.slug}`}
                            data-cursor="VIEW ↗"
                            className="block aspect-[16/10] bg-obsidian hairline-border overflow-hidden mb-3"
                          >
                            <img
                              src={prod.images?.[0]}
                              alt={prod.name}
                              className="w-full h-full object-cover"
                            />
                          </Link>
                          <div className="font-mono text-[9px] tracking-telemetry uppercase text-signal">
                            {prod.sku} · {prod.category}
                          </div>
                          <Link
                            to={`/product/${prod.slug}`}
                            className="font-display text-lg font-medium text-titanium hover:text-signal transition-colors mt-1 flex items-center justify-between gap-2"
                          >
                            <span className="truncate">{prod.name}</span>
                            <ArrowUpRight className="w-4 h-4 shrink-0" />
                          </Link>
                          <div className="flex items-center justify-between mt-3">
                            <span className="tabular-nums-mono text-base font-semibold text-titanium">
                              {formatPrice(prod.priceUSD)}
                            </span>
                            <button
                              type="button"
                              disabled={prod.stock <= 0}
                              onClick={() => {
                                addItem(prod, { finish: prod.finishes?.[0], quantity: 1 });
                                toast.success(`${prod.name} added to bag`, { code: prod.sku });
                              }}
                              className="px-3 py-1.5 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[9px] font-semibold tracking-telemetry uppercase flex items-center gap-1 disabled:opacity-40"
                            >
                              <Plus className="w-3 h-3" /> Add
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="aspect-[16/10] border border-dashed border-white/15 flex flex-col items-center justify-center text-center p-4">
                          <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                            Empty Bay 0{idx + 1}
                          </span>
                          <span className="text-[11px] text-steel/70 mt-1">
                            Pick any instrument from the dropdown above
                          </span>
                        </div>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.07]">
              {items.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-16 text-center px-6">
                    <p className="font-display text-xl text-titanium">
                      Mount up to 3 instruments to compare specifications
                    </p>
                    <p className="text-xs text-steel mt-2">
                      Select hardware using the slot dropdowns above or click Compare anywhere in
                      the catalog.
                    </p>
                    <Link
                      to="/shop"
                      className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-signal text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase"
                    >
                      Browse Catalog <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ) : (
                <>
                  {renderRow(
                    'Category',
                    slots.map((p) => p?.category || '—'),
                    (v) => (
                      <span className="font-mono text-[11px] tracking-telemetry uppercase">
                        {v}
                      </span>
                    )
                  )}
                  {renderRow(
                    'Price',
                    slots.map((p) => (p ? p.priceUSD : null)),
                    (v) => (
                      <span className="tabular-nums-mono font-medium">{formatPrice(v)}</span>
                    )
                  )}
                  {renderRow(
                    'Rating',
                    slots.map((p) => (p ? `${Number(p.rating || 0).toFixed(1)}` : null)),
                    (v, p) => (
                      <span className="flex items-center gap-1.5 tabular-nums-mono">
                        <Star className="w-3.5 h-3.5 fill-signal text-signal" />
                        {v}{' '}
                        <span className="text-steel text-xs">({p.reviewCount || 0})</span>
                      </span>
                    )
                  )}
                  {renderRow(
                    'Availability',
                    slots.map((p) =>
                      p ? (p.stock <= 0 ? 'Sold Out' : p.stock <= 10 ? `Low (${p.stock})` : `Ready (${p.stock})`) : null
                    ),
                    (v, p) => (
                      <span
                        className={`font-mono text-[10px] tracking-telemetry uppercase ${
                          p.stock <= 0
                            ? 'text-red-400'
                            : p.stock <= 10
                              ? 'text-signal'
                              : 'text-emerald-400'
                        }`}
                      >
                        {v}
                      </span>
                    )
                  )}
                  {renderRow(
                    'Key Telemetry',
                    slots.map((p) =>
                      p
                        ? (p.telemetryHighlights || []).map((t) => `${t.value} ${t.label}`).join(' · ')
                        : null
                    ),
                    (_v, p) => (
                      <div className="flex flex-wrap gap-1.5">
                        {(p.telemetryHighlights || []).map((t, i) => (
                          <span
                            key={i}
                            className="tabular-nums-mono text-[10px] px-2 py-0.5 bg-obsidian hairline-border"
                          >
                            {t.value} <span className="text-steel">{t.label}</span>
                          </span>
                        ))}
                      </div>
                    )
                  )}
                  {renderRow(
                    'Finishes',
                    slots.map((p) =>
                      p ? (p.finishes || []).map((f) => f.name).join(', ') : null
                    ),
                    (_v, p) => (
                      <div className="flex flex-wrap items-center gap-2">
                        {(p.finishes || []).map((f) => (
                          <span key={f.skuSuffix} className="inline-flex items-center gap-1.5 text-xs">
                            <span
                              style={{ backgroundColor: f.hex }}
                              className="w-3 h-3 rounded-full ring-1 ring-white/25"
                            />
                            {f.name}
                          </span>
                        ))}
                      </div>
                    )
                  )}

                  {specKeys.map((specKey) =>
                    renderRow(
                      specKey,
                      slots.map((p) => p?.specs?.[specKey] || '—')
                    )
                  )}
                </>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
