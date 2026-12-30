import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Heart,
  LogOut,
  Package,
  Plus,
  Shield,
  Trash2,
  User,
} from 'lucide-react';
import { ordersApi, wishlistApi } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { ORDER_STATUSES, formatDate } from '../utils/format.js';

const TABS = [
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'profile', label: 'Profile', icon: User },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [expandedOrderId, setExpandedOrderId] = useState(null);

  const [wishlist, setWishlist] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(true);

  const { user, isAdmin, logout } = useAuth();
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    setOrdersLoading(true);
    ordersApi
      .myOrders()
      .then((res) => {
        const list = res.orders || [];
        setOrders(list);
        if (list[0]) setExpandedOrderId(list[0].id);
      })
      .catch(() => setOrders([]))
      .finally(() => setOrdersLoading(false));

    setWishlistLoading(true);
    wishlistApi
      .get()
      .then((res) => setWishlist(res.products || []))
      .catch(() => setWishlist([]))
      .finally(() => setWishlistLoading(false));
  }, []);

  const handleMoveToCart = async (product) => {
    addItem(product, { finish: product.finishes?.[0], quantity: 1, openDrawer: true });
    toast.success(`${product.name} moved to bag`, { code: product.sku });
  };

  const handleRemoveWishlist = async (productId) => {
    try {
      const res = await wishlistApi.toggle(productId);
      setWishlist(res.products || []);
      toast.info('Removed from wishlist');
    } catch (err) {
      toast.error(err.message || 'Could not update wishlist');
    }
  };

  const handleLogout = () => {
    logout();
    toast.info('Signed out securely');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-obsidian pt-28 md:pt-36 pb-24 px-6 md:px-10">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="pb-10 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
              Member Telemetry // {user?.memberTier || 'STANDARD'} TIER
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-titanium">
              {user?.name || 'Member Account'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {isAdmin && (
              <Link
                to="/admin"
                className="px-4 py-2.5 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase flex items-center gap-2 transition-colors"
              >
                <Shield className="w-3.5 h-3.5" /> Command Console
              </Link>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2.5 hairline-border hover:border-red-400/50 text-steel hover:text-red-400 font-mono text-[10px] tracking-telemetry uppercase flex items-center gap-2 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* Sidebar + Main Content */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-3 flex lg:flex-col gap-2 overflow-x-auto no-scrollbar">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              const count =
                tab.id === 'orders'
                  ? orders.length
                  : tab.id === 'wishlist'
                    ? wishlist.length
                    : null;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-3.5 hairline-border flex items-center justify-between gap-4 font-mono text-[11px] tracking-telemetry uppercase transition-colors shrink-0 ${
                    active
                      ? 'bg-graphite border-signal text-titanium'
                      : 'bg-obsidian text-steel hover:text-titanium'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className={`w-3.5 h-3.5 ${active ? 'text-signal' : ''}`} />
                    {tab.label}
                  </span>
                  {count !== null && (
                    <span className="tabular-nums-mono text-[10px] px-1.5 py-0.5 bg-obsidian hairline-border text-titanium">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </aside>

          <section className="lg:col-span-9">
            {/* ── ORDERS TAB ─────────────────────────────────────────────── */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                {ordersLoading ? (
                  <div className="space-y-4 animate-pulse">
                    {[1, 2].map((i) => (
                      <div key={i} className="h-28 bg-graphite hairline-border" />
                    ))}
                  </div>
                ) : orders.length === 0 ? (
                  <div className="p-14 bg-graphite hairline-border text-center">
                    <p className="font-display text-2xl text-titanium">No dispatches yet</p>
                    <p className="text-sm text-steel mt-2">
                      Once you place an order, its real-time assembly timeline appears here.
                    </p>
                    <Link
                      to="/shop"
                      className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-signal text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase"
                    >
                      Explore Hardware <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : (
                  orders.map((order) => {
                    const expanded = expandedOrderId === order.id;
                    const currentStageIdx = Math.max(0, ORDER_STATUSES.indexOf(order.status));

                    return (
                      <article
                        key={order.id}
                        className="bg-graphite hairline-border overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedOrderId(expanded ? null : order.id)}
                          className="w-full p-5 md:p-6 flex flex-wrap items-center justify-between gap-4 text-left hover:bg-surface/40 transition-colors"
                        >
                          <div className="flex items-center gap-4">
                            <div>
                              <div className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                                Order ID · {formatDate(order.createdAt)}
                              </div>
                              <div className="tabular-nums-mono text-lg font-medium text-titanium mt-0.5">
                                {order.id}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-5 sm:gap-8">
                            <span
                              className={`font-mono text-[10px] tracking-telemetry uppercase px-2.5 py-1 border ${
                                order.status === 'Delivered'
                                  ? 'border-emerald-400/50 text-emerald-400 bg-emerald-400/10'
                                  : 'border-signal/60 text-signal bg-signal/10'
                              }`}
                            >
                              {order.status}
                            </span>

                            <div className="text-right">
                              <div className="tabular-nums-mono text-base font-medium text-titanium">
                                {formatPrice(order.pricing?.totalUSD, { showDecimals: true })}
                              </div>
                              <div className="font-mono text-[9px] text-steel uppercase">
                                {order.items?.length || 0} Item(s)
                              </div>
                            </div>

                            <ChevronDown
                              className={`w-4 h-4 text-steel transition-transform ${
                                expanded ? 'rotate-180 text-signal' : ''
                              }`}
                            />
                          </div>
                        </button>

                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28 }}
                              className="overflow-hidden"
                            >
                              <div className="p-5 md:p-7 hairline-t bg-obsidian/50 space-y-8">
                                {/* 5-Stage Fulfillment Timeline */}
                                <div>
                                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                                    <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                                      5-Stage Hardware Fulfillment Pipeline
                                    </span>
                                    <span className="tabular-nums-mono text-[10px] text-titanium">
                                      TRK: {order.trackingNumber}
                                    </span>
                                  </div>

                                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                                    {ORDER_STATUSES.map((stage, idx) => {
                                      const done = idx < currentStageIdx || order.status === 'Delivered';
                                      const active = idx === currentStageIdx && order.status !== 'Delivered';
                                      const historyEntry = (order.trackingHistory || []).find(
                                        (h) => h.status === stage
                                      );

                                      return (
                                        <div key={stage} className="relative flex sm:flex-col gap-3 sm:gap-2.5">
                                          {/* Progress Line (desktop) */}
                                          {idx < ORDER_STATUSES.length - 1 && (
                                            <div
                                              className={`hidden sm:block absolute top-3 left-7 right-0 h-[2px] ${
                                                idx < currentStageIdx
                                                  ? 'bg-signal'
                                                  : 'bg-white/10'
                                              }`}
                                            />
                                          )}

                                          <div
                                            className={`relative z-10 w-6 h-6 shrink-0 flex items-center justify-center border text-[10px] font-mono ${
                                              done
                                                ? 'bg-signal border-signal text-obsidian'
                                                : active
                                                  ? 'border-signal bg-obsidian text-signal'
                                                  : 'border-white/15 bg-obsidian text-steel'
                                            }`}
                                          >
                                            {done ? (
                                              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                                            ) : (
                                              `0${idx + 1}`
                                            )}
                                            {active && (
                                              <span className="animate-pulse-ring absolute inset-0 border border-signal" />
                                            )}
                                          </div>

                                          <div>
                                            <div
                                              className={`font-mono text-[10px] tracking-telemetry uppercase ${
                                                done || active ? 'text-titanium' : 'text-steel'
                                              }`}
                                            >
                                              {stage}
                                            </div>
                                            {historyEntry && (
                                              <div className="text-[10px] text-steel mt-0.5 leading-snug">
                                                {formatDate(historyEntry.timestamp)}
                                              </div>
                                            )}
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>

                                  {/* Latest Telemetry Log */}
                                  {order.trackingHistory?.length > 0 && (
                                    <div className="mt-5 p-3.5 bg-graphite hairline-border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                      <div>
                                        <span className="font-mono text-[9px] tracking-telemetry uppercase text-signal mr-2">
                                          Latest Log
                                        </span>
                                        <span className="text-titanium">
                                          {
                                            order.trackingHistory[
                                              order.trackingHistory.length - 1
                                            ].note
                                          }
                                        </span>
                                      </div>
                                      <span className="font-mono text-[10px] text-steel shrink-0">
                                        {
                                          order.trackingHistory[order.trackingHistory.length - 1]
                                            .location
                                        }
                                      </span>
                                    </div>
                                  )}
                                </div>

                                {/* Items */}
                                <div className="space-y-3 pt-4 hairline-t">
                                  {(order.items || []).map((item, idx) => (
                                    <div
                                      key={`${item.sku}-${idx}`}
                                      className="flex items-center justify-between gap-4"
                                    >
                                      <Link
                                        to={`/product/${item.slug}`}
                                        className="flex items-center gap-3.5 min-w-0 group"
                                      >
                                        <img
                                          src={item.image}
                                          alt=""
                                          className="w-12 h-12 object-cover bg-graphite hairline-border shrink-0"
                                        />
                                        <div className="min-w-0">
                                          <div className="text-sm text-titanium group-hover:text-signal transition-colors truncate">
                                            {item.name}
                                          </div>
                                          <div className="font-mono text-[10px] text-steel">
                                            {item.sku} · {item.quantity}× · {item.finish?.name}
                                          </div>
                                        </div>
                                      </Link>
                                      <span className="tabular-nums-mono text-sm text-titanium shrink-0">
                                        {formatPrice(item.lineTotalUSD, { showDecimals: true })}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </article>
                    );
                  })
                )}
              </div>
            )}

            {/* ── WISHLIST TAB ───────────────────────────────────────────── */}
            {activeTab === 'wishlist' && (
              <div>
                {wishlistLoading ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-pulse">
                    {[1, 2].map((i) => (
                      <div key={i} className="h-44 bg-graphite hairline-border" />
                    ))}
                  </div>
                ) : wishlist.length === 0 ? (
                  <div className="p-14 bg-graphite hairline-border text-center">
                    <p className="font-display text-2xl text-titanium">Wishlist is empty</p>
                    <p className="text-sm text-steel mt-2">
                      Save instruments from any product detail page for quick access.
                    </p>
                    <Link
                      to="/shop"
                      className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-signal text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase"
                    >
                      Browse Catalog <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {wishlist.map((prod) => (
                      <article
                        key={prod.id}
                        className="bg-graphite hairline-border p-4 flex gap-4"
                      >
                        <Link
                          to={`/product/${prod.slug}`}
                          className="w-24 h-24 bg-obsidian hairline-border shrink-0 overflow-hidden"
                        >
                          <img
                            src={prod.images?.[0]}
                            alt={prod.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="font-mono text-[9px] tracking-telemetry uppercase text-signal">
                              {prod.sku} · {prod.category}
                            </div>
                            <Link
                              to={`/product/${prod.slug}`}
                              className="font-display text-base font-medium text-titanium hover:text-signal truncate block mt-0.5"
                            >
                              {prod.name}
                            </Link>
                            <div className="tabular-nums-mono text-sm text-titanium mt-1">
                              {formatPrice(prod.priceUSD)}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 mt-3">
                            <button
                              type="button"
                              disabled={prod.stock <= 0}
                              onClick={() => handleMoveToCart(prod)}
                              className="flex-1 py-2 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[9px] font-semibold tracking-telemetry uppercase flex items-center justify-center gap-1 disabled:opacity-40"
                            >
                              <Plus className="w-3 h-3" /> Move to Bag
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveWishlist(prod.id)}
                              aria-label="Remove from wishlist"
                              className="p-2 hairline-border text-steel hover:text-red-400"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ── PROFILE TAB ────────────────────────────────────────────── */}
            {activeTab === 'profile' && (
              <div className="bg-graphite hairline-border p-6 md:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 hairline-b">
                  <div>
                    <div className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                      Identity Dossier
                    </div>
                    <h2 className="font-display text-2xl text-titanium mt-1">{user?.name}</h2>
                  </div>
                  <span
                    className={`font-mono text-[10px] tracking-telemetry uppercase px-3 py-1 border ${
                      isAdmin
                        ? 'border-signal text-signal bg-signal/10'
                        : 'border-white/20 text-titanium'
                    }`}
                  >
                    Role: {user?.role}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                  <div>
                    <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1">
                      Registered Email
                    </div>
                    <div className="font-mono text-xs text-titanium">{user?.email}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1">
                      Member Tier
                    </div>
                    <div className="font-mono text-xs text-titanium">
                      {user?.memberTier || 'STANDARD'}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1">
                      Member Since
                    </div>
                    <div className="font-mono text-xs text-titanium">
                      {formatDate(user?.createdAt)}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1">
                      Total Dispatches
                    </div>
                    <div className="tabular-nums-mono text-xs text-titanium">{orders.length}</div>
                  </div>
                </div>

                {isAdmin && (
                  <div className="pt-6 hairline-t flex flex-wrap items-center justify-between gap-4">
                    <p className="text-xs text-steel">
                      Administrator clearance active — launch Mission Control for analytics, SKU
                      management, and live fulfillment updates.
                    </p>
                    <Link
                      to="/admin"
                      className="px-5 py-3 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase flex items-center gap-2"
                    >
                      <Shield className="w-3.5 h-3.5" /> Open Admin Console
                    </Link>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
