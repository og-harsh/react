import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  LayoutGrid,
  List,
  RotateCcw,
  Plus,
  ArrowLeftRight,
  Check,
  Star,
  ArrowUpRight,
} from 'lucide-react';
import { productsApi } from '../services/api.js';
import { useCart } from '../context/CartContext.jsx';
import { useCompare } from '../context/CompareContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import ProductCard from '../components/ProductCard.jsx';

const CATEGORIES = ['All', 'Audio', 'Computing', 'Spatial', 'Power'];
const PRICE_BANDS = [
  { label: 'Any Price', min: '', max: '' },
  { label: 'Under $300', min: '', max: '300' },
  { label: '$300 – $1,000', min: '300', max: '1000' },
  { label: '$1,000+', min: '1000', max: '' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'All';
  const sort = searchParams.get('sort') || 'featured';
  const urlSearch = searchParams.get('search') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const inStock = searchParams.get('inStock') === 'true';
  const view = searchParams.get('view') === 'spec' ? 'spec' : 'grid';

  const [searchInput, setSearchInput] = useState(urlSearch);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { addItem } = useCart();
  const { isInCompare, toggleCompare } = useCompare();
  const { formatPrice } = useCurrency();
  const toast = useToast();

  // Keep input synchronized on browser back/forward navigation
  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  const updateParam = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k, v]) => {
      if (v === '' || v === null || v === undefined || (k === 'category' && v === 'All') || (k === 'sort' && v === 'featured') || (k === 'view' && v === 'grid') || (k === 'inStock' && !v)) {
        next.delete(k);
      } else {
        next.set(k, String(v));
      }
    });
    setSearchParams(next, { replace: true });
  };

  // Debounce search text into URL
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== urlSearch) {
        updateParam({ search: searchInput.trim() });
      }
    }, 240);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');

    productsApi
      .list({
        category: category !== 'All' ? category : undefined,
        search: urlSearch || undefined,
        sort,
        minPrice: minPrice || undefined,
        maxPrice: maxPrice || undefined,
        inStock: inStock ? 'true' : undefined,
      })
      .then((res) => {
        if (!cancelled) {
          setProducts(res.products || []);
          setTotal(res.total ?? (res.products?.length || 0));
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Unable to load hardware catalog.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category, urlSearch, sort, minPrice, maxPrice, inStock]);

  const activePriceBand = useMemo(
    () =>
      PRICE_BANDS.find((b) => b.min === minPrice && b.max === maxPrice) || null,
    [minPrice, maxPrice]
  );

  const hasActiveFilters =
    category !== 'All' || Boolean(urlSearch) || Boolean(minPrice) || Boolean(maxPrice) || inStock || sort !== 'featured';

  const resetFilters = () => {
    setSearchInput('');
    setSearchParams(view === 'spec' ? { view: 'spec' } : {}, { replace: true });
  };

  return (
    <div className="min-h-screen bg-obsidian pt-28 md:pt-36 pb-24 px-6 md:px-10">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="pb-10 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
              Series 04 // Instrument Directory
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-medium text-titanium leading-[0.95]">
              Hardware Catalog
            </h1>
          </div>
          <div className="flex items-center gap-6 font-mono text-[11px] tracking-telemetry uppercase text-steel">
            <div>
              Showing <span className="tabular-nums-mono text-titanium">{String(total).padStart(2, '0')}</span>{' '}
              Units
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-1.5 text-signal hover:underline"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            )}
          </div>
        </div>

        {/* Filter Rail */}
        <div className="py-6 hairline-b space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
              {CATEGORIES.map((cat) => {
                const active = category.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => updateParam({ category: cat })}
                    className={`px-4 py-2 font-mono text-[10px] tracking-telemetry uppercase hairline-border transition-colors shrink-0 ${
                      active
                        ? 'bg-titanium text-obsidian border-titanium font-semibold'
                        : 'bg-graphite text-steel hover:text-titanium hover:border-white/25'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search + Sort + View Toggle */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
              <div className="relative flex-1 sm:w-64 min-w-[200px]">
                <Search className="w-3.5 h-3.5 text-steel absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search SKU, name, spec…"
                  aria-label="Search hardware catalog"
                  className="w-full h-10 pl-9 pr-3 bg-graphite hairline-border focus:border-signal outline-none font-mono text-xs text-titanium placeholder:text-steel transition-colors"
                />
              </div>

              <select
                value={sort}
                onChange={(e) => updateParam({ sort: e.target.value })}
                aria-label="Sort products"
                className="h-10 px-3 bg-graphite hairline-border focus:border-signal outline-none font-mono text-[10px] tracking-telemetry uppercase text-titanium"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="rating">Highest Rated</option>
              </select>

              {/* Grid vs Technical Spec Sheet View Toggle */}
              <div className="inline-flex h-10 hairline-border bg-graphite shrink-0">
                <button
                  type="button"
                  onClick={() => updateParam({ view: 'grid' })}
                  aria-label="Grid view"
                  title="Grid View"
                  className={`px-3 flex items-center gap-1.5 font-mono text-[10px] tracking-telemetry uppercase transition-colors ${
                    view === 'grid' ? 'bg-signal text-obsidian font-semibold' : 'text-steel hover:text-titanium'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateParam({ view: 'spec' })}
                  aria-label="Technical spec sheet view"
                  title="Technical Spec Sheet View"
                  className={`px-3 flex items-center gap-1.5 font-mono text-[10px] tracking-telemetry uppercase transition-colors ${
                    view === 'spec' ? 'bg-signal text-obsidian font-semibold' : 'text-steel hover:text-titanium'
                  }`}
                >
                  <List className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Spec</span>
                </button>
              </div>
            </div>
          </div>

          {/* Secondary Filter Row: Price Bands & In Stock Only */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[9px] tracking-telemetry uppercase text-steel mr-1">
                Budget:
              </span>
              {PRICE_BANDS.map((band) => {
                const isActive = activePriceBand?.label === band.label;
                return (
                  <button
                    key={band.label}
                    type="button"
                    onClick={() => updateParam({ minPrice: band.min, maxPrice: band.max })}
                    className={`px-2.5 py-1 font-mono text-[10px] tracking-telemetry uppercase border transition-colors ${
                      isActive
                        ? 'border-signal text-signal bg-signal/10'
                        : 'border-white/10 text-steel hover:text-titanium'
                    }`}
                  >
                    {band.label}
                  </button>
                );
              })}
            </div>

            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => updateParam({ inStock: e.target.checked })}
                className="sr-only"
              />
              <span
                className={`w-8 h-4 border relative transition-colors ${
                  inStock ? 'border-signal bg-signal/20' : 'border-white/20 bg-graphite'
                }`}
              >
                <span
                  className={`absolute top-0.5 w-2.5 h-2.5 transition-all ${
                    inStock ? 'left-4 bg-signal' : 'left-0.5 bg-steel'
                  }`}
                />
              </span>
              <span className="font-mono text-[10px] tracking-telemetry uppercase text-titanium">
                In Stock Only
              </span>
            </label>
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="mt-10 p-6 bg-graphite hairline-border border-red-500/40 text-center">
            <p className="font-mono text-xs text-red-400">{error}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 font-mono text-[10px] tracking-telemetry uppercase text-titanium underline"
            >
              Retry Query
            </button>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading && !error && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="bg-graphite hairline-border overflow-hidden animate-pulse">
                <div className="aspect-[4/3] bg-surface" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-20 bg-surface" />
                  <div className="h-5 w-3/4 bg-surface" />
                  <div className="h-3 w-full bg-surface" />
                  <div className="h-6 w-1/3 bg-surface mt-4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && products.length === 0 && (
          <div className="mt-16 py-24 bg-graphite hairline-border text-center px-6">
            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
              00 MATCHES FOUND
            </div>
            <h2 className="font-display text-2xl md:text-3xl text-titanium">
              No hardware matched those telemetry filters
            </h2>
            <p className="text-sm text-steel mt-2">
              Try broadening your search terms, price range, or category selection.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-6 py-3 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase transition-colors inline-flex items-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset All Filters
            </button>
          </div>
        )}

        {/* GRID VIEW */}
        {!loading && !error && products.length > 0 && view === 'grid' && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* TECHNICAL SPEC SHEET VIEW */}
        {!loading && !error && products.length > 0 && view === 'spec' && (
          <div className="mt-8 overflow-x-auto hairline-border bg-graphite">
            <table className="w-full min-w-[920px] text-left border-collapse">
              <thead>
                <tr className="hairline-b bg-obsidian/70 font-mono text-[9px] tracking-telemetry uppercase text-steel">
                  <th className="py-3.5 px-4">SKU</th>
                  <th className="py-3.5 px-4">Instrument</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Telemetry Specs</th>
                  <th className="py-3.5 px-4">Rating</th>
                  <th className="py-3.5 px-4">Stock</th>
                  <th className="py-3.5 px-4 text-right">Price</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07]">
                {products.map((product) => {
                  const compared = isInCompare(product.id);
                  const low = product.stock > 0 && product.stock <= 10;
                  return (
                    <tr
                      key={product.id}
                      className="hover:bg-surface/60 transition-colors group"
                    >
                      <td className="py-4 px-4 font-mono text-[11px] text-signal whitespace-nowrap">
                        {product.sku}
                      </td>
                      <td className="py-4 px-4">
                        <Link
                          to={`/product/${product.slug}`}
                          data-cursor="VIEW ↗"
                          className="flex items-center gap-3.5"
                        >
                          <img
                            src={product.images?.[0]}
                            alt=""
                            className="w-12 h-12 object-cover bg-obsidian hairline-border shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="font-display text-sm font-medium text-titanium group-hover:text-signal transition-colors flex items-center gap-1.5">
                              {product.name}
                              <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <div className="text-xs text-steel truncate max-w-[260px]">
                              {product.tagline}
                            </div>
                          </div>
                        </Link>
                      </td>
                      <td className="py-4 px-4 font-mono text-[10px] tracking-telemetry uppercase text-steel">
                        {product.category}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-1.5">
                          {(product.telemetryHighlights || []).map((t, i) => (
                            <span
                              key={i}
                              className="tabular-nums-mono text-[10px] px-2 py-0.5 bg-obsidian hairline-border text-titanium/90"
                            >
                              {t.value} <span className="text-steel">{t.label}</span>
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="flex items-center gap-1 tabular-nums-mono text-xs text-titanium">
                          <Star className="w-3 h-3 fill-signal text-signal" />
                          {Number(product.rating || 0).toFixed(1)}
                        </span>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span
                          className={`font-mono text-[10px] tracking-telemetry uppercase ${
                            product.stock === 0
                              ? 'text-red-400'
                              : low
                                ? 'text-signal'
                                : 'text-emerald-400'
                          }`}
                        >
                          {product.stock === 0
                            ? 'Out of Stock'
                            : low
                              ? `${product.stock} Low`
                              : `${product.stock} Ready`}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right tabular-nums-mono text-sm font-medium text-titanium whitespace-nowrap">
                        {formatPrice(product.priceUSD)}
                      </td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              const res = toggleCompare(product);
                              if (!res.ok && res.reason === 'limit') {
                                toast.warning('Compare dock holds up to 3 units.');
                              } else {
                                toast.info(
                                  res.action === 'added'
                                    ? `${product.sku} added to compare`
                                    : `${product.sku} removed from compare`
                                );
                              }
                            }}
                            title="Toggle compare"
                            className={`h-8 px-2.5 hairline-border font-mono text-[9px] uppercase flex items-center gap-1 transition-colors ${
                              compared
                                ? 'bg-titanium text-obsidian border-titanium'
                                : 'text-steel hover:text-titanium'
                            }`}
                          >
                            {compared ? <Check className="w-3 h-3" /> : <ArrowLeftRight className="w-3 h-3" />}
                          </button>
                          <button
                            type="button"
                            disabled={product.stock <= 0}
                            onClick={() => {
                              addItem(product, {
                                finish: product.finishes?.[0],
                                quantity: 1,
                              });
                              toast.success(`${product.name} added to bag`, { code: product.sku });
                            }}
                            className="h-8 px-3 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[9px] font-semibold tracking-telemetry uppercase flex items-center gap-1 transition-colors disabled:opacity-40"
                          >
                            <Plus className="w-3 h-3" /> Add
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
