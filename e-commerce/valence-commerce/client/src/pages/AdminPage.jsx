import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Box,
  DollarSign,
  Edit3,
  PackageCheck,
  Plus,
  Search,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import { adminApi, productsApi } from '../services/api.js';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { ORDER_STATUSES, formatDate } from '../utils/format.js';

const TABS = [
  { id: 'overview', label: 'Overview', icon: BarChart3 },
  { id: 'products', label: 'Products', icon: Box },
  { id: 'orders', label: 'Orders', icon: PackageCheck },
];

const CATEGORIES = ['Audio', 'Computing', 'Spatial', 'Power'];

const EMPTY_PRODUCT = {
  name: '',
  sku: '',
  category: 'Audio',
  tagline: '',
  description: '',
  priceUSD: '',
  compareAtPriceUSD: '',
  stock: 20,
  badge: '',
  featured: false,
  imageUrl:
    'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1400&q=85',
};

function SalesSparkline({ data = [], formatPrice }) {
  const [hoverIdx, setHoverIdx] = useState(null);

  const width = 560;
  const height = 180;
  const padX = 28;
  const padY = 24;

  const maxRev = Math.max(100, ...data.map((d) => d.revenue || 0));

  const points = data.map((d, i) => {
    const x =
      data.length > 1
        ? padX + (i / (data.length - 1)) * (width - padX * 2)
        : width / 2;
    const y = height - padY - ((d.revenue || 0) / maxRev) * (height - padY * 2);
    return { ...d, x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = points.length
    ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height - padY} L ${points[0].x.toFixed(1)} ${height - padY} Z`
    : '';

  const hovered = hoverIdx !== null ? points[hoverIdx] : null;

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-4 min-h-[20px]">
        <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
          7-Day Revenue Telemetry
        </span>
        {hovered ? (
          <span className="tabular-nums-mono text-xs text-signal">
            {hovered.label}: {formatPrice(hovered.revenue)} ({hovered.orders} orders)
          </span>
        ) : (
          <span className="font-mono text-[10px] text-steel">Hover nodes to inspect</span>
        )}
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="val-sales-grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FF4D00" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Horizontal grid hairlines */}
        {[0, 0.5, 1].map((t) => {
          const y = height - padY - t * (height - padY * 2);
          return (
            <line
              key={t}
              x1={padX}
              x2={width - padX}
              y1={y}
              y2={y}
              stroke="rgba(255,255,255,0.07)"
              strokeDasharray="3,3"
            />
          );
        })}

        {areaPath && <path d={areaPath} fill="url(#val-sales-grad)" />}
        {linePath && (
          <path d={linePath} fill="none" stroke="#FF4D00" strokeWidth="2" />
        )}

        {points.map((p, i) => (
          <g
            key={p.date}
            onMouseEnter={() => setHoverIdx(i)}
            onMouseLeave={() => setHoverIdx(null)}
            className="cursor-pointer"
          >
            <circle cx={p.x} cy={p.y} r="14" fill="transparent" />
            <circle
              cx={p.x}
              cy={p.y}
              r={hoverIdx === i ? 5 : 3.5}
              fill={hoverIdx === i ? '#FF4D00' : '#09090B'}
              stroke="#FF4D00"
              strokeWidth="2"
            />
            <text
              x={p.x}
              y={height - 4}
              textAnchor="middle"
              fill="#8A8A93"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [analytics, setAnalytics] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [productSearch, setProductSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formState, setFormState] = useState(EMPTY_PRODUCT);
  const [savingProduct, setSavingProduct] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  const { formatPrice } = useCurrency();
  const toast = useToast();

  const loadAll = async () => {
    setLoading(true);
    try {
      const [aRes, pRes, oRes] = await Promise.all([
        adminApi.analytics(),
        productsApi.list({ sort: 'featured' }),
        adminApi.listOrders(),
      ]);
      setAnalytics(aRes.analytics);
      setProducts(pRes.products || []);
      setOrders(oRes.orders || []);
    } catch (err) {
      toast.error(err.message || 'Failed to hydrate admin console');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, productSearch]);

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase();
    return orders.filter((o) => {
      const matchStatus =
        orderStatusFilter === 'All' || o.status === orderStatusFilter;
      const matchQuery =
        !q ||
        o.id.toLowerCase().includes(q) ||
        (o.customer?.name || '').toLowerCase().includes(q) ||
        (o.customer?.email || '').toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [orders, orderSearch, orderStatusFilter]);

  const openAddModal = () => {
    setEditingId(null);
    setFormState(EMPTY_PRODUCT);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingId(product.id);
    setFormState({
      name: product.name,
      sku: product.sku,
      category: product.category,
      tagline: product.tagline || '',
      description: product.description || '',
      priceUSD: String(product.priceUSD),
      compareAtPriceUSD: product.compareAtPriceUSD ? String(product.compareAtPriceUSD) : '',
      stock: product.stock,
      badge: product.badge || '',
      featured: Boolean(product.featured),
      imageUrl: product.images?.[0] || '',
    });
    setModalOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    setSavingProduct(true);
    try {
      const payload = {
        name: formState.name.trim(),
        sku: formState.sku.trim() || undefined,
        category: formState.category,
        tagline: formState.tagline.trim() || 'Precision industrial hardware instrument.',
        description: formState.description.trim(),
        priceUSD: Number(formState.priceUSD),
        compareAtPriceUSD: formState.compareAtPriceUSD ? Number(formState.compareAtPriceUSD) : null,
        stock: Number(formState.stock),
        badge: formState.badge || null,
        featured: Boolean(formState.featured),
        images: formState.imageUrl.trim() ? [formState.imageUrl.trim()] : undefined,
      };

      if (editingId) {
        await adminApi.updateProduct(editingId, payload);
        toast.success(`Updated ${payload.name}`, { code: 'SKU EDIT' });
      } else {
        await adminApi.createProduct(payload);
        toast.success(`Created ${payload.name}`, { code: 'SKU NEW' });
      }
      setModalOpen(false);
      await loadAll();
    } catch (err) {
      toast.error(err.message || 'Could not save product');
    } finally {
      setSavingProduct(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await adminApi.deleteProduct(deleteTarget.id);
      toast.success(`Deleted ${deleteTarget.sku}`, { code: 'REMOVED' });
      setDeleteTarget(null);
      await loadAll();
    } catch (err) {
      toast.error(err.message || 'Failed to delete product');
    }
  };

  const handleOrderStatusChange = async (orderId, nextStatus) => {
    setUpdatingOrderId(orderId);
    try {
      const res = await adminApi.updateOrderStatus(orderId, { status: nextStatus });
      setOrders((prev) => prev.map((o) => (o.id === orderId ? res.order : o)));
      // Refresh analytics counts cleanly
      const aRes = await adminApi.analytics();
      setAnalytics(aRes.analytics);
      toast.success(`${orderId} → ${nextStatus}`, { code: 'FULFILLMENT' });
    } catch (err) {
      toast.error(err.message || 'Status update failed');
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const maxCatRevenue = Math.max(
    1,
    ...(analytics?.revenueByCategory || []).map((c) => c.revenue || 0)
  );

  return (
    <div className="min-h-screen bg-obsidian pt-28 md:pt-36 pb-24 px-6 md:px-10">
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div className="pb-8 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3 flex items-center gap-2">
              <Activity className="w-3.5 h-3.5" />
              Command Console // Live Operations
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-titanium">
              Mission Control
            </h1>
          </div>

          {/* Tab Strip */}
          <div className="inline-flex hairline-border bg-graphite p-1 gap-1 overflow-x-auto no-scrollbar">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 font-mono text-[10px] tracking-telemetry uppercase flex items-center gap-2 transition-colors shrink-0 ${
                    active
                      ? 'bg-signal text-obsidian font-semibold'
                      : 'text-steel hover:text-titanium'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {loading && !analytics ? (
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-graphite hairline-border" />
            ))}
          </div>
        ) : (
          <div className="mt-8">
            {/* ── OVERVIEW TAB ───────────────────────────────────────────── */}
            {activeTab === 'overview' && analytics && (
              <div className="space-y-6">
                {/* 4 KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      label: 'Total Revenue',
                      value: formatPrice(analytics.totalRevenue, { showDecimals: true }),
                      sub: `${analytics.totalCustomers} active customer(s)`,
                      icon: DollarSign,
                    },
                    {
                      label: 'Total Orders',
                      value: String(analytics.totalOrders).padStart(2, '0'),
                      sub: 'All serialized dispatches',
                      icon: ShoppingCart,
                    },
                    {
                      label: 'Avg Order Value',
                      value: formatPrice(analytics.avgOrderValue, { showDecimals: true }),
                      sub: `${analytics.totalProducts} live catalog SKUs`,
                      icon: BarChart3,
                    },
                    {
                      label: 'Low Stock Alerts',
                      value: String(analytics.lowStockCount).padStart(2, '0'),
                      sub: `Threshold ≤ ${analytics.lowStockThreshold} units`,
                      icon: AlertTriangle,
                      accent: analytics.lowStockCount > 0,
                    },
                  ].map((kpi) => {
                    const Icon = kpi.icon;
                    return (
                      <div
                        key={kpi.label}
                        className="p-6 bg-graphite hairline-border flex flex-col justify-between gap-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
                            {kpi.label}
                          </span>
                          <Icon
                            className={`w-4 h-4 ${kpi.accent ? 'text-signal' : 'text-steel'}`}
                          />
                        </div>
                        <div>
                          <div
                            className={`tabular-nums-mono text-3xl font-medium ${
                              kpi.accent ? 'text-signal' : 'text-titanium'
                            }`}
                          >
                            {kpi.value}
                          </div>
                          <div className="text-[11px] text-steel mt-1">{kpi.sub}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* 7-Day Sales Sparkline */}
                  <div className="lg:col-span-7 p-6 bg-graphite hairline-border">
                    <SalesSparkline data={analytics.recentSales} formatPrice={formatPrice} />
                  </div>

                  {/* SVG Revenue by Category Bar Chart */}
                  <div className="lg:col-span-5 p-6 bg-graphite hairline-border flex flex-col justify-between">
                    <div className="font-mono text-[10px] tracking-telemetry uppercase text-steel mb-5">
                      Revenue by Category
                    </div>
                    <div className="space-y-4">
                      {(analytics.revenueByCategory || []).map((cat) => {
                        const pctWidth = Math.max(
                          4,
                          Math.round(((cat.revenue || 0) / maxCatRevenue) * 100)
                        );
                        return (
                          <div key={cat.category}>
                            <div className="flex items-baseline justify-between text-xs mb-1.5">
                              <span className="font-mono text-[10px] tracking-telemetry uppercase text-titanium">
                                {cat.category}{' '}
                                <span className="text-steel">({cat.units}u)</span>
                              </span>
                              <span className="tabular-nums-mono text-titanium">
                                {formatPrice(cat.revenue)}{' '}
                                <span className="text-signal text-[10px]">{cat.percentage}%</span>
                              </span>
                            </div>
                            <div className="h-2.5 w-full bg-obsidian hairline-border overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${cat.revenue > 0 ? pctWidth : 0}%` }}
                                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                className="h-full bg-signal"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Low Stock Watchlist */}
                {(analytics.lowStockProducts || []).length > 0 && (
                  <div className="p-6 bg-graphite hairline-border">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-[10px] tracking-telemetry uppercase text-signal flex items-center gap-2">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Low-Stock Inventory Watchlist
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('products')}
                        className="font-mono text-[10px] tracking-telemetry uppercase text-steel hover:text-titanium"
                      >
                        Manage SKUs →
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {analytics.lowStockProducts.map((item) => (
                        <div
                          key={item.id}
                          className="p-3.5 bg-obsidian hairline-border border-signal/35 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="font-mono text-[9px] text-signal">{item.sku}</div>
                            <div className="text-xs text-titanium truncate mt-0.5">{item.name}</div>
                          </div>
                          <span className="tabular-nums-mono text-sm font-semibold text-signal shrink-0">
                            {item.stock}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ── PRODUCTS TAB ───────────────────────────────────────────── */}
            {activeTab === 'products' && (
              <div className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="relative flex-1 max-w-sm">
                    <Search className="w-3.5 h-3.5 text-steel absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      placeholder="Filter SKUs, names, categories…"
                      className="w-full h-10 pl-9 pr-3 bg-graphite hairline-border focus:border-signal outline-none font-mono text-xs text-titanium"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={openAddModal}
                    className="h-10 px-5 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase flex items-center justify-center gap-2 shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add New Product
                  </button>
                </div>

                <div className="overflow-x-auto hairline-border bg-graphite">
                  <table className="w-full min-w-[820px] text-left border-collapse">
                    <thead>
                      <tr className="hairline-b bg-obsidian/70 font-mono text-[9px] tracking-telemetry uppercase text-steel">
                        <th className="py-3.5 px-4">SKU</th>
                        <th className="py-3.5 px-4">Instrument</th>
                        <th className="py-3.5 px-4">Category</th>
                        <th className="py-3.5 px-4">Price</th>
                        <th className="py-3.5 px-4">Stock</th>
                        <th className="py-3.5 px-4">Status</th>
                        <th className="py-3.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.07]">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-surface/40 transition-colors">
                          <td className="py-3.5 px-4 font-mono text-xs text-signal">{p.sku}</td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.images?.[0]}
                                alt=""
                                className="w-10 h-10 object-cover bg-obsidian hairline-border shrink-0"
                              />
                              <div>
                                <div className="text-sm text-titanium font-medium">{p.name}</div>
                                <div className="font-mono text-[9px] text-steel uppercase">
                                  {p.featured ? 'FEATURED' : 'STANDARD'}
                                  {p.badge ? ` · ${p.badge}` : ''}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-[10px] tracking-telemetry uppercase text-steel">
                            {p.category}
                          </td>
                          <td className="py-3.5 px-4 tabular-nums-mono text-sm text-titanium">
                            {formatPrice(p.priceUSD)}
                          </td>
                          <td className="py-3.5 px-4 tabular-nums-mono text-sm text-titanium">
                            {p.stock}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`font-mono text-[9px] tracking-telemetry uppercase px-2 py-1 border ${
                                p.stock <= 0
                                  ? 'border-red-500/40 text-red-400 bg-red-500/10'
                                  : p.stock <= 10
                                    ? 'border-signal/50 text-signal bg-signal/10'
                                    : 'border-emerald-400/40 text-emerald-400 bg-emerald-400/10'
                              }`}
                            >
                              {p.stock <= 0 ? 'Depleted' : p.stock <= 10 ? 'Low Stock' : 'Healthy'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditModal(p)}
                                aria-label={`Edit ${p.name}`}
                                className="p-2 hairline-border text-steel hover:text-titanium hover:border-signal transition-colors"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(p)}
                                aria-label={`Delete ${p.name}`}
                                className="p-2 hairline-border text-steel hover:text-red-400 hover:border-red-400/40 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ── ORDERS TAB ─────────────────────────────────────────────── */}
            {activeTab === 'orders' && (
              <div className="space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {['All', ...ORDER_STATUSES].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setOrderStatusFilter(st)}
                        className={`px-3 py-2 font-mono text-[9px] tracking-telemetry uppercase hairline-border transition-colors ${
                          orderStatusFilter === st
                            ? 'bg-titanium text-obsidian border-titanium font-semibold'
                            : 'bg-graphite text-steel hover:text-titanium'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  <div className="relative w-full lg:w-64">
                    <Search className="w-3.5 h-3.5 text-steel absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={orderSearch}
                      onChange={(e) => setOrderSearch(e.target.value)}
                      placeholder="Order ID, customer, email…"
                      className="w-full h-10 pl-9 pr-3 bg-graphite hairline-border focus:border-signal outline-none font-mono text-xs text-titanium"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto hairline-border bg-graphite">
                  <table className="w-full min-w-[880px] text-left border-collapse">
                    <thead>
                      <tr className="hairline-b bg-obsidian/70 font-mono text-[9px] tracking-telemetry uppercase text-steel">
                        <th className="py-3.5 px-4">Order ID</th>
                        <th className="py-3.5 px-4">Date</th>
                        <th className="py-3.5 px-4">Customer</th>
                        <th className="py-3.5 px-4">Items</th>
                        <th className="py-3.5 px-4">Total</th>
                        <th className="py-3.5 px-4 text-right">Fulfillment Stage</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.07]">
                      {filteredOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-surface/40 transition-colors">
                          <td className="py-4 px-4 tabular-nums-mono text-xs text-signal">
                            {order.id}
                          </td>
                          <td className="py-4 px-4 font-mono text-[10px] text-steel">
                            {formatDate(order.createdAt)}
                          </td>
                          <td className="py-4 px-4">
                            <div className="text-sm text-titanium">{order.customer?.name}</div>
                            <div className="font-mono text-[10px] text-steel">
                              {order.customer?.email}
                            </div>
                          </td>
                          <td className="py-4 px-4 font-mono text-xs text-steel">
                            {(order.items || []).map((i) => `${i.quantity}× ${i.sku}`).join(', ')}
                          </td>
                          <td className="py-4 px-4 tabular-nums-mono text-sm font-medium text-titanium">
                            {formatPrice(order.pricing?.totalUSD, { showDecimals: true })}
                          </td>
                          <td className="py-4 px-4 text-right">
                            <select
                              value={order.status}
                              disabled={updatingOrderId === order.id}
                              onChange={(e) => handleOrderStatusChange(order.id, e.target.value)}
                              aria-label={`Status for order ${order.id}`}
                              className="h-9 px-3 bg-obsidian hairline-border focus:border-signal outline-none font-mono text-[10px] tracking-telemetry uppercase text-titanium disabled:opacity-40"
                            >
                              {ORDER_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[900] bg-obsidian/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.form
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSaveProduct}
              className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-graphite hairline-border-strong p-6 md:p-8 space-y-4 shadow-hud"
              data-lenis-prevent
            >
              <div className="flex items-center justify-between pb-4 hairline-b">
                <h2 className="font-display text-2xl text-titanium">
                  {editingId ? 'Edit Hardware SKU' : 'Add New Hardware'}
                </h2>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-1.5 text-steel hover:text-titanium"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-mono text-[9px] uppercase text-steel mb-1">
                    Product Name *
                  </label>
                  <input
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-obsidian hairline-border px-3 py-2.5 text-sm text-titanium outline-none focus:border-signal"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[9px] uppercase text-steel mb-1">
                    SKU
                  </label>
                  <input
                    value={formState.sku}
                    onChange={(e) => setFormState({ ...formState, sku: e.target.value })}
                    placeholder="VL-13"
                    className="w-full bg-obsidian hairline-border px-3 py-2.5 font-mono text-xs text-titanium outline-none focus:border-signal uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block font-mono text-[9px] uppercase text-steel mb-1">
                    Category
                  </label>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full bg-obsidian hairline-border px-3 py-2.5 font-mono text-xs text-titanium outline-none focus:border-signal"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-[9px] uppercase text-steel mb-1">
                    Price (USD) *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    step="0.01"
                    value={formState.priceUSD}
                    onChange={(e) => setFormState({ ...formState, priceUSD: e.target.value })}
                    className="w-full bg-obsidian hairline-border px-3 py-2.5 font-mono text-xs text-titanium outline-none focus:border-signal"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[9px] uppercase text-steel mb-1">
                    Stock *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formState.stock}
                    onChange={(e) => setFormState({ ...formState, stock: e.target.value })}
                    className="w-full bg-obsidian hairline-border px-3 py-2.5 font-mono text-xs text-titanium outline-none focus:border-signal"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[9px] uppercase text-steel mb-1">
                    Compare-At Price (USD)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formState.compareAtPriceUSD}
                    onChange={(e) =>
                      setFormState({ ...formState, compareAtPriceUSD: e.target.value })
                    }
                    className="w-full bg-obsidian hairline-border px-3 py-2.5 font-mono text-xs text-titanium outline-none focus:border-signal"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[9px] uppercase text-steel mb-1">
                    Badge
                  </label>
                  <select
                    value={formState.badge}
                    onChange={(e) => setFormState({ ...formState, badge: e.target.value })}
                    className="w-full bg-obsidian hairline-border px-3 py-2.5 font-mono text-xs text-titanium outline-none focus:border-signal"
                  >
                    <option value="">None</option>
                    <option value="NEW">NEW</option>
                    <option value="FLAGSHIP">FLAGSHIP</option>
                    <option value="LIMITED">LIMITED</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono text-[9px] uppercase text-steel mb-1">
                  Tagline
                </label>
                <input
                  value={formState.tagline}
                  onChange={(e) => setFormState({ ...formState, tagline: e.target.value })}
                  className="w-full bg-obsidian hairline-border px-3 py-2.5 text-sm text-titanium outline-none focus:border-signal"
                />
              </div>

              <div>
                <label className="block font-mono text-[9px] uppercase text-steel mb-1">
                  Primary Image URL
                </label>
                <input
                  value={formState.imageUrl}
                  onChange={(e) => setFormState({ ...formState, imageUrl: e.target.value })}
                  className="w-full bg-obsidian hairline-border px-3 py-2.5 font-mono text-xs text-titanium outline-none focus:border-signal"
                />
              </div>

              <div>
                <label className="block font-mono text-[9px] uppercase text-steel mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  className="w-full bg-obsidian hairline-border px-3 py-2.5 text-sm text-titanium outline-none focus:border-signal resize-none"
                />
              </div>

              <label className="inline-flex items-center gap-2.5 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={formState.featured}
                  onChange={(e) => setFormState({ ...formState, featured: e.target.checked })}
                  className="accent-[#FF4D00]"
                />
                <span className="font-mono text-[10px] tracking-telemetry uppercase text-titanium">
                  Feature on Home Editorial Grid
                </span>
              </label>

              <div className="pt-4 hairline-t flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2.5 hairline-border font-mono text-[10px] uppercase text-steel hover:text-titanium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProduct}
                  className="px-6 py-2.5 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[10px] font-semibold uppercase disabled:opacity-40"
                >
                  {savingProduct ? 'Saving…' : editingId ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDeleteTarget(null)}
            className="fixed inset-0 z-[920] bg-obsidian/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-graphite hairline-border-strong p-6 space-y-4 shadow-hud"
            >
              <div className="font-mono text-[10px] tracking-telemetry uppercase text-red-400">
                Confirm Deletion
              </div>
              <h3 className="font-display text-xl text-titanium">
                Delete {deleteTarget.name}?
              </h3>
              <p className="text-xs text-steel leading-relaxed">
                This permanently removes <span className="font-mono text-titanium">{deleteTarget.sku}</span>{' '}
                from the catalog and clears it from member wishlists.
              </p>
              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  className="px-4 py-2.5 hairline-border font-mono text-[10px] uppercase text-titanium"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="px-5 py-2.5 bg-red-500 hover:bg-red-400 text-obsidian font-mono text-[10px] font-semibold uppercase"
                >
                  Delete SKU
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
