import { Link } from 'react-router-dom';
import { Plus, ArrowLeftRight, Check, ArrowUpRight, Star } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useCompare } from '../context/CompareContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function ProductCard({ product, variant = 'default', className = '' }) {
  const { addItem } = useCart();
  const { isInCompare, toggleCompare } = useCompare();
  const { formatPrice } = useCurrency();
  const toast = useToast();

  if (!product) return null;

  const compared = isInCompare(product.id);
  const outOfStock = Number(product.stock) <= 0;
  const lowStock = product.stock > 0 && product.stock <= 10;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (outOfStock) return;
    addItem(product, {
      finish: product.finishes?.[0],
      quantity: 1,
      openDrawer: true,
    });
    toast.success(`${product.name} added to bag`, { code: product.sku });
  };

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const res = toggleCompare(product);
    if (!res.ok && res.reason === 'limit') {
      toast.warning(`Compare dock holds up to ${res.max} units. Remove one first.`, {
        code: 'LIMIT 3',
      });
      return;
    }
    if (res.action === 'added') {
      toast.info(`${product.sku} pinned to compare dock`, { code: 'COMPARE' });
    } else {
      toast.info(`${product.sku} removed from compare dock`, { code: 'COMPARE' });
    }
  };

  const aspectClass =
    variant === 'wide'
      ? 'aspect-[16/10]'
      : variant === 'tall'
        ? 'aspect-[4/5]'
        : 'aspect-[4/3]';

  return (
    <article
      className={`group relative bg-graphite hairline-border hover:border-white/25 transition-colors duration-300 flex flex-col overflow-hidden ${className}`}
    >
      {/* Image Canvas */}
      <Link
        to={`/product/${product.slug}`}
        data-cursor="VIEW ↗"
        className={`relative ${aspectClass} overflow-hidden bg-obsidian block`}
      >
        <img
          src={product.images?.[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover grayscale contrast-[1.08] brightness-[0.86] group-hover:grayscale-0 group-hover:scale-[1.045] group-hover:brightness-100 transition-all duration-700 ease-out"
        />

        {/* Subtle gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-obsidian/35 pointer-events-none" />

        {/* Top HUD badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] tracking-telemetry uppercase px-2 py-1 bg-obsidian/80 backdrop-blur-md hairline-border text-titanium">
            {product.sku}
          </span>
          <div className="flex items-center gap-1.5">
            {product.badge && (
              <span
                className={`font-mono text-[10px] tracking-telemetry uppercase px-2 py-1 ${
                  product.badge === 'FLAGSHIP'
                    ? 'bg-signal text-obsidian font-semibold'
                    : 'bg-obsidian/80 backdrop-blur-md hairline-border text-titanium'
                }`}
              >
                {product.badge}
              </span>
            )}
            {lowStock && (
              <span className="font-mono text-[10px] tracking-telemetry uppercase px-2 py-1 bg-obsidian/85 hairline-border text-signal">
                {product.stock} LEFT
              </span>
            )}
          </div>
        </div>

        {/* Bottom quick action strip */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 translate-y-2 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300">
          <button
            type="button"
            onClick={handleCompare}
            data-cursor="INSPECT"
            className={`font-mono text-[10px] tracking-telemetry uppercase px-2.5 py-2 backdrop-blur-md flex items-center gap-1.5 transition-colors ${
              compared
                ? 'bg-titanium text-obsidian font-medium'
                : 'bg-obsidian/85 text-titanium hairline-border hover:border-signal'
            }`}
          >
            {compared ? <Check className="w-3 h-3" /> : <ArrowLeftRight className="w-3 h-3" />}
            {compared ? 'Comparing' : 'Compare'}
          </button>

          <button
            type="button"
            disabled={outOfStock}
            onClick={handleQuickAdd}
            data-cursor="ADD +"
            className="font-mono text-[10px] tracking-telemetry uppercase px-3 py-2 bg-signal hover:bg-signal-hover text-obsidian font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-40"
          >
            <Plus className="w-3 h-3" strokeWidth={2.5} />
            {outOfStock ? 'Sold Out' : 'Quick Add'}
          </button>
        </div>
      </Link>

      {/* Metadata Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono tracking-telemetry uppercase text-steel mb-2">
            <span>{product.category}</span>
            <span className="flex items-center gap-1 text-titanium/80">
              <Star className="w-3 h-3 fill-signal text-signal" />
              <span className="tabular-nums-mono">{Number(product.rating || 0).toFixed(1)}</span>
            </span>
          </div>

          <Link
            to={`/product/${product.slug}`}
            data-cursor="VIEW ↗"
            className="flex items-start justify-between gap-3 group/title"
          >
            <h3 className="font-display text-lg font-medium text-titanium group-hover/title:text-signal transition-colors leading-snug">
              {product.name}
            </h3>
            <ArrowUpRight className="w-4 h-4 text-steel group-hover/title:text-signal shrink-0 mt-1 transition-colors" />
          </Link>

          <p className="text-xs text-steel mt-2 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>
        </div>

        {/* Telemetry & Pricing Row */}
        <div className="pt-4 hairline-t flex items-end justify-between gap-3">
          <div className="flex items-center gap-3 overflow-hidden">
            {(product.telemetryHighlights || []).slice(0, 2).map((item, idx) => (
              <div key={idx} className="shrink-0">
                <div className="tabular-nums-mono text-xs text-titanium">{item.value}</div>
                <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          <div className="text-right shrink-0">
            {product.compareAtPriceUSD && (
              <div className="tabular-nums-mono text-[11px] text-steel line-through">
                {formatPrice(product.compareAtPriceUSD)}
              </div>
            )}
            <div className="tabular-nums-mono text-base font-semibold text-titanium">
              {formatPrice(product.priceUSD)}
            </div>
          </div>
        </div>

        {/* Finish Swatches Strip */}
        {product.finishes?.length > 1 && (
          <div className="flex items-center gap-1.5 pt-1">
            {product.finishes.map((f) => (
              <span
                key={f.skuSuffix}
                title={f.name}
                style={{ backgroundColor: f.hex }}
                className="w-2.5 h-2.5 rounded-full ring-1 ring-white/25"
              />
            ))}
            <span className="font-mono text-[9px] tracking-telemetry uppercase text-steel ml-1">
              {product.finishes.length} Finishes
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
