import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../utils/format';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Wishlist() {
  useDocumentTitle('Wishlist');
  const { wishlistIds, removeFromWishlist, clearWishlist } = useWishlist();
  const { addItem } = useCart();
  const { currency, showToast } = useStore();

  const savedProducts = wishlistIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const handleMoveToBag = (product) => {
    addItem(product, {
      color: product.colors?.[0]?.name,
      colorHex: product.colors?.[0]?.hex,
      size: product.sizes?.[0] || 'One Size',
      quantity: 1,
    });
    removeFromWishlist(product.id);
    showToast(`Moved ${product.name} to shopping bag`);
  };

  if (savedProducts.length === 0) {
    return (
      <div className="page-enter max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32">
        <div className="max-w-xl mx-auto text-center space-y-6 border border-espresso/15 bg-cream-light p-10 sm:p-16">
          <div className="w-16 h-16 mx-auto rounded-full bg-blush/35 flex items-center justify-center">
            <Heart className="w-7 h-7 text-espresso/65" strokeWidth={1.5} />
          </div>
          <p className="editorial-label text-tomato">Saved Archive</p>
          <h1 className="font-display text-3xl sm:text-4xl text-espresso">
            Your wishlist is waiting for its first <span className="font-italic-editorial font-normal">favourite.</span>
          </h1>
          <p className="text-sm text-espresso/70 leading-relaxed">
            Tap the heart icon on any piece across the store to collect silhouettes you want to revisit. Saved automatically in your browser.
          </p>
          <Link to="/shop" className="btn-primary inline-flex">
            Discover Pieces
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-enter max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-espresso/15">
        <div className="space-y-2">
          <p className="editorial-label text-tomato">Saved Locally</p>
          <h1 className="text-display-md text-espresso">
            Your <span className="font-italic-editorial font-normal">Wishlist.</span>
            <span className="ml-3 font-sans text-base font-normal text-espresso/50 align-middle tabular-nums">
              ({savedProducts.length})
            </span>
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            clearWishlist();
            showToast('Cleared wishlist', 'wishlist');
          }}
          className="text-xs text-espresso/55 hover:text-tomato underline underline-offset-4 self-start sm:self-auto"
        >
          Clear All Saved
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 pt-10">
        {savedProducts.map((product) => (
          <article key={product.id} className="group flex flex-col justify-between">
            <div>
              <div className="relative img-frame aspect-[3/4]">
                <Link to={`/product/${product.slug}`} className="block w-full h-full">
                  <img
                    src={product.images?.[0]}
                    alt={product.name}
                    className="w-full h-full object-cover object-top img-zoom"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    removeFromWishlist(product.id);
                    showToast(`Removed ${product.name}`, 'wishlist');
                  }}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="absolute top-3 right-3 w-8 h-8 bg-cream/90 hover:bg-espresso hover:text-cream flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="pt-4 space-y-1">
                <p className="editorial-label text-espresso/45 text-[10px]">{product.category}</p>
                <div className="flex items-start justify-between gap-2">
                  <Link
                    to={`/product/${product.slug}`}
                    className="font-display text-lg text-espresso hover:text-tomato transition-colors leading-snug"
                  >
                    {product.name}
                  </Link>
                  <span className="text-sm font-medium tabular-nums shrink-0">
                    {formatPrice(product.price, currency)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleMoveToBag(product)}
              className="btn-espresso w-full mt-4 !py-3 gap-2"
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Move to Bag
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
