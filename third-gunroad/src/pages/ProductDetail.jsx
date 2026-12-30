import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Heart,
  Star,
  Ruler,
  Minus,
  Plus,
  Truck,
  RotateCcw,
  ChevronDown,
  Maximize2,
  X,
} from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import ProductCard from '../components/product/ProductCard';
import SizeGuideModal from '../components/modals/SizeGuideModal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  useDocumentTitle(product ? product.name : 'Product');

  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast, currency } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState('materials');

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSelectedColorIdx(0);
      setSelectedSize(product.sizes?.[0] || 'One Size');
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-28 text-center space-y-5">
        <p className="editorial-label text-tomato">Piece Not Found</p>
        <h1 className="font-display text-4xl">We couldn&apos;t locate that garment.</h1>
        <Link to="/shop" className="btn-espresso inline-flex">
          Return to Shop
        </Link>
      </div>
    );
  }

  const activeColor = product.colors?.[selectedColorIdx] || product.colors?.[0];
  const wishlisted = isWishlisted(product.id);
  const related = getRelatedProducts(product, 4);

  const handleAddToBag = () => {
    addItem(product, {
      color: activeColor?.name,
      colorHex: activeColor?.hex,
      size: selectedSize || product.sizes?.[0],
      quantity,
    });
    showToast(
      `Added ${quantity} × ${product.name} (${selectedSize}, ${activeColor?.name}) to bag`
    );
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product.id);
    showToast(
      added ? `Saved ${product.name} to wishlist` : `Removed from wishlist`,
      'wishlist'
    );
  };

  const accordionItems = [
    {
      id: 'materials',
      title: 'Materials & Construction',
      content: (
        <ul className="space-y-1.5 list-disc list-inside text-sm text-espresso/75">
          {product.materials.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'care',
      title: 'Garment Care',
      content: <p className="text-sm text-espresso/75 leading-relaxed">{product.care}</p>,
    },
    {
      id: 'fit',
      title: 'Size & Fit Notes',
      content: (
        <div className="text-sm text-espresso/75 space-y-1.5 leading-relaxed">
          <p>{product.fitNotes}</p>
          <p className="text-espresso/55 italic">{product.modelInfo}</p>
        </div>
      ),
    },
  ];

  return (
    <div className="page-enter max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-espresso/55 tracking-wide">
        <Link to="/" className="hover:text-espresso transition-colors">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-espresso transition-colors">Shop</Link>
        <span>/</span>
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-espresso transition-colors"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-espresso truncate">{product.name}</span>
      </nav>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* LEFT — Image Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {/* Thumbnails */}
          {product.images?.length > 1 && (
            <div className="flex sm:flex-col gap-3 overflow-x-auto no-scrollbar sm:w-24 shrink-0">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  className={`relative shrink-0 w-20 sm:w-full aspect-[3/4] overflow-hidden border-2 transition-all ${
                    activeImage === idx
                      ? 'border-espresso opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}

          {/* Main Image */}
          <div className="relative flex-1 img-frame aspect-[3/4] bg-cream-dark group">
            <img
              src={product.images?.[activeImage] || product.images?.[0]}
              alt={`${product.name} — view ${activeImage + 1}`}
              className="w-full h-full object-cover object-top cursor-zoom-in"
              onClick={() => setLightboxOpen(true)}
            />
            {product.badge && (
              <span
                className={`absolute top-4 left-4 px-3 py-1 editorial-label text-[10px] ${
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
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open enlarged image viewer"
              className="absolute bottom-4 right-4 bg-cream/90 hover:bg-white text-espresso px-3 py-2 text-[11px] font-medium uppercase tracking-wider flex items-center gap-1.5 transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" /> Zoom
            </button>
          </div>
        </div>

        {/* RIGHT — Product Information & Controls */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="space-y-3 border-b border-espresso/15 pb-6">
            <div className="flex items-center justify-between gap-4">
              <span className="editorial-label text-espresso/55">{product.category}</span>
              <span className="inline-flex items-center gap-1.5 text-xs text-espresso/80">
                <Star className="w-3.5 h-3.5 fill-tomato text-tomato" />
                <span className="font-semibold">{product.rating.toFixed(1)}</span>
                <span className="text-espresso/50">({product.reviewCount} reviews)</span>
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] leading-[1.06] text-espresso">
              {product.name}
            </h1>
            <p className="font-italic-editorial text-xl text-espresso/70">{product.subtitle}</p>
            <p className="text-2xl font-medium tabular-nums pt-1 text-espresso">
              {formatPrice(product.price, currency)}
            </p>
          </div>

          <p className="text-sm text-espresso/80 leading-relaxed">{product.description}</p>

          {/* Colour Picker */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="editorial-label text-espresso/60">Colour</span>
              <span className="font-medium text-espresso">{activeColor?.name}</span>
            </div>
            <div className="flex items-center gap-3">
              {product.colors.map((col, idx) => (
                <button
                  key={col.name}
                  type="button"
                  onClick={() => setSelectedColorIdx(idx)}
                  aria-label={`Select colour ${col.name}`}
                  className={`w-8 h-8 rounded-full border transition-all ${
                    idx === selectedColorIdx
                      ? 'border-espresso ring-2 ring-offset-2 ring-offset-cream ring-espresso'
                      : 'border-espresso/25 hover:border-espresso'
                  }`}
                  style={{ backgroundColor: col.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size Picker */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="editorial-label text-espresso/60">
                Size — <strong className="text-espresso">{selectedSize}</strong>
              </span>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-espresso/75 hover:text-tomato underline underline-offset-4 transition-colors"
              >
                <Ruler className="w-3.5 h-3.5" /> Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[52px] h-11 px-4 text-xs font-semibold tracking-wider border transition-colors ${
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

          {/* Quantity + Add to Bag + Wishlist */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              <div className="inline-flex items-center border border-espresso/25 bg-cream-light">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-12 flex items-center justify-center hover:bg-espresso/10 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="w-11 h-12 flex items-center justify-center hover:bg-espresso/10 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                className="btn-primary flex-1 !py-3.5"
              >
                Add to Bag — {formatPrice(product.price * quantity, currency)}
              </button>

              <button
                type="button"
                onClick={handleWishlist}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className="w-12 h-12 border border-espresso/25 hover:border-espresso flex items-center justify-center transition-colors shrink-0"
              >
                <Heart
                  className={`w-4.5 h-4.5 ${wishlisted ? 'fill-tomato text-tomato' : 'text-espresso'}`}
                  strokeWidth={1.6}
                />
              </button>
            </div>
          </div>

          {/* Delivery Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-espresso/15 text-xs text-espresso/75">
            <div className="flex items-start gap-2.5">
              <Truck className="w-4 h-4 text-espresso/60 shrink-0 mt-0.5" />
              <span>Complimentary shipping over $140 / ₹11,800 (demo threshold).</span>
            </div>
            <div className="flex items-start gap-2.5">
              <RotateCcw className="w-4 h-4 text-espresso/60 shrink-0 mt-0.5" />
              <span>Easy 30-day exchanges &amp; returns policy for standard orders.</span>
            </div>
          </div>

          {/* Accordions */}
          <div className="border-t border-espresso/15 divide-y divide-espresso/15">
            {accordionItems.map((item) => {
              const isOpen = openAccordion === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-4 flex items-center justify-between text-left"
                  >
                    <span className="editorial-label text-espresso">{item.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-tomato' : 'text-espresso/60'
                      }`}
                    />
                  </button>
                  {isOpen && <div className="pb-5">{item.content}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="pt-20 sm:pt-28 mt-16 border-t border-espresso/15">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="editorial-label text-espresso/55">Complete The Look</p>
            <h2 className="text-display-sm text-espresso">
              Pair it <span className="font-italic-editorial font-normal">with.</span>
            </h2>
          </div>
          <Link to="/shop" className="link-editorial text-espresso hover:text-tomato">
            Shop All
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 lg:gap-x-7 gap-y-10">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Size Guide Modal */}
      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />

      {/* Expanded Lightbox Viewer */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[90] bg-espresso/95 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded product image"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 w-11 h-11 bg-cream text-espresso flex items-center justify-center hover:bg-tomato hover:text-white transition-colors"
            aria-label="Close expanded view"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={product.images?.[activeImage] || product.images?.[0]}
            alt={product.name}
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
