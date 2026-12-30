import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { ARTICLES } from '../../data/articles';
import { formatPrice } from '../../utils/format';

const QUICK_TERMS = ['Linen', 'Blazer', 'Silk', 'Electric Blue', 'Sandals', 'Tote'];

export default function SearchModal() {
  const { searchOpen, setSearchOpen, currency } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (searchOpen) {
      document.body.style.overflow = 'hidden';
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && searchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  const trimmed = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!trimmed) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.subtitle.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed) ||
        p.colors.some((c) => c.name.toLowerCase().includes(trimmed))
    );
  }, [trimmed]);

  const matchingArticles = useMemo(() => {
    if (!trimmed) return [];
    return ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(trimmed) ||
        a.category.toLowerCase().includes(trimmed) ||
        a.excerpt.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex flex-col bg-cream/98 backdrop-blur-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Search VELORA catalog"
    >
      <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12 flex flex-col gap-10">
        {/* Top Row */}
        <div className="flex items-center justify-between">
          <span className="editorial-label text-espresso/60">Search VELORA® Archive</span>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="inline-flex items-center gap-2 editorial-label text-espresso hover:text-tomato transition-colors"
            aria-label="Close search"
          >
            Close <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative border-b-2 border-espresso flex items-center gap-4 pb-4">
          <Search className="w-7 h-7 text-espresso/45 shrink-0" strokeWidth={1.5} />
          <label htmlFor="velora-global-search" className="sr-only">
            Search pieces, colours, or journal stories
          </label>
          <input
            ref={inputRef}
            id="velora-global-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search linen blazers, silk dresses, colours..."
            className="flex-1 bg-transparent font-display text-2xl sm:text-4xl lg:text-5xl text-espresso placeholder:text-espresso/30 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="editorial-label text-espresso/55 hover:text-tomato"
            >
              Clear
            </button>
          )}
        </div>

        {/* Quick Search Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="editorial-label text-espresso/45 mr-2">Trending:</span>
          {QUICK_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="px-3.5 py-1.5 text-xs border border-espresso/20 hover:border-tomato hover:bg-tomato hover:text-white transition-colors"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="space-y-8">
          <div className="flex items-baseline justify-between border-b border-espresso/15 pb-3">
            <h2 className="font-display text-2xl">
              {trimmed ? `Results for “${query}”` : 'Popular Pieces'}
            </h2>
            <span className="editorial-label text-espresso/50">
              {matchingProducts.length} {matchingProducts.length === 1 ? 'Piece' : 'Pieces'}
            </span>
          </div>

          {matchingProducts.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <p className="font-italic-editorial text-2xl text-espresso/70">
                No pieces matched “{query}”.
              </p>
              <Link
                to="/shop"
                onClick={() => setSearchOpen(false)}
                className="btn-espresso"
              >
                Explore All Pieces
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
              {matchingProducts.slice(0, 8).map((product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  onClick={() => setSearchOpen(false)}
                  className="group space-y-3"
                >
                  <div className="img-frame aspect-[3/4]">
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      className="w-full h-full object-cover object-top img-zoom"
                    />
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display text-base leading-snug group-hover:text-tomato transition-colors">
                      {product.name}
                    </span>
                    <span className="text-xs font-medium tabular-nums shrink-0 pt-0.5">
                      {formatPrice(product.price, currency)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {matchingArticles.length > 0 && (
            <div className="pt-6 space-y-4 border-t border-espresso/15">
              <h3 className="editorial-label text-espresso/55">Journal Stories</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {matchingArticles.map((art) => (
                  <Link
                    key={art.id}
                    to="/journal"
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between gap-4 p-4 border border-espresso/15 hover:border-espresso transition-colors"
                  >
                    <div>
                      <p className="editorial-label text-tomato text-[10px] mb-1">{art.category}</p>
                      <p className="font-display text-xl">{art.title}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
