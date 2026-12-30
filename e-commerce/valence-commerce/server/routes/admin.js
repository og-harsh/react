import { Router } from 'express';
import crypto from 'crypto';
import { readDB, updateDB } from '../utils/db.js';
import {
  CATEGORIES,
  ORDER_STATUSES,
  ORDER_STATUS_META,
  roundMoney,
  slugify,
} from '../utils/validators.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// All admin routes require valid JWT + admin role
router.use(authenticate, requireAdmin);

// GET /api/admin/analytics
router.get(
  '/analytics',
  asyncHandler(async (_req, res) => {
    const db = await readDB();
    const orders = db.orders || [];
    const products = db.products || [];

    const totalOrders = orders.length;
    const totalRevenue = roundMoney(
      orders.reduce((sum, o) => sum + Number(o.pricing?.totalUSD || 0), 0)
    );
    const avgOrderValue = totalOrders > 0 ? roundMoney(totalRevenue / totalOrders) : 0;

    const lowStockThreshold = 10;
    const lowStockProducts = products
      .filter((p) => Number(p.stock) <= lowStockThreshold)
      .map((p) => ({ id: p.id, sku: p.sku, name: p.name, category: p.category, stock: p.stock }));

    // Revenue by category across order items
    const categoryTotals = new Map(CATEGORIES.map((cat) => [cat, { category: cat, revenue: 0, units: 0 }]));
    let totalItemRevenue = 0;

    for (const order of orders) {
      for (const item of order.items || []) {
        const cat = item.category || 'Other';
        if (!categoryTotals.has(cat)) {
          categoryTotals.set(cat, { category: cat, revenue: 0, units: 0 });
        }
        const entry = categoryTotals.get(cat);
        const lineRev = Number(item.lineTotalUSD || item.unitPriceUSD * item.quantity || 0);
        entry.revenue = roundMoney(entry.revenue + lineRev);
        entry.units += Number(item.quantity || 0);
        totalItemRevenue = roundMoney(totalItemRevenue + lineRev);
      }
    }

    const revenueByCategory = Array.from(categoryTotals.values()).map((entry) => ({
      ...entry,
      percentage: totalItemRevenue > 0 ? Math.round((entry.revenue / totalItemRevenue) * 100) : 0,
    }));

    // Recent 7-day sales series (ending today)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const salesBuckets = new Map();
    const dayFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });
    const recentSales = [];

    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const bucket = { date: key, label: dayFormatter.format(d), revenue: 0, orders: 0 };
      salesBuckets.set(key, bucket);
      recentSales.push(bucket);
    }

    for (const order of orders) {
      const key = String(order.createdAt || '').slice(0, 10);
      const bucket = salesBuckets.get(key);
      if (bucket) {
        bucket.revenue = roundMoney(bucket.revenue + Number(order.pricing?.totalUSD || 0));
        bucket.orders += 1;
      }
    }

    const ordersByStatus = ORDER_STATUSES.reduce((acc, status) => {
      acc[status] = orders.filter((o) => o.status === status).length;
      return acc;
    }, {});

    res.json({
      success: true,
      analytics: {
        totalRevenue,
        totalOrders,
        avgOrderValue,
        lowStockCount: lowStockProducts.length,
        lowStockThreshold,
        lowStockProducts,
        totalProducts: products.length,
        totalCustomers: db.users.filter((u) => u.role === 'customer').length,
        revenueByCategory,
        recentSales,
        ordersByStatus,
      },
    });
  })
);

// GET /api/admin/orders
router.get(
  '/orders',
  asyncHandler(async (req, res) => {
    const db = await readDB();
    const { status, search } = req.query;

    let orders = [...(db.orders || [])].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    if (status && String(status).toLowerCase() !== 'all') {
      const target = String(status).trim().toLowerCase();
      orders = orders.filter((o) => o.status.toLowerCase() === target);
    }

    if (search && String(search).trim()) {
      const q = String(search).trim().toLowerCase();
      orders = orders.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          (o.customer?.name || '').toLowerCase().includes(q) ||
          (o.customer?.email || '').toLowerCase().includes(q) ||
          (o.trackingNumber || '').toLowerCase().includes(q)
      );
    }

    res.json({
      success: true,
      total: orders.length,
      statuses: ORDER_STATUSES,
      orders,
    });
  })
);

// PATCH /api/admin/orders/:id/status
router.patch(
  '/orders/:id/status',
  asyncHandler(async (req, res) => {
    const orderId = String(req.params.id || '').trim().toUpperCase();
    const requestedStatus = req.body?.status ? String(req.body.status).trim() : null;
    const customNote = req.body?.note ? String(req.body.note).trim() : null;
    const customLocation = req.body?.location ? String(req.body.location).trim() : null;

    if (requestedStatus && !ORDER_STATUSES.includes(requestedStatus)) {
      throw new ApiError(
        400,
        `Invalid order status "${requestedStatus}". Allowed: ${ORDER_STATUSES.join(', ')}.`
      );
    }

    const updatedOrder = await updateDB((db) => {
      const order = db.orders.find((o) => o.id.toUpperCase() === orderId);
      if (!order) {
        throw new ApiError(404, `Order "${req.params.id}" not found.`);
      }

      let nextStatus = requestedStatus;
      if (!nextStatus) {
        const currentIdx = ORDER_STATUSES.indexOf(order.status);
        nextStatus = ORDER_STATUSES[Math.min(currentIdx + 1, ORDER_STATUSES.length - 1)];
      }

      const nowIso = new Date().toISOString();
      const meta = ORDER_STATUS_META[nextStatus] || {
        location: 'VALENCE Operations Center',
        note: `Status transitioned to ${nextStatus}.`,
      };

      order.status = nextStatus;
      order.updatedAt = nowIso;
      if (!Array.isArray(order.trackingHistory)) {
        order.trackingHistory = [];
      }

      const lastEntry = order.trackingHistory[order.trackingHistory.length - 1];
      if (!lastEntry || lastEntry.status !== nextStatus || customNote) {
        order.trackingHistory.push({
          status: nextStatus,
          timestamp: nowIso,
          location: customLocation || meta.location,
          note: customNote || meta.note,
        });
      }

      return order;
    });

    res.json({
      success: true,
      order: updatedOrder,
    });
  })
);

// POST /api/admin/products
router.post(
  '/products',
  asyncHandler(async (req, res) => {
    const body = req.body || {};
    const name = String(body.name || '').trim();
    const category = String(body.category || '').trim();
    const priceUSD = Number(body.priceUSD);

    if (!name) {
      throw new ApiError(400, 'Product name is required.');
    }
    if (!CATEGORIES.includes(category)) {
      throw new ApiError(400, `Category must be one of: ${CATEGORIES.join(', ')}.`);
    }
    if (Number.isNaN(priceUSD) || priceUSD <= 0) {
      throw new ApiError(400, 'priceUSD must be a positive number.');
    }

    const created = await updateDB((db) => {
      const baseSlug = slugify(body.slug || name);
      if (db.products.some((p) => p.slug === baseSlug)) {
        throw new ApiError(409, `A product with slug "${baseSlug}" already exists.`);
      }

      const nextNum = db.products.length + 1;
      const sku = String(body.sku || `VL-${String(nextNum).padStart(2, '0')}`).toUpperCase();
      if (db.products.some((p) => p.sku === sku)) {
        throw new ApiError(409, `A product with SKU "${sku}" already exists.`);
      }

      const newProduct = {
        id: `prod-${crypto.randomUUID().slice(0, 8)}`,
        slug: baseSlug,
        sku,
        name,
        tagline: String(body.tagline || 'Precision engineered hardware instrument.').trim(),
        category,
        priceUSD: roundMoney(priceUSD),
        compareAtPriceUSD:
          body.compareAtPriceUSD !== undefined && body.compareAtPriceUSD !== null && body.compareAtPriceUSD !== ''
            ? roundMoney(Number(body.compareAtPriceUSD))
            : null,
        badge: body.badge || null,
        stock: Number.isInteger(Number(body.stock)) && Number(body.stock) >= 0 ? Number(body.stock) : 20,
        rating: 0,
        reviewCount: 0,
        featured: Boolean(body.featured),
        finishes:
          Array.isArray(body.finishes) && body.finishes.length
            ? body.finishes
            : [
                {
                  name: 'Obsidian Matte',
                  hex: '#141416',
                  priceDelta: 0,
                  skuSuffix: '-OBS',
                },
              ],
        images: Array.isArray(body.images) ? body.images.filter(Boolean) : [],
        specs: body.specs && typeof body.specs === 'object' ? body.specs : {},
        telemetryHighlights: Array.isArray(body.telemetryHighlights)
          ? body.telemetryHighlights.slice(0, 3)
          : [
              { value: 'CNC', label: 'Chassis' },
              { value: '2YR', label: 'Warranty' },
              { value: 'PRO', label: 'Grade' },
            ],
        description: String(body.description || '').trim(),
        inTheBox: Array.isArray(body.inTheBox) ? body.inTheBox : [],
        reviews: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      db.products.push(newProduct);
      return newProduct;
    });

    res.status(201).json({
      success: true,
      product: created,
    });
  })
);

// PUT /api/admin/products/:id
router.put(
  '/products/:id',
  asyncHandler(async (req, res) => {
    const productId = req.params.id;
    const body = req.body || {};

    const updated = await updateDB((db) => {
      const idx = db.products.findIndex((p) => p.id === productId || p.slug === productId);
      if (idx === -1) {
        throw new ApiError(404, `Product "${productId}" not found.`);
      }

      const existing = db.products[idx];

      if (body.category !== undefined && !CATEGORIES.includes(body.category)) {
        throw new ApiError(400, `Category must be one of: ${CATEGORIES.join(', ')}.`);
      }
      if (body.priceUSD !== undefined && (Number.isNaN(Number(body.priceUSD)) || Number(body.priceUSD) <= 0)) {
        throw new ApiError(400, 'priceUSD must be a positive number.');
      }
      if (body.stock !== undefined && (!Number.isInteger(Number(body.stock)) || Number(body.stock) < 0)) {
        throw new ApiError(400, 'stock must be a non-negative integer.');
      }

      const nextSlug = body.slug ? slugify(body.slug) : existing.slug;
      if (nextSlug !== existing.slug && db.products.some((p) => p.slug === nextSlug)) {
        throw new ApiError(409, `Slug "${nextSlug}" is already in use.`);
      }

      const nextSku = body.sku ? String(body.sku).toUpperCase() : existing.sku;
      if (nextSku !== existing.sku && db.products.some((p) => p.sku === nextSku)) {
        throw new ApiError(409, `SKU "${nextSku}" is already in use.`);
      }

      const merged = {
        ...existing,
        ...body,
        id: existing.id, // Immutable primary ID
        slug: nextSlug,
        sku: nextSku,
        priceUSD: body.priceUSD !== undefined ? roundMoney(Number(body.priceUSD)) : existing.priceUSD,
        compareAtPriceUSD:
          body.compareAtPriceUSD === '' || body.compareAtPriceUSD === null
            ? null
            : body.compareAtPriceUSD !== undefined
              ? roundMoney(Number(body.compareAtPriceUSD))
              : existing.compareAtPriceUSD,
        stock: body.stock !== undefined ? Number(body.stock) : existing.stock,
        reviews: Array.isArray(body.reviews) ? body.reviews : existing.reviews,
        rating: existing.rating,
        reviewCount: existing.reviewCount,
        updatedAt: new Date().toISOString(),
      };

      db.products[idx] = merged;
      return merged;
    });

    res.json({
      success: true,
      product: updated,
    });
  })
);

// DELETE /api/admin/products/:id
router.delete(
  '/products/:id',
  asyncHandler(async (req, res) => {
    const productId = req.params.id;

    const deleted = await updateDB((db) => {
      const idx = db.products.findIndex((p) => p.id === productId || p.slug === productId);
      if (idx === -1) {
        throw new ApiError(404, `Product "${productId}" not found.`);
      }

      const [removed] = db.products.splice(idx, 1);

      // Clean up dangling wishlist references across users
      for (const user of db.users) {
        if (Array.isArray(user.wishlist)) {
          user.wishlist = user.wishlist.filter((id) => id !== removed.id);
        }
      }

      return removed;
    });

    res.json({
      success: true,
      deletedId: deleted.id,
      sku: deleted.sku,
      name: deleted.name,
    });
  })
);

export default router;
