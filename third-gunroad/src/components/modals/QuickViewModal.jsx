import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, ArrowUpRight, Star } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatPrice } from '../../utils/format';

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView, showToast, currency } = useStore();
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedColor(0);
      setSelectedSize(quickViewProduct.sizes?.[0] || 'One Size');
      setActiveImage(0);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [quickViewProduct]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && quickViewProduct) closeQuickView();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const colorObj = product.colors?.[selectedColor] || product.colors?.[0];
  const wishlisted = isWishlisted(product.id);

  const handleAdd = () => {
    addItem(product, {
      color: colorObj?.name,
      colorHex: colorObj?.hex,
      size: selectedSize || product.sizes?.[0],
      quantity: 1,
    });
    showToast(`Added ${product.name} to shopping bag`);
    closeQuickView();
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
    >
      <button
        type="button"
        onClick={closeQuickView}
        className="absolute inset-0 bg-espresso/55 backdrop-blur-xs"
        aria-label="Close quick view"
      />

      <div className="relative w-full max-w-4xl max-h-[90vh] bg-cream border border-espresso/20 overflow-y-auto grid grid-cols-1 md:grid-cols-12 shadow-2xl">
        <button
          type="button"
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-10 w-9 h-9 bg-cream/90 border border-espresso/15 flex items-center justify-center text-espresso hover:bg-espresso hover:text-cream transition-colors"
          aria-label="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image Side */}
        <div className="md:col-span-6 bg-cream-dark relative">
          <div className="aspect-[3/4] w-full overflow-hidden">
            <img
              src={product.images?.[activeImage] || product.images?.[0]}
              alt={product.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
          {product.images?.length > 1 && (
            <div className="absolute bottom-3 left-3 flex gap-2">
              {product.images.slice(0, 3).map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`w-12 h-16 overflow-hidden border-2 transition-all ${
                    activeImage === idx ? 'border-tomato' : 'border-cream/70 opacity-80 hover:opacity-100'
                  }`}
                  aria-label={`View image ${idx + 1}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details Side */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 pr-10">
              <span className="editorial-label text-espresso/55">{product.category}</span>
              <span className="inline-flex items-center gap-1 text-xs text-espresso/75">
                <Star className="w-3.5 h-3.5 fill-tomato text-tomato" />
                {product.rating} ({product.reviewCount})
              </span>
            </div>

            <div>
              <h2 className="font-display text-2xl sm:text-3xl leading-tight text-espresso">
                {product.name}
              </h2>
              <p className="mt-2 text-lg font-medium tabular-nums text-espresso">
                {formatPrice(product.price, currency)}
              </p>
            </div>

            <p className="text-sm text-espresso/75 leading-relaxed">{product.description}</p>

            {/* Color Selector */}
            {product.colors?.length > 0 && (
              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="editorial-label text-espresso/60">Colour</span>
                  <span className="font-medium">{colorObj?.name}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((col, idx) => (
                    <button
                      key={col.name}
                      type="button"
                      onClick={() => setSelectedColor(idx)}
                      aria-label={`Colour ${col.name}`}
                      className={`w-7 h-7 rounded-full border transition-all ${
                        idx === selectedColor
                          ? 'border-espresso ring-2 ring-offset-2 ring-offset-cream ring-espresso'
                          : 'border-espresso/25 hover:border-espresso'
                      }`}
                      style={{ backgroundColor: col.hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.sizes?.length > 0 && (
              <div className="space-y-2 pt-1">
                <span className="editorial-label text-espresso/60 block">Size</span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] h-10 px-3 text-xs font-medium tracking-wider border transition-colors ${
                        selectedSize === size
                          ? 'bg-espresso text-cream border-espresso'
                          : 'border-espresso/20 text-espresso hover:border-espresso'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3 pt-4 border-t border-espresso/15">
            <div className="flex gap-2.5">
              <button type="button" onClick={handleAdd} className="btn-primary flex-1">
                Add to Bag — {formatPrice(product.price, currency)}
              </button>
              <button
                type="button"
                onClick={() => {
                  const added = toggleWishlist(product.id);
                  showToast(
                    added ? `Saved ${product.name} to wishlist` : `Removed from wishlist`,
                    'wishlist'
                  );
                }}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className="w-12 border border-espresso/25 hover:border-espresso flex items-center justify-center transition-colors"
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-tomato text-tomato' : ''}`} />
              </button>
            </div>
            <Link
              to={`/product/${product.slug}`}
              onClick={closeQuickView}
              className="link-editorial text-espresso/80 hover:text-tomato justify-center w-full pt-1"
            >
              View Full Product Details <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
