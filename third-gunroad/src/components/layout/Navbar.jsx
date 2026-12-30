import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useStore } from '../../context/StoreContext';
import { CURRENCIES } from '../../utils/format';

const NAV_LINKS = [
  { label: 'New Arrivals', to: '/shop?filter=new' },
  { label: 'Clothing', to: '/shop?category=Clothing' },
  { label: 'Collections', to: '/collections' },
  { label: 'Journal', to: '/journal' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { setSearchOpen, setAccountOpen, currency, setCurrency } = useStore();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActiveLink = (to) => {
    if (to.includes('?')) {
      return `${location.pathname}${location.search}` === to;
    }
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ease-editorial ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md border-b border-espresso/15 py-3.5 shadow-[0_6px_30px_rgba(41,40,32,0.05)]'
            : 'bg-cream border-b border-espresso/10 py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          {/* Left: Mobile toggle + Wordmark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 -ml-1.5 text-espresso hover:text-tomato transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>
            <Link to="/" className="inline-flex items-center" aria-label="VELORA home">
              <BrandLogo size="md" />
            </Link>
          </div>

          {/* Center: Desktop Primary Links */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const active = isActiveLink(link.to);
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`relative text-[12px] font-medium uppercase tracking-[0.16em] transition-colors py-1 ${
                    active ? 'text-tomato' : 'text-espresso hover:text-tomato'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-tomato transition-transform duration-300 origin-left ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Store Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Compact Currency Switcher (desktop) */}
            <div className="hidden md:flex items-center border-r border-espresso/15 pr-3 mr-1">
              <label htmlFor="currency-select" className="sr-only">
                Currency
              </label>
              <select
                id="currency-select"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="bg-transparent text-[11px] font-semibold uppercase tracking-[0.12em] text-espresso/80 hover:text-espresso cursor-pointer focus:outline-none"
              >
                {Object.values(CURRENCIES).map((cur) => (
                  <option key={cur.code} value={cur.code} className="bg-cream text-espresso">
                    {cur.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-1.5 text-espresso hover:text-tomato transition-colors"
              aria-label="Search products and journal"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              className="hidden sm:inline-flex p-1.5 text-espresso hover:text-tomato transition-colors"
              aria-label="Account and storefront preferences"
            >
              <User className="w-[19px] h-[19px]" strokeWidth={1.6} />
            </button>

            <NavLink
              to="/wishlist"
              className={({ isActive }) =>
                `relative p-1.5 transition-colors ${
                  isActive ? 'text-tomato' : 'text-espresso hover:text-tomato'
                }`
              }
              aria-label={`Wishlist (${wishlistCount} saved)`}
            >
              <Heart className="w-[19px] h-[19px]" strokeWidth={1.6} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-blush text-espresso text-[9px] font-bold flex items-center justify-center leading-none">
                  {wishlistCount}
                </span>
              )}
            </NavLink>

            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `relative inline-flex items-center gap-1.5 p-1.5 transition-colors ${
                  isActive ? 'text-tomato' : 'text-espresso hover:text-tomato'
                }`
              }
              aria-label={`Shopping bag (${itemCount} items)`}
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.6} />
              <span className="text-[11px] font-semibold tracking-wider tabular-nums">
                ({itemCount})
              </span>
            </NavLink>
          </div>
        </div>
      </header>

      {/* Full-Height Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <button
            type="button"
            className="absolute inset-0 bg-espresso/45 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          />
          <div className="relative h-full w-[min(90vw,390px)] bg-cream flex flex-col justify-between p-6 sm:p-8 border-r border-espresso/15 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-espresso/15">
                <BrandLogo size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 -mr-2 text-espresso hover:text-tomato transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" strokeWidth={1.6} />
                </button>
              </div>

              <div className="py-8 flex flex-col gap-5">
                <span className="editorial-label text-espresso/50">Navigation</span>
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Shop All', to: '/shop' },
                  ...NAV_LINKS,
                  { label: 'About Velora', to: '/about' },
                  { label: 'Contact', to: '/contact' },
                ].map((item, idx) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="group flex items-baseline justify-between font-display text-3xl text-espresso hover:text-tomato transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-[11px] tracking-widest text-espresso/40 group-hover:text-tomato">
                      0{idx + 1}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-espresso/15 space-y-5">
              <div className="flex items-center justify-between">
                <span className="editorial-label text-espresso/60">Storefront Currency</span>
                <div className="flex items-center gap-2">
                  {Object.values(CURRENCIES).map((cur) => (
                    <button
                      key={cur.code}
                      type="button"
                      onClick={() => setCurrency(cur.code)}
                      className={`px-2.5 py-1 text-[11px] font-semibold tracking-wider border transition-colors ${
                        currency === cur.code
                          ? 'bg-espresso text-cream border-espresso'
                          : 'border-espresso/20 text-espresso hover:border-espresso'
                      }`}
                    >
                      {cur.code}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Link to="/wishlist" className="btn-outline !py-3 !px-3 text-center">
                  Wishlist ({wishlistCount})
                </Link>
                <Link to="/cart" className="btn-primary !py-3 !px-3 text-center">
                  Bag ({itemCount})
                </Link>
              </div>
              <p className="text-[11px] text-espresso/60 tracking-wide">
                Wear your own story. — A flagship digital product by KALPA LABS.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
