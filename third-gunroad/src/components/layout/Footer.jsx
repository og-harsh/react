import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useStore } from '../../context/StoreContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    showToast('Welcome to VELORA® — you are on the dispatch list.');
  };

  return (
    <footer className="bg-espresso text-cream pt-20 pb-10 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Upper Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-cream/15">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-6">
            <p className="font-italic-editorial text-2xl sm:text-3xl text-pistachio leading-snug max-w-sm">
              “Wear your own story — considered silhouettes made for sunlit days &amp; expressive wardrobes.”
            </p>
            <p className="text-sm text-cream/70 leading-relaxed max-w-sm">
              Contemporary fashion &amp; lifestyle label crafted for international wardrobes, with seamless USD, EUR, and INR storefront support. Concept &amp; digital storefront by <span className="text-cream font-medium">KALPA LABS</span>.
            </p>
            <div className="flex items-center gap-6 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="editorial-label text-cream/80 hover:text-tomato transition-colors inline-flex items-center gap-1"
              >
                Instagram <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="editorial-label text-cream/80 hover:text-tomato transition-colors inline-flex items-center gap-1"
              >
                Pinterest <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Nav Columns */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="font-sans editorial-label text-cream/45">Shop</h3>
              <ul className="space-y-2.5 text-sm text-cream/80">
                <li><Link to="/shop" className="hover:text-pistachio transition-colors">All Products</Link></li>
                <li><Link to="/shop?filter=new" className="hover:text-pistachio transition-colors">New Arrivals</Link></li>
                <li><Link to="/shop?category=Tops" className="hover:text-pistachio transition-colors">Tops &amp; Shirts</Link></li>
                <li><Link to="/shop?category=Dresses" className="hover:text-pistachio transition-colors">Dresses</Link></li>
                <li><Link to="/shop?category=Outerwear" className="hover:text-pistachio transition-colors">Outerwear</Link></li>
                <li><Link to="/shop?category=Accessories" className="hover:text-pistachio transition-colors">Accessories</Link></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="font-sans editorial-label text-cream/45">About</h3>
              <ul className="space-y-2.5 text-sm text-cream/80">
                <li><Link to="/about" className="hover:text-pistachio transition-colors">Our Story</Link></li>
                <li><Link to="/collections" className="hover:text-pistachio transition-colors">Collections</Link></li>
                <li><Link to="/journal" className="hover:text-pistachio transition-colors">Journal</Link></li>
                <li><Link to="/collections/colour-theory" className="hover:text-pistachio transition-colors">Colour Theory</Link></li>
                <li><Link to="/collections/after-hours" className="hover:text-pistachio transition-colors">After Hours</Link></li>
              </ul>
            </div>

            <div className="space-y-4 col-span-2 sm:col-span-1">
              <h3 className="font-sans editorial-label text-cream/45">Customer Care</h3>
              <ul className="space-y-2.5 text-sm text-cream/80">
                <li><Link to="/contact" className="hover:text-pistachio transition-colors">Contact Us</Link></li>
                <li><Link to="/contact#faq" className="hover:text-pistachio transition-colors">Shipping &amp; FAQ</Link></li>
                <li><Link to="/wishlist" className="hover:text-pistachio transition-colors">Saved Wishlist</Link></li>
                <li><Link to="/cart" className="hover:text-pistachio transition-colors">Shopping Bag</Link></li>
              </ul>
            </div>
          </div>

          {/* Mini Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans editorial-label text-cream/45">The Dispatch</h3>
            <p className="text-sm text-cream/75 leading-relaxed">
              Seasonal lookbooks, private previews, and creative notes worth opening.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2.5 py-3 px-4 border border-pistachio/40 text-pistachio text-xs tracking-wide">
                <Check className="w-4 h-4 shrink-0" />
                <span>You&apos;re subscribed (demo mode). Thank you!</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-2">
                <div className="flex border-b border-cream/35 focus-within:border-tomato transition-colors">
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="your@email.com"
                    className="flex-1 bg-transparent py-3 text-sm text-cream placeholder:text-cream/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="editorial-label text-cream hover:text-tomato transition-colors px-2 flex items-center gap-1"
                  >
                    Join <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {error && <p className="text-xs text-blush">{error}</p>}
              </form>
            )}
          </div>
        </div>

        {/* Monumental Wordmark Banner */}
        <div className="py-10 sm:py-14 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-cream/15">
          <BrandLogo size="xl" inverted />
          <div className="text-left md:text-right space-y-1">
            <p className="editorial-label text-cream/55">Spring–Summer 2027 · Vol. 01</p>
            <p className="font-italic-editorial text-xl text-cream/85">The Art of Being You.</p>
          </div>
        </div>

        {/* Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-cream/55 tracking-wide">
          <p>© 2027 VELORA®. A flagship commercial template by KALPA LABS. Demo storefront.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/contact#faq" className="hover:text-cream transition-colors">Privacy Policy</Link>
            <Link to="/contact#faq" className="hover:text-cream transition-colors">Terms of Service</Link>
            <Link to="/contact#faq" className="hover:text-cream transition-colors">Returns &amp; Care</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
