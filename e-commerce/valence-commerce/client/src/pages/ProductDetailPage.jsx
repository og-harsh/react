import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowLeftRight,
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ScanLine,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import { productsApi, wishlistApi } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useCompare } from '../context/CompareContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { WARRANTY_RATE, formatDate, roundMoney } from '../utils/format.js';
import ProductCard from '../components/ProductCard.jsx';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [includeWarranty, setIncludeWarranty] = useState(false);
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [openAccordion, setOpenAccordion] = useState('box');

  const [wishlisted, setWishlisted] = useState(false);
  const [wishlistBusy, setWishlistBusy] = useState(false);

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewBusy, setReviewBusy] = useState(false);

  const [showStickyBar, setShowStickyBar] = useState(false);
  const heroBuyRef = useRef(null);

  const { isAuthenticated } = useAuth();
  const { addItem } = useCart();
  const { isInCompare, toggleCompare } = useCompare();
  const { formatPrice } = useCurrency();
  const toast = useToast();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setBlueprintMode(false);
    setSelectedImg(0);
    setQuantity(1);
    setIncludeWarranty(false);

    productsApi
      .getBySlug(slug)
      .then((res) => {
        if (!cancelled) {
          setProduct(res.product);
          setRelated(res.relatedProducts || []);
          setSelectedFinish(res.product.finishes?.[0] || null);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Hardware instrument not found.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    if (!isAuthenticated || !product?.id) {
      setWishlisted(false);
      return;
    }
    let cancelled = false;
    wishlistApi
      .get()
      .then((res) => {
        if (!cancelled) {
          setWishlisted((res.wishlistIds || []).includes(product.id));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, product?.id]);

  // Sticky bottom quick-buy bar observer
  useEffect(() => {
    if (!heroBuyRef.current) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0.1 }
    );
    observer.observe(heroBuyRef.current);
    return () => observer.disconnect();
  }, [product?.id]);

  const activeUnitPrice = useMemo(() => {
    if (!product) return 0;
    return roundMoney(product.priceUSD + (selectedFinish?.priceDelta || 0));
  }, [product, selectedFinish]);

  const activeSku = useMemo(() => {
    if (!product) return '';
    return `${product.sku}${selectedFinish?.skuSuffix || ''}`;
  }, [product, selectedFinish]);

  const unitWarrantyUSD = useMemo(
    () => roundMoney(activeUnitPrice * WARRANTY_RATE),
    [activeUnitPrice]
  );

  const ratingBreakdown = useMemo(() => {
    const reviews = product?.reviews || [];
    return [5, 4, 3, 2, 1].map((star) => {
      const count = reviews.filter((r) => Number(r.rating) === star).length;
      const pct = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
      return { star, count, pct };
    });
  }, [product?.reviews]);

  const handleAddToCart = () => {
    if (!product || product.stock <= 0) return;
    addItem(product, {
      finish: selectedFinish || product.finishes?.[0],
      quantity,
      includeWarranty,
      openDrawer: true,
    });
    toast.success(`${product.name} (${quantity}×) added to bag`, { code: activeSku });
  };

  const handleToggleWishlist = async () => {
    if (!product) return;
    if (!isAuthenticated) {
      toast.info('Sign in via Account to save instruments to your wishlist.', { code: 'AUTH' });
      return;
    }
    setWishlistBusy(true);
    try {
      const res = await wishlistApi.toggle(product.id);
      setWishlisted(res.action === 'added');
      toast.success(
        res.action === 'added' ? 'Saved to hardware wishlist' : 'Removed from wishlist',
        { code: product.sku }
      );
    } catch (err) {
      toast.error(err.message || 'Could not update wishlist');
    } finally {
      setWishlistBusy(false);
    }
  };

  const handleToggleCompare = () => {
    if (!product) return;
    const res = toggleCompare(product);
    if (!res.ok && res.reason === 'limit') {
      toast.warning(`Compare dock holds up to ${res.max} products.`);
      return;
    }
    toast.info(
      res.action === 'added'
        ? `${product.sku} pinned to compare dock`
        : `${product.sku} removed from compare dock`
    );
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.warning('Sign in via Account to submit a field report.', { code: 'AUTH' });
      return;
    }
    if (reviewComment.trim().length < 5) {
      toast.error('Please write at least 5 characters for your review.');
      return;
    }

    setReviewBusy(true);
    try {
      const res = await productsApi.addReview(product.id, {
        rating: reviewRating,
        title: reviewTitle.trim() || 'Field Report',
        comment: reviewComment.trim(),
      });
      setProduct(res.product);
      setReviewTitle('');
      setReviewComment('');
      setReviewRating(5);
      toast.success('Field report published', { code: `${res.rating.toFixed(1)} ★` });
    } catch (err) {
      toast.error(err.message || 'Failed to submit review');
    } finally {
      setReviewBusy(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-obsidian pt-32 px-6 md:px-10 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-pulse">
          <div className="lg:col-span-7 aspect-[4/3] bg-graphite hairline-border" />
          <div className="lg:col-span-5 space-y-5">
            <div className="h-4 w-28 bg-graphite" />
            <div className="h-12 w-4/5 bg-graphite" />
            <div className="h-6 w-32 bg-graphite" />
            <div className="h-24 w-full bg-graphite" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-obsidian pt-36 px-6 flex items-start justify-center">
        <div className="max-w-lg w-full bg-graphite hairline-border p-10 text-center">
          <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
            404 // NOT FOUND
          </div>
          <h1 className="font-display text-3xl text-titanium">Instrument Unavailable</h1>
          <p className="text-sm text-steel mt-2">{error}</p>
          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-signal text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return to Catalog
          </Link>
        </div>
      </div>
    );
  }

  const compared = isInCompare(product.id);
  const stockPct = Math.min(100, Math.round((product.stock / 60) * 100));
  const specEntries = Object.entries(product.specs || {});
  const outOfStock = product.stock <= 0;

  return (
    <div className="min-h-screen bg-obsidian pt-24 md:pt-28 pb-28">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        {/* Breadcrumb */}
        <div className="py-4 flex items-center justify-between gap-4 font-mono text-[10px] tracking-telemetry uppercase text-steel mb-6">
          <div className="flex items-center gap-2.5 flex-wrap">
            <Link to="/shop" className="hover:text-titanium flex items-center gap-1.5">
              <ArrowLeft className="w-3 h-3" /> Hardware
            </Link>
            <span className="text-white/20">/</span>
            <Link to={`/shop?category=${product.category}`} className="hover:text-titanium">
              {product.category}
            </Link>
            <span className="text-white/20">/</span>
            <span className="text-titanium">{activeSku}</span>
          </div>
          {product.badge && (
            <span
              className={`px-2 py-0.5 ${
                product.badge === 'FLAGSHIP'
                  ? 'bg-signal text-obsidian font-semibold'
                  : 'hairline-border text-titanium'
              }`}
            >
              {product.badge}
            </span>
          )}
        </div>

        {/* Main 2-Column Asymmetric Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Gallery + Interactive X-Ray Blueprint Mode */}
          <div className="lg:col-span-7 space-y-4">
            <div
              className={`relative aspect-[4/3] overflow-hidden hairline-border bg-graphite transition-colors duration-500 ${
                blueprintMode ? 'blueprint-grid border-signal/60' : ''
              }`}
            >
              <img
                src={product.images?.[selectedImg] || product.images?.[0]}
                alt={product.name}
                className={`w-full h-full object-cover transition-all duration-700 ${
                  blueprintMode
                    ? 'grayscale contrast-150 brightness-[0.36] scale-[1.03]'
                    : 'brightness-95'
                }`}
              />

              {/* X-Ray Blueprint Overlay */}
              <AnimatePresence>
                {blueprintMode && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 pointer-events-none"
                  >
                    {/* Scanline */}
                    <div className="animate-scanline absolute inset-x-0 h-[1.5px] bg-signal/80" />

                    {/* Center Reticle */}
                    <svg
                      viewBox="0 0 100 75"
                      className="absolute inset-0 w-full h-full"
                      fill="none"
                    >
                      <circle cx="50" cy="37.5" r="18" stroke="rgba(255,77,0,0.65)" strokeWidth="0.25" strokeDasharray="1.5,1" />
                      <circle cx="50" cy="37.5" r="27" stroke="rgba(244,244,240,0.22)" strokeWidth="0.2" />
                      <line x1="12" y1="37.5" x2="88" y2="37.5" stroke="rgba(255,77,0,0.3)" strokeWidth="0.18" />
                      <line x1="50" y1="8" x2="50" y2="67" stroke="rgba(255,77,0,0.3)" strokeWidth="0.18" />
                      {/* Dimension arrow */}
                      <line x1="15" y1="68" x2="85" y2="68" stroke="rgba(244,244,240,0.6)" strokeWidth="0.22" />
                      <line x1="15" y1="66" x2="15" y2="70" stroke="rgba(244,244,240,0.6)" strokeWidth="0.22" />
                      <line x1="85" y1="66" x2="85" y2="70" stroke="rgba(244,244,240,0.6)" strokeWidth="0.22" />
                    </svg>

                    {/* Corner Blueprint Callouts */}
                    <div className="absolute top-4 left-4 bg-obsidian/85 hairline-border border-signal/50 px-3 py-2 font-mono text-[9px] tracking-telemetry uppercase space-y-1">
                      <div className="text-signal">CAD // {activeSku}</div>
                      <div className="text-titanium">CLASS: {product.category}</div>
                    </div>

                    <div className="absolute top-4 right-4 bg-obsidian/85 hairline-border px-3 py-2 font-mono text-[9px] tracking-telemetry uppercase text-right space-y-1">
                      <div className="text-steel">MASS TELEMETRY</div>
                      <div className="text-titanium">{product.specs?.Weight || 'CALIBRATED'}</div>
                    </div>

                    <div className="hidden sm:block absolute bottom-12 left-4 max-w-[230px] bg-obsidian/85 hairline-border px-3 py-2 font-mono text-[9px] uppercase">
                      <div className="text-signal tracking-telemetry">Primary Chassis</div>
                      <div className="text-titanium/90 mt-1 line-clamp-2">
                        {product.specs?.Materials || 'CNC Anodized Alloy'}
                      </div>
                    </div>

                    <div className="hidden sm:block absolute bottom-12 right-4 max-w-[220px] bg-obsidian/85 hairline-border px-3 py-2 font-mono text-[9px] uppercase text-right">
                      <div className="text-signal tracking-telemetry">Architecture</div>
                      <div className="text-titanium/90 mt-1 line-clamp-2">
                        {product.specs?.Driver || product.specs?.Processor || product.specs?.Displays || product.specs?.Output || 'Precision Series 04 Core'}
                      </div>
                    </div>

                    <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-telemetry uppercase text-titanium bg-obsidian/90 px-2.5 py-0.5">
                      TOLERANCE ±0.02MM · TORX-T6 SERVICEABLE
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Blueprint Toggle Button */}
              <button
                type="button"
                onClick={() => setBlueprintMode((prev) => !prev)}
                data-cursor="INSPECT"
                className={`absolute bottom-4 right-4 z-10 px-3.5 py-2 font-mono text-[10px] tracking-telemetry uppercase flex items-center gap-2 backdrop-blur-md transition-colors ${
                  blueprintMode
                    ? 'bg-signal text-obsidian font-semibold'
                    : 'bg-obsidian/85 text-titanium hairline-border hover:border-signal'
                }`}
              >
                <ScanLine className="w-3.5 h-3.5" />
                {blueprintMode ? 'Exit X-Ray Blueprint' : 'X-Ray Blueprint Mode'}
              </button>
            </div>

            {/* Thumbnail Strip */}
            {product.images?.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => {
                      setSelectedImg(i);
                      setBlueprintMode(false);
                    }}
                    className={`aspect-[4/3] overflow-hidden bg-graphite border transition-colors ${
                      i === selectedImg && !blueprintMode
                        ? 'border-signal'
                        : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Sticky Purchase Console */}
          <div ref={heroBuyRef} className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <div className="flex items-center justify-between gap-4 font-mono text-[10px] tracking-telemetry uppercase text-steel mb-3">
                <span className="text-signal">{activeSku}</span>
                <a
                  href="#reviews"
                  className="flex items-center gap-1.5 text-titanium hover:text-signal transition-colors"
                >
                  <Star className="w-3.5 h-3.5 fill-signal text-signal" />
                  <span className="tabular-nums-mono">{Number(product.rating || 0).toFixed(1)}</span>
                  <span className="text-steel">({product.reviewCount || 0} Reviews)</span>
                </a>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-medium text-titanium leading-tight">
                {product.name}
              </h1>
              <p className="text-sm text-steel mt-3 leading-relaxed">{product.tagline}</p>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 pb-5 hairline-b">
              <span className="tabular-nums-mono text-3xl font-semibold text-titanium">
                {formatPrice(activeUnitPrice)}
              </span>
              {product.compareAtPriceUSD && (
                <span className="tabular-nums-mono text-base text-steel line-through">
                  {formatPrice(product.compareAtPriceUSD + (selectedFinish?.priceDelta || 0))}
                </span>
              )}
              {selectedFinish?.priceDelta > 0 && (
                <span className="font-mono text-[9px] tracking-telemetry uppercase text-signal">
                  +{formatPrice(selectedFinish.priceDelta)} Finish
                </span>
              )}
            </div>

            {/* Telemetry Highlights */}
            <div className="grid grid-cols-3 gap-px bg-white/10">
              {(product.telemetryHighlights || []).map((t, idx) => (
                <div key={idx} className="bg-graphite p-3.5">
                  <div className="tabular-nums-mono text-lg text-titanium">{t.value}</div>
                  <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel mt-0.5">
                    {t.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Finish Swatches */}
            {product.finishes?.length > 0 && (
              <div>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                    Finish Specification
                  </span>
                  <span className="font-mono text-[10px] text-titanium">
                    {selectedFinish?.name}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {product.finishes.map((f) => {
                    const active = selectedFinish?.skuSuffix === f.skuSuffix;
                    return (
                      <button
                        key={f.skuSuffix}
                        type="button"
                        onClick={() => setSelectedFinish(f)}
                        className={`px-3.5 py-2.5 hairline-border flex items-center gap-2.5 transition-colors ${
                          active
                            ? 'border-signal bg-signal/10 text-titanium'
                            : 'bg-graphite text-steel hover:text-titanium hover:border-white/25'
                        }`}
                      >
                        <span
                          style={{ backgroundColor: f.hex }}
                          className="w-4 h-4 rounded-full ring-1 ring-white/30"
                        />
                        <span className="font-mono text-[10px] tracking-telemetry uppercase">
                          {f.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Live Stock Telemetry Bar */}
            <div className="p-4 bg-graphite hairline-border">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-telemetry uppercase mb-2">
                <span className="text-steel">Inventory Allocation</span>
                <span
                  className={
                    outOfStock
                      ? 'text-red-400'
                      : product.stock <= 10
                        ? 'text-signal'
                        : 'text-emerald-400'
                  }
                >
                  {outOfStock
                    ? 'Depleted'
                    : product.stock <= 10
                      ? `Low Stock · ${product.stock} Remaining`
                      : `In Stock · ${product.stock} Units`}
                </span>
              </div>
              <div className="h-[2px] w-full bg-white/10 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    outOfStock
                      ? 'bg-red-500'
                      : product.stock <= 10
                        ? 'bg-signal'
                        : 'bg-emerald-400'
                  }`}
                  style={{ width: `${outOfStock ? 0 : Math.max(8, stockPct)}%` }}
                />
              </div>
            </div>

            {/* Valence Care+ Toggle */}
            <button
              type="button"
              onClick={() => setIncludeWarranty((prev) => !prev)}
              className={`w-full p-3.5 hairline-border flex items-center justify-between gap-3 text-left transition-colors ${
                includeWarranty
                  ? 'border-signal bg-signal/10 text-titanium'
                  : 'bg-graphite text-steel hover:text-titanium'
              }`}
            >
              <span className="flex items-center gap-2.5 text-xs">
                <ShieldCheck className={`w-4 h-4 ${includeWarranty ? 'text-signal' : 'text-steel'}`} />
                <span>
                  <span className="block text-titanium font-medium">2-Year Valence Care+</span>
                  <span className="text-[11px] text-steel">Accidental drop & express swap coverage</span>
                </span>
              </span>
              <span className="tabular-nums-mono text-xs text-titanium shrink-0">
                +{formatPrice(unitWarrantyUSD, { showDecimals: true })}
              </span>
            </button>

            {/* Primary Action Row */}
            <div className="space-y-2.5">
              <div className="flex gap-2.5">
                <div className="inline-flex items-center bg-graphite hairline-border h-12 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-12 flex items-center justify-center text-steel hover:text-titanium"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-9 text-center tabular-nums-mono text-sm text-titanium">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(product.stock || 1, q + 1))}
                    aria-label="Increase quantity"
                    disabled={quantity >= product.stock}
                    className="w-10 h-12 flex items-center justify-center text-steel hover:text-titanium disabled:opacity-30"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={handleAddToCart}
                  data-cursor="ADD +"
                  className="flex-1 h-12 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[11px] font-semibold tracking-telemetry uppercase transition-colors disabled:opacity-40"
                >
                  {outOfStock
                    ? 'Out of Stock'
                    : `Add to Bag · ${formatPrice(activeUnitPrice * quantity)}`}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleToggleWishlist}
                  disabled={wishlistBusy}
                  className={`h-10 hairline-border font-mono text-[10px] tracking-telemetry uppercase flex items-center justify-center gap-2 transition-colors ${
                    wishlisted
                      ? 'border-signal text-signal bg-signal/10'
                      : 'bg-graphite text-titanium hover:border-white/30'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-signal' : ''}`} />
                  {wishlisted ? 'Wishlisted' : 'Save Wishlist'}
                </button>

                <button
                  type="button"
                  onClick={handleToggleCompare}
                  className={`h-10 hairline-border font-mono text-[10px] tracking-telemetry uppercase flex items-center justify-center gap-2 transition-colors ${
                    compared
                      ? 'bg-titanium text-obsidian border-titanium font-semibold'
                      : 'bg-graphite text-titanium hover:border-white/30'
                  }`}
                >
                  {compared ? <Check className="w-3.5 h-3.5" /> : <ArrowLeftRight className="w-3.5 h-3.5" />}
                  {compared ? 'In Compare' : 'Compare'}
                </button>
              </div>
            </div>

            {/* Expandable Accordions */}
            <div className="hairline-t divide-y divide-white/[0.08]">
              {[
                {
                  id: 'box',
                  title: "What's in the Box",
                  content: (
                    <ul className="space-y-1.5 text-xs text-steel">
                      {(product.inTheBox || []).map((line) => (
                        <li key={line} className="flex items-start gap-2">
                          <span className="text-signal mt-1 w-1 h-1 bg-signal shrink-0" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  ),
                },
                {
                  id: 'ship',
                  title: 'Shipping & Warranty',
                  content: (
                    <div className="space-y-2.5 text-xs text-steel leading-relaxed">
                      <p className="flex items-start gap-2">
                        <Truck className="w-3.5 h-3.5 text-signal mt-0.5 shrink-0" />
                        <span>
                          Dispatches from Zurich & regional air-cargo hubs within 24 hours. Use
                          code <span className="font-mono text-titanium">FREESHIP</span> to waive
                          the $25 express air fee.
                        </span>
                      </p>
                      <p className="flex items-start gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-signal mt-0.5 shrink-0" />
                        <span>
                          Covered by {product.specs?.Warranty || '2-Year Precision Warranty'} and
                          30-day studio audition return window.
                        </span>
                      </p>
                    </div>
                  ),
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                      className="w-full py-4 flex items-center justify-between text-left"
                    >
                      <span className="font-mono text-[10px] tracking-telemetry uppercase text-titanium">
                        {acc.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-steel transition-transform ${
                          isOpen ? 'rotate-180 text-signal' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5">{acc.content}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Technical Description & Specifications Matrix */}
        <section className="mt-20 md:mt-28 pt-16 hairline-t">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-4">
              <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
                Engineering Overview
              </div>
              <h2 className="font-display text-3xl font-medium text-titanium">
                Built to Specification
              </h2>
            </div>
            <p className="lg:col-span-8 text-base text-steel leading-relaxed max-w-3xl">
              {product.description}
            </p>
          </div>

          <div className="hairline-border bg-graphite">
            <div className="px-6 py-4 hairline-b bg-obsidian/70 flex items-center justify-between font-mono text-[10px] tracking-telemetry uppercase">
              <span className="text-titanium">Technical Specifications Matrix</span>
              <span className="text-steel">{product.sku} // {specEntries.length} Parameters</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-white/[0.08]">
              {specEntries.map(([key, value], idx) => (
                <div
                  key={key}
                  className={`p-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 hairline-b ${
                    idx % 2 === 0 ? 'md:hairline-r' : ''
                  }`}
                >
                  <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel shrink-0">
                    {key}
                  </span>
                  <span className="text-sm text-titanium sm:text-right">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Reviews Section */}
        <section id="reviews" className="mt-20 md:mt-28 pt-16 hairline-t">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Summary + Write Review Form */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
                  Field Reports
                </div>
                <h2 className="font-display text-3xl font-medium text-titanium">
                  Verified Reviews
                </h2>
                <div className="flex items-end gap-4 mt-5">
                  <span className="tabular-nums-mono text-5xl font-medium text-titanium leading-none">
                    {Number(product.rating || 0).toFixed(1)}
                  </span>
                  <div className="pb-1">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < Math.round(product.rating || 0)
                              ? 'fill-signal text-signal'
                              : 'text-white/15'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="font-mono text-[10px] tracking-telemetry uppercase text-steel mt-1">
                      {product.reviewCount || 0} Published Reports
                    </div>
                  </div>
                </div>

                {/* Rating Histogram */}
                <div className="mt-6 space-y-2">
                  {ratingBreakdown.map((b) => (
                    <div key={b.star} className="flex items-center gap-3 text-xs">
                      <span className="tabular-nums-mono text-[10px] text-steel w-5">
                        {b.star}★
                      </span>
                      <div className="flex-1 h-[3px] bg-white/10">
                        <div className="h-full bg-signal" style={{ width: `${b.pct}%` }} />
                      </div>
                      <span className="tabular-nums-mono text-[10px] text-steel w-7 text-right">
                        {b.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Write a Review Form */}
              <form
                onSubmit={handleSubmitReview}
                className="p-6 bg-graphite hairline-border space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-[10px] tracking-telemetry uppercase text-titanium">
                    Submit Field Report
                  </h3>
                  {!isAuthenticated && (
                    <Link to="/auth" className="font-mono text-[9px] text-signal underline uppercase">
                      Sign In Required
                    </Link>
                  )}
                </div>

                <div>
                  <span className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-2">
                    Score
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setReviewRating(n)}
                        className="p-1"
                        aria-label={`Rate ${n} stars`}
                      >
                        <Star
                          className={`w-5 h-5 transition-colors ${
                            n <= reviewRating ? 'fill-signal text-signal' : 'text-white/20'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="Headline (e.g., Zero clamp fatigue)"
                  className="w-full bg-obsidian hairline-border px-3.5 py-2.5 text-sm text-titanium placeholder:text-steel outline-none focus:border-signal"
                />

                <textarea
                  rows={4}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share build tolerance, acoustics, thermal performance, or daily notes…"
                  className="w-full bg-obsidian hairline-border px-3.5 py-2.5 text-sm text-titanium placeholder:text-steel outline-none focus:border-signal resize-none"
                />

                <button
                  type="submit"
                  disabled={reviewBusy}
                  className="w-full py-3 bg-titanium hover:bg-signal text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase transition-colors disabled:opacity-40"
                >
                  {reviewBusy ? 'Publishing…' : 'Publish Review'}
                </button>
              </form>
            </div>

            {/* Review Cards */}
            <div className="lg:col-span-7 space-y-4">
              {(product.reviews || []).length === 0 ? (
                <div className="p-10 bg-graphite hairline-border text-center text-sm text-steel">
                  No field reports published yet. Be the first owner to review this instrument.
                </div>
              ) : (
                (product.reviews || []).map((rev) => (
                  <article key={rev.id} className="p-6 bg-graphite hairline-border">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 hairline-b">
                      <div className="flex items-center gap-3">
                        <span className="font-display text-sm font-medium text-titanium">
                          {rev.author}
                        </span>
                        {rev.verifiedPurchase && (
                          <span className="font-mono text-[9px] tracking-telemetry uppercase px-2 py-0.5 bg-signal/15 text-signal border border-signal/40">
                            Verified Owner
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[10px] text-steel">
                        {formatDate(rev.createdAt)}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${
                            i < rev.rating ? 'fill-signal text-signal' : 'text-white/15'
                          }`}
                        />
                      ))}
                    </div>
                    <h4 className="font-display text-lg text-titanium mt-2">{rev.title}</h4>
                    <p className="text-sm text-steel mt-2 leading-relaxed">{rev.comment}</p>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Related Hardware */}
        {related.length > 0 && (
          <section className="mt-20 md:mt-28 pt-16 hairline-t">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-2">
                  Ecosystem Pairing
                </div>
                <h2 className="font-display text-3xl font-medium text-titanium">
                  Related Hardware
                </h2>
              </div>
              <Link
                to="/shop"
                className="font-mono text-[10px] tracking-telemetry uppercase text-steel hover:text-signal"
              >
                Full Catalog →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Bottom Quick-Buy Bar */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 inset-x-0 z-[400] glass-header hairline-t px-6 py-3.5"
          >
            <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={product.images?.[0]}
                  alt=""
                  className="w-11 h-11 object-cover bg-obsidian hairline-border shrink-0 hidden sm:block"
                />
                <div className="min-w-0">
                  <div className="font-mono text-[9px] tracking-telemetry uppercase text-signal">
                    {activeSku} · {selectedFinish?.name}
                  </div>
                  <div className="font-display text-sm md:text-base font-medium text-titanium truncate">
                    {product.name}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="tabular-nums-mono text-base font-semibold text-titanium hidden sm:inline">
                  {formatPrice(activeUnitPrice)}
                </span>
                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={handleAddToCart}
                  className="px-6 py-2.5 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase transition-colors disabled:opacity-40"
                >
                  {outOfStock ? 'Sold Out' : 'Add to Bag'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
