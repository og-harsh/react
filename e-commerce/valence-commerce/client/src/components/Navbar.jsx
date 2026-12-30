import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, ShoppingBag, User, Shield, Menu, X, ArrowUpRight } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useCompare } from '../context/CompareContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Hardware' },
  { to: '/compare', label: 'Compare', isCompare: true },
  { to: '/journal', label: 'Journal' },
  { to: '/about', label: 'Manifesto' },
];

export default function Navbar({ onOpenSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { itemCount, openCart } = useCart();
  const { count: compareCount } = useCompare();
  const { currency, toggleCurrency } = useCurrency();
  const { isAuthenticated, isAdmin, user } = useAuth();
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const accountPath = !isAuthenticated ? '/auth' : isAdmin ? '/admin' : '/account';

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[500] px-4 md:px-6 pt-3 md:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-[1440px] mx-auto transition-all duration-300 ${
            scrolled ? 'glass-header shadow-hud' : 'bg-obsidian/45 backdrop-blur-md hairline-border'
          }`}
        >
          <div className="h-14 md:h-16 px-4 md:px-6 flex items-center justify-between gap-4">
            {/* Left: Brand Wordmark */}
            <Link
              to="/"
              className="flex items-center gap-2.5 shrink-0 group"
              data-cursor="HOME"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full bg-signal opacity-70" />
                <span className="relative inline-flex h-2 w-2 bg-signal" />
              </span>
              <span className="font-display text-sm md:text-[15px] font-semibold tracking-[0.14em] uppercase text-titanium">
                VALENCE<span className="text-signal">®</span>
              </span>
            </Link>

            {/* Center: Desktop Nav Links */}
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `relative px-3.5 py-2 font-mono text-[11px] tracking-telemetry uppercase transition-colors flex items-center gap-1.5 ${
                      isActive ? 'text-titanium' : 'text-steel hover:text-titanium'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.label}</span>
                      {link.isCompare && compareCount > 0 && (
                        <span className="tabular-nums-mono text-[9px] px-1.5 py-0.5 bg-signal text-obsidian font-bold leading-none">
                          {compareCount}
                        </span>
                      )}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-bar"
                          className="absolute bottom-0 left-3.5 right-3.5 h-px bg-signal"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Right: Controls */}
            <div className="flex items-center gap-1.5 md:gap-2">
              {/* Command Palette Search Trigger */}
              <button
                type="button"
                onClick={onOpenSearch}
                data-cursor="SEARCH"
                aria-label="Search hardware (Cmd/Ctrl + K)"
                className="h-9 px-2.5 md:px-3 hairline-border hover:border-white/30 bg-white/[0.02] hover:bg-white/[0.05] transition-colors flex items-center gap-2 text-steel hover:text-titanium"
              >
                <Search className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span className="hidden xl:inline font-mono text-[10px] tracking-telemetry uppercase">
                  Search
                </span>
                <kbd className="hidden md:inline font-mono text-[9px] px-1.5 py-0.5 bg-white/[0.06] text-steel border border-white/10">
                  ⌘K
                </kbd>
              </button>

              {/* Currency Switcher */}
              <button
                type="button"
                onClick={toggleCurrency}
                aria-label="Switch currency"
                className="h-9 px-2.5 hairline-border hover:border-signal transition-colors font-mono text-[10px] tracking-telemetry uppercase flex items-center gap-1.5 text-titanium"
              >
                <span className={currency === 'USD' ? 'text-signal font-semibold' : 'text-steel'}>
                  USD
                </span>
                <span className="text-white/20">/</span>
                <span className={currency === 'INR' ? 'text-signal font-semibold' : 'text-steel'}>
                  INR
                </span>
              </button>

              {/* Account / Admin Link */}
              <Link
                to={accountPath}
                aria-label={isAdmin ? 'Admin console' : 'Account'}
                title={
                  isAuthenticated
                    ? `${user?.name || 'Member'} (${isAdmin ? 'Admin' : 'Account'})`
                    : 'Sign in / Account'
                }
                className="h-9 w-9 hairline-border hover:border-white/30 bg-white/[0.02] hover:bg-white/[0.05] transition-colors flex items-center justify-center relative text-titanium"
              >
                {isAdmin ? (
                  <Shield className="w-3.5 h-3.5 text-signal" strokeWidth={1.75} />
                ) : (
                  <User className="w-3.5 h-3.5" strokeWidth={1.75} />
                )}
                {isAuthenticated && (
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-signal" />
                )}
              </Link>

              {/* Cart Drawer Trigger */}
              <button
                type="button"
                onClick={openCart}
                data-cursor="BAG"
                aria-label={`Open cart (${itemCount} items)`}
                className="h-9 px-3 bg-titanium hover:bg-signal text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase transition-colors flex items-center gap-2"
              >
                <ShoppingBag className="w-3.5 h-3.5" strokeWidth={2} />
                <span className="tabular-nums-mono">{String(itemCount).padStart(2, '0')}</span>
              </button>

              {/* Mobile Menu Trigger */}
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="lg:hidden h-9 w-9 hairline-border flex items-center justify-center text-titanium hover:border-signal transition-colors"
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[700] bg-obsidian flex flex-col justify-between p-6 lg:hidden"
          >
            <div className="flex items-center justify-between pb-5 hairline-b">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 bg-signal inline-block" />
                <span className="font-display text-sm font-semibold tracking-[0.14em] uppercase">
                  VALENCE<span className="text-signal">®</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="h-10 w-10 hairline-border flex items-center justify-center text-titanium"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex flex-col divide-y divide-white/[0.08] my-auto">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05, duration: 0.3 }}
                >
                  <Link
                    to={link.to}
                    className="py-5 flex items-center justify-between group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] tracking-telemetry text-steel">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-3xl font-medium text-titanium group-hover:text-signal transition-colors">
                        {link.label}
                      </span>
                      {link.isCompare && compareCount > 0 && (
                        <span className="font-mono text-[10px] px-1.5 py-0.5 bg-signal text-obsidian font-bold">
                          {compareCount}
                        </span>
                      )}
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-steel group-hover:text-signal transition-colors" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="pt-5 hairline-t flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSearch();
                }}
                className="flex-1 py-3 hairline-border font-mono text-[10px] tracking-telemetry uppercase text-titanium flex items-center justify-center gap-2"
              >
                <Search className="w-3.5 h-3.5" />
                Spotlight Search
              </button>
              <Link
                to={accountPath}
                className="flex-1 py-3 bg-surface hairline-border font-mono text-[10px] tracking-telemetry uppercase text-titanium flex items-center justify-center gap-2"
              >
                {isAdmin ? <Shield className="w-3.5 h-3.5 text-signal" /> : <User className="w-3.5 h-3.5" />}
                {isAdmin ? 'Admin' : 'Account'}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
