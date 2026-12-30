import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, Plus } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/format';

export default function ProductCard({ product, layout = 'grid' }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addItem } = useCart();
  const { openQuickView, showToast, currency } = useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const wishlisted = isWishlisted(product.id);
  const primaryImage = product.images?.[0];
  const secondaryImage = product.images?.[1] || primaryImage;
  const activeColor = product.colors?.[selectedColorIdx] || product.colors?.[0];

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product.id);
    showToast(
      added ? `Saved ${product.name} to wishlist` : `Removed ${product.name} from wishlist`,
      'wishlist'
    );
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openQuickView(product);
  };

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, {
      color: activeColor?.name,
      colorHex: activeColor?.hex,
      size: product.sizes?.[0] || 'One Size',
      quantity: 1,
    });
    showToast(`Added ${product.name} (${product.sizes?.[0] || 'OS'}) to bag`);
  };

  if (layout === 'list') {
    return (
      <article className="group grid grid-cols-1 sm:grid-cols-12 gap-6 py-7 border-b border-espresso/15 items-center">
        <Link
          to={`/product/${product.slug}`}
          className="sm:col-span-4 lg:col-span-3 img-frame aspect-[3/4] block relative"
        >
          <img
            src={primaryImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
          {secondaryImage !== primaryImage && (
            <img
              src={secondaryImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-top opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
          )}
          {product.badge && (
            <span
              className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                product.badge === 'Bestseller'
                  ? 'bg-espresso text-cream'
                  : product.badge === 'Limited'
                  ? 'bg-electric text-white'
                  : 'bg-pistachio text-espresso'
              }`}
            >
              {product.badge}
            </span>
          )}
        </Link>

        <div className="sm:col-span-8 lg:col-span-9 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <p className="editorial-label text-espresso/50">{product.category}</p>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <Link
                to={`/product/${product.slug}`}
                className="font-display text-2xl sm:text-3xl text-espresso hover:text-tomato transition-colors"
              >
                {product.name}
              </Link>
              <span className="text-base font-medium tabular-nums">
                {formatPrice(product.price, currency)}
              </span>
            </div>
            <p className="text-sm text-espresso/70 max-w-2xl leading-relaxed">{product.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2">
              {product.colors?.map((col, idx) => (
                <button
                  key={col.name}
                  type="button"
                  onClick={() => setSelectedColorIdx(idx)}
                  aria-label={`Select colour ${col.name}`}
                  title={col.name}
                  className={`w-5 h-5 rounded-full border transition-all ${
                    idx === selectedColorIdx
                      ? 'border-espresso scale-110 ring-1 ring-offset-2 ring-offset-cream ring-espresso'
                      : 'border-espresso/25 hover:border-espresso/60'
                  }`}
                  style={{ backgroundColor: col.hex }}
                />
              ))}
              <span className="ml-2 text-xs text-espresso/60">{activeColor?.name}</span>
            </div>

            <div className="flex items-center gap-3">
              <button type="button" onClick={handleQuickView} className="btn-outline !py-2.5 !px-4">
                Quick View
              </button>
              <button type="button" onClick={handleQuickAdd} className="btn-primary !py-2.5 !px-5">
                Add to Bag
              </button>
              <button
                type="button"
                onClick={handleWishlist}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className="p-2.5 border border-espresso/20 hover:border-espresso transition-colors"
              >
                <Heart
                  className={`w-4 h-4 ${wishlisted ? 'fill-tomato text-tomato' : 'text-espresso'}`}
                  strokeWidth={1.6}
                />
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col" data-stagger-item>
      <div className="relative img-frame aspect-[3/4] w-full bg-cream-dark">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={primaryImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-top img-zoom"
          />
          {secondaryImage !== primaryImage && (
            <img
              src={secondaryImage}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-top opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-editorial"
            />
          )}
        </Link>

        {/* Top Left Editorial Badge */}
        {product.badge && (
          <span
            className={`pointer-events-none absolute top-3 left-3 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.16em] ${
              product.badge === 'Bestseller'
                ? 'bg-espresso text-cream'
                : product.badge === 'Limited'
                ? 'bg-electric text-white'
                : 'bg-pistachio text-espresso'
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Top Right Wishlist Action */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center bg-cream/90 backdrop-blur-xs text-espresso hover:bg-white transition-all duration-300"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wishlisted ? 'fill-tomato text-tomato' : 'text-espresso'
            }`}
            strokeWidth={1.6}
          />
        </button>

        {/* Bottom Hover Action Bar */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0 transition-all duration-300 ease-editorial">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="flex-1 bg-espresso/95 hover:bg-tomato text-cream py-2.5 px-3 text-[10.5px] font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Quick Add
          </button>
          <button
            type="button"
            onClick={handleQuickView}
            aria-label={`Quick view ${product.name}`}
            className="bg-cream/95 hover:bg-white text-espresso py-2.5 px-3 flex items-center justify-center transition-colors"
          >
            <Eye className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="pt-3.5 space-y-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/product/${product.slug}`}
              className="font-display text-[17px] leading-snug text-espresso group-hover:text-tomato transition-colors block truncate"
            >
              {product.name}
            </Link>
            <p className="text-[11px] uppercase tracking-[0.12em] text-espresso/50 mt-0.5">
              {product.category}
            </p>
          </div>
          <span className="text-sm font-medium text-espresso tabular-nums shrink-0 pt-0.5">
            {formatPrice(product.price, currency)}
          </span>
        </div>

        {/* Colour Swatches */}
        {product.colors?.length > 0 && (
          <div className="flex items-center gap-1.5 pt-0.5">
            {product.colors.map((col, idx) => (
              <button
                key={col.name}
                type="button"
                onClick={() => setSelectedColorIdx(idx)}
                aria-label={`Preview ${col.name}`}
                title={col.name}
                className={`w-3.5 h-3.5 rounded-full border transition-transform ${
                  idx === selectedColorIdx
                    ? 'border-espresso ring-1 ring-offset-2 ring-offset-cream ring-espresso scale-105'
                    : 'border-espresso/25 hover:scale-110'
                }`}
                style={{ backgroundColor: col.hex }}
              />
            ))}
            <span className="ml-1.5 text-[11px] text-espresso/55 truncate">{activeColor?.name}</span>
          </div>
        )}
      </div>
    </article>
  );
}
