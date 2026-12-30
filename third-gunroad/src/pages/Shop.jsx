import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, LayoutGrid, List, X } from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES, PRICE_RANGES } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Shop() {
  useDocumentTitle('The Velora Edit — Shop');
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'All';
  const initialNewOnly = searchParams.get('filter') === 'new';

  const [category, setCategory] = useState(
    PRODUCT_CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [priceRangeId, setPriceRangeId] = useState('all');
  const [onlyNew, setOnlyNew] = useState(initialNewOnly);
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [gridView, setGridView] = useState('grid'); // 'grid' | 'list'
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setCategory('All');
    setPriceRangeId('all');
    setOnlyNew(false);
    setSortBy('featured');
    setSearchQuery('');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === priceRangeId) || PRICE_RANGES[0];
    const q = searchQuery.trim().toLowerCase();

    let list = PRODUCTS.filter((p) => {
      if (category === 'Clothing' && p.department !== 'Clothing') return false;
      if (category !== 'All' && category !== 'Clothing' && p.category !== category) return false;
      if (onlyNew && !p.isNew) return false;
      if (p.price < range.min || p.price > range.max) return false;
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.category} ${p.colors.map((c) => c.name).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'newest') {
      list = [...list].sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    } else if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [category, priceRangeId, onlyNew, sortBy, searchQuery]);

  const activeFiltersCount =
    (category !== 'All' ? 1 : 0) +
    (priceRangeId !== 'all' ? 1 : 0) +
    (onlyNew ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const FilterControls = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div className="space-y-3">
        <h3 className="font-sans editorial-label text-espresso/55">Categories</h3>
        <div className="flex flex-col">
          {PRODUCT_CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? PRODUCTS.length
                : cat === 'Clothing'
                ? PRODUCTS.filter((p) => p.department === 'Clothing').length
                : PRODUCTS.filter((p) => p.category === cat).length;
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`flex items-center justify-between py-2.5 text-sm border-b border-espresso/10 transition-colors text-left ${
                  active ? 'text-tomato font-semibold' : 'text-espresso/80 hover:text-espresso'
                }`}
              >
                <span className="flex items-center gap-2">
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-tomato" />}
                  {cat}
                </span>
                <span className="text-[11px] tabular-nums text-espresso/45">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Tiers */}
      <div className="space-y-3">
        <h3 className="font-sans editorial-label text-espresso/55">Price Range</h3>
        <div className="flex flex-col gap-2">
          {PRICE_RANGES.map((range) => {
            const active = priceRangeId === range.id;
            return (
              <button
                key={range.id}
                type="button"
                onClick={() => setPriceRangeId(range.id)}
                className={`flex items-center justify-between px-3 py-2 text-xs border transition-colors text-left ${
                  active
                    ? 'bg-espresso text-cream border-espresso'
                    : 'border-espresso/15 text-espresso/80 hover:border-espresso'
                }`}
              >
                <span>{range.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* New Arrivals Toggle */}
      <div className="pt-2 border-t border-espresso/12">
        <label className="flex items-center justify-between cursor-pointer py-2">
          <span className="text-sm text-espresso/85">New Season Only</span>
          <input
            type="checkbox"
            checked={onlyNew}
            onChange={(e) => setOnlyNew(e.target.checked)}
            className="w-4 h-4 accent-tomato cursor-pointer"
          />
        </label>
      </div>

      {activeFiltersCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="btn-outline w-full !py-2.5 text-xs"
        >
          Reset All Filters ({activeFiltersCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="page-enter max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
      {/* Editorial Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-espresso/15">
        <div className="lg:col-span-8 space-y-3">
          <p className="editorial-label text-tomato">Shop · Spring–Summer 2027</p>
          <h1 className="text-display-lg text-espresso">
            THE VELORA <span className="font-italic-editorial font-normal">Edit.</span>
          </h1>
          <p className="text-base sm:text-lg text-espresso/75 max-w-xl">
            Considered pieces. Uncomplicated style. Filter by category, silhouette, or price to build your wardrobe story.
          </p>
        </div>

        {/* Inline Search */}
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3 border-b border-espresso/30 focus-within:border-tomato pb-2.5 transition-colors">
            <Search className="w-4 h-4 text-espresso/50 shrink-0" />
            <label htmlFor="shop-search" className="sr-only">
              Search catalog
            </label>
            <input
              id="shop-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search shirts, linen, tomato..."
              className="flex-1 bg-transparent text-sm text-espresso placeholder:text-espresso/45 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-[11px] uppercase tracking-wider text-espresso/55 hover:text-tomato"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 xl:col-span-2 lg:sticky lg:top-28 lg:self-start pr-4">
          <FilterControls />
        </aside>

        {/* Product Results Column */}
        <div className="lg:col-span-9 xl:col-span-10 space-y-8">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-espresso/12">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 px-4 py-2 border border-espresso/25 text-xs font-semibold uppercase tracking-[0.12em] hover:border-espresso"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filters {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ''}
              </button>
              <p className="text-xs uppercase tracking-[0.14em] text-espresso/60 tabular-nums">
                Showing <span className="font-semibold text-espresso">{filteredProducts.length}</span>{' '}
                of {PRODUCTS.length} pieces
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <label htmlFor="shop-sort" className="editorial-label text-espresso/50 hidden sm:inline">
                  Sort
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent border border-espresso/20 px-3 py-2 text-xs font-medium text-espresso focus:border-espresso focus:outline-none cursor-pointer"
                >
                  <option value="featured" className="bg-cream">Featured</option>
                  <option value="newest" className="bg-cream">Newest Arrivals</option>
                  <option value="price-asc" className="bg-cream">Price: Low to High</option>
                  <option value="price-desc" className="bg-cream">Price: High to Low</option>
                </select>
              </div>

              <div className="hidden sm:flex items-center border border-espresso/20">
                <button
                  type="button"
                  onClick={() => setGridView('grid')}
                  aria-label="Grid layout"
                  className={`p-2 transition-colors ${
                    gridView === 'grid' ? 'bg-espresso text-cream' : 'text-espresso hover:bg-espresso/10'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setGridView('list')}
                  aria-label="List layout"
                  className={`p-2 transition-colors ${
                    gridView === 'list' ? 'bg-espresso text-cream' : 'text-espresso hover:bg-espresso/10'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center border border-espresso/15 bg-cream-light space-y-4">
              <p className="editorial-label text-tomato">No Matches</p>
              <h2 className="font-display text-3xl text-espresso">
                No pieces matched your current filters.
              </h2>
              <p className="text-sm text-espresso/70 max-w-md mx-auto">
                Try clearing a price bracket or exploring another category in the VELORA archive.
              </p>
              <button type="button" onClick={resetFilters} className="btn-espresso mt-2">
                Show All Products
              </button>
            </div>
          ) : gridView === 'list' ? (
            <div className="divide-y divide-espresso/15">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} layout="list" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 sm:gap-x-6 lg:gap-x-7 gap-y-10 sm:gap-y-14">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-[75] lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <button
            type="button"
            className="absolute inset-0 bg-espresso/50 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
            aria-label="Close filters"
          />
          <div className="relative h-full w-[min(88vw,360px)] bg-cream border-r border-espresso/15 p-6 overflow-y-auto flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-espresso/15 pb-4">
                <h2 className="font-display text-2xl">Filters</h2>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-2 border border-espresso/20"
                  aria-label="Close filters drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <FilterControls />
            </div>
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="btn-primary w-full"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
