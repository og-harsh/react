import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowUpRight, CornerDownLeft, Layers, Compass, Cpu } from 'lucide-react';
import { productsApi } from '../services/api.js';
import { useCurrency } from '../context/CurrencyContext.jsx';

const QUICK_PAGES = [
  { label: 'All Hardware Catalog', path: '/shop', meta: 'DIRECTORY', icon: Layers },
  { label: 'Side-by-Side Spec Compare', path: '/compare', meta: 'TOOL', icon: Cpu },
  { label: 'Engineering Journal', path: '/journal', meta: 'ISSUES 01–04', icon: Compass },
  { label: 'Industrial Manifesto', path: '/about', meta: 'ZURICH LAB', icon: Compass },
];

const CATEGORIES = ['Audio', 'Computing', 'Spatial', 'Power'];

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIndex(0);
    setTimeout(() => inputRef.current?.focus(), 40);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return undefined;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await productsApi.list({
          search: query.trim() || undefined,
          sort: 'featured',
        });
        if (!controller.signal.aborted) {
          setResults((res.products || []).slice(0, query.trim() ? 8 : 5));
          setActiveIndex(0);
        }
      } catch {
        if (!controller.signal.aborted) {
          setResults([]);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, query.trim() ? 160 : 0);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [query, open]);

  const flatItems = useMemo(() => {
    const deviceItems = results.map((p) => ({
      id: `prod-${p.id}`,
      type: 'product',
      label: p.name,
      sub: `${p.sku} · ${p.category}`,
      price: formatPrice(p.priceUSD),
      image: p.images?.[0],
      path: `/product/${p.slug}`,
    }));

    const catItems = !query.trim()
      ? CATEGORIES.map((c) => ({
          id: `cat-${c}`,
          type: 'category',
          label: `${c} Systems`,
          sub: 'CATEGORY',
          path: `/shop?category=${c}`,
        }))
      : CATEGORIES.filter((c) => c.toLowerCase().includes(query.trim().toLowerCase())).map(
          (c) => ({
            id: `cat-${c}`,
            type: 'category',
            label: `${c} Systems`,
            sub: 'CATEGORY',
            path: `/shop?category=${c}`,
          })
        );

    const pageItems = QUICK_PAGES.filter(
      (pg) => !query.trim() || pg.label.toLowerCase().includes(query.trim().toLowerCase())
    ).map((pg) => ({
      id: `pg-${pg.path}`,
      type: 'page',
      label: pg.label,
      sub: pg.meta,
      path: pg.path,
      icon: pg.icon,
    }));

    return [...deviceItems, ...catItems, ...pageItems];
  }, [results, query, formatPrice]);

  const goTo = (item) => {
    if (!item) return;
    onClose();
    navigate(item.path);
  };

  const handleKeyDown = (e) => {
    if (!flatItems.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatItems.length) % flatItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      goTo(flatItems[activeIndex]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[900] bg-obsidian/80 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4"
        >
          <motion.div
            key="palette-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Spotlight command search"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-graphite hairline-border-strong shadow-hud overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 md:px-5 h-14 hairline-b bg-obsidian/60">
              <Search className="w-4 h-4 text-signal shrink-0" strokeWidth={1.75} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search hardware, SKUs (VL-01), specs, or pages…"
                className="flex-1 bg-transparent outline-none text-sm text-titanium placeholder:text-steel font-sans"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-steel hover:text-titanium p-1"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="font-mono text-[10px] tracking-telemetry uppercase px-2 py-1 hairline-border text-steel hover:text-titanium"
              >
                ESC
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[58vh] overflow-y-auto p-2" data-lenis-prevent>
              {loading && (
                <div className="px-3 py-6 font-mono text-[10px] tracking-telemetry uppercase text-steel flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-signal animate-ping" />
                  Querying hardware registry…
                </div>
              )}

              {!loading && flatItems.length === 0 && (
                <div className="px-4 py-12 text-center">
                  <p className="font-mono text-[11px] tracking-telemetry uppercase text-steel">
                    No instruments matching “{query}”
                  </p>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="mt-3 font-mono text-[10px] tracking-telemetry uppercase text-signal hover:underline"
                  >
                    Reset Query
                  </button>
                </div>
              )}

              {!loading &&
                flatItems.map((item, idx) => {
                  const selected = idx === activeIndex;
                  const showSectionHeader =
                    idx === 0 || flatItems[idx - 1].type !== item.type;
                  const sectionTitle =
                    item.type === 'product'
                      ? 'Hardware Results'
                      : item.type === 'category'
                        ? 'Categories'
                        : 'Navigation';
                  const Icon = item.icon;

                  return (
                    <div key={item.id}>
                      {showSectionHeader && (
                        <div className="px-3 pt-3 pb-1.5 font-mono text-[9px] tracking-telemetry uppercase text-steel">
                          {sectionTitle}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => goTo(item)}
                        className={`w-full px-3 py-2.5 flex items-center justify-between gap-3 text-left transition-colors ${
                          selected ? 'bg-surface text-titanium' : 'text-titanium/85 hover:bg-surface/60'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {item.type === 'product' ? (
                            <img
                              src={item.image}
                              alt=""
                              className="w-10 h-10 object-cover bg-obsidian hairline-border shrink-0"
                            />
                          ) : (
                            <div className="w-10 h-10 bg-obsidian hairline-border flex items-center justify-center shrink-0 text-signal">
                              {Icon ? (
                                <Icon className="w-4 h-4" strokeWidth={1.5} />
                              ) : (
                                <Layers className="w-4 h-4" strokeWidth={1.5} />
                              )}
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="text-sm font-medium truncate flex items-center gap-2">
                              {item.label}
                            </div>
                            <div className="font-mono text-[10px] tracking-telemetry uppercase text-steel truncate">
                              {item.sub}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          {item.price && (
                            <span className="tabular-nums-mono text-xs text-titanium">
                              {item.price}
                            </span>
                          )}
                          {selected ? (
                            <CornerDownLeft className="w-3.5 h-3.5 text-signal" />
                          ) : (
                            <ArrowUpRight className="w-3.5 h-3.5 text-steel" />
                          )}
                        </div>
                      </button>
                    </div>
                  );
                })}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 hairline-t bg-obsidian/70 flex items-center justify-between font-mono text-[9px] tracking-telemetry uppercase text-steel">
              <div className="flex items-center gap-4">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span>ESC Close</span>
              </div>
              <span className="text-titanium/70">VALENCE INDEX</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
