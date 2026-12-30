import { Router } from 'express';
import { readDB, updateDB } from '../utils/db.js';
import {
  EXPRESS_SHIPPING_USD,
  ORDER_STATUS_META,
  WARRANTY_RATE,
  evaluatePromoCode,
  generateOrderId,
  isValidEmail,
  roundMoney,
} from '../utils/validators.js';
import { authenticate, optionalAuth } from '../middleware/auth.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// POST /api/orders (Guest & Authenticated)
router.post(
  '/',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const {
      items,
      customer = {},
      shippingAddress = {},
      promoCode = '',
      deliveryTier = 'express',
      paymentMethod = 'card',
      notes = '',
    } = req.body || {};

    if (!Array.isArray(items) || items.length === 0) {
      throw new ApiError(400, 'Order must contain at least one item.');
    }

    const customerName = String(customer.name || req.user?.name || '').trim();
    const customerEmail = String(customer.email || req.user?.email || '').trim().toLowerCase();

    if (!customerName) {
      throw new ApiError(400, 'Recipient name is required.');
    }
    if (!isValidEmail(customerEmail)) {
      throw new ApiError(400, 'A valid contact email is required.');
    }

    const addressLine = String(shippingAddress.line1 || shippingAddress.address || '').trim();
    const city = String(shippingAddress.city || '').trim();
    const country = String(shippingAddress.country || '').trim();
    const postalCode = String(shippingAddress.postalCode || shippingAddress.zip || '').trim();

    if (!addressLine || !city || !country || !postalCode) {
      throw new ApiError(
        400,
        'Complete shipping address required (line1, city, postalCode, country).'
      );
    }

    const order = await updateDB((db) => {
      const normalizedItems = [];
      let itemsSubtotalUSD = 0;
      let warrantyTotalUSD = 0;

      // Aggregate requested quantity per product ID to prevent double-spend overselling
      const requestedQtyByProduct = new Map();

      for (const rawItem of items) {
        const productId = String(rawItem?.productId || rawItem?.id || '').trim();
        const quantity = Number(rawItem?.quantity);

        if (!productId) {
          throw new ApiError(400, 'Each order item must specify a productId.');
        }
        if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
          throw new ApiError(400, 'Item quantity must be an integer between 1 and 20.');
        }

        const product = db.products.find((p) => p.id === productId || p.slug === productId);
        if (!product) {
          throw new ApiError(404, `Product "${productId}" not found.`);
        }

        const nextTotalQty = (requestedQtyByProduct.get(product.id) || 0) + quantity;
        if (nextTotalQty > product.stock) {
          throw new ApiError(
            409,
            `Insufficient stock for ${product.name}. Available: ${product.stock}.`
          );
        }
        requestedQtyByProduct.set(product.id, nextTotalQty);

        const finishes = Array.isArray(product.finishes) ? product.finishes : [];
        let selectedFinish = finishes[0] || {
          name: 'Standard',
          hex: '#18181C',
          priceDelta: 0,
          skuSuffix: '',
        };

        if (rawItem.finishSkuSuffix || rawItem.finishName) {
          const matched = finishes.find(
            (f) =>
              (rawItem.finishSkuSuffix && f.skuSuffix === rawItem.finishSkuSuffix) ||
              (rawItem.finishName && f.name.toLowerCase() === String(rawItem.finishName).toLowerCase())
          );
          if (matched) {
            selectedFinish = matched;
          }
        }

        const unitPriceUSD = roundMoney(product.priceUSD + (selectedFinish.priceDelta || 0));
        const includeWarranty = Boolean(rawItem.includeWarranty);
        const unitWarrantyUSD = includeWarranty ? roundMoney(unitPriceUSD * WARRANTY_RATE) : 0;
        const lineSubtotalUSD = roundMoney(unitPriceUSD * quantity);
        const lineWarrantyUSD = roundMoney(unitWarrantyUSD * quantity);

        itemsSubtotalUSD = roundMoney(itemsSubtotalUSD + lineSubtotalUSD);
        warrantyTotalUSD = roundMoney(warrantyTotalUSD + lineWarrantyUSD);

        normalizedItems.push({
          productId: product.id,
          slug: product.slug,
          sku: `${product.sku}${selectedFinish.skuSuffix || ''}`,
          name: product.name,
          category: product.category,
          image: product.images?.[0] || '',
          finish: {
            name: selectedFinish.name,
            hex: selectedFinish.hex,
            skuSuffix: selectedFinish.skuSuffix || '',
          },
          quantity,
          unitPriceUSD,
          includeWarranty,
          warrantyUnitUSD: unitWarrantyUSD,
          lineTotalUSD: roundMoney(lineSubtotalUSD + lineWarrantyUSD),
        });
      }

      const subtotalUSD = roundMoney(itemsSubtotalUSD + warrantyTotalUSD);
      const normalizedTier = deliveryTier === 'standard' ? 'standard' : 'express';
      const shippingBaseUSD = normalizedTier === 'standard' ? 0 : EXPRESS_SHIPPING_USD;
      let shippingUSD = shippingBaseUSD;
      let discountUSD = 0;
      let shippingDiscountUSD = 0;
      let appliedPromo = null;

      if (promoCode && String(promoCode).trim()) {
        const promoEval = evaluatePromoCode(
          db.promoCodes,
          promoCode,
          subtotalUSD,
          shippingBaseUSD
        );
        if (!promoEval.valid) {
          throw new ApiError(400, promoEval.reason);
        }
        discountUSD = promoEval.discountUSD;
        shippingDiscountUSD = promoEval.shippingDiscountUSD;
        shippingUSD = promoEval.shippingUSD;
        appliedPromo = {
          code: promoEval.code,
          label: promoEval.label,
          discountUSD: promoEval.discountUSD,
          shippingDiscountUSD: promoEval.shippingDiscountUSD,
        };
      }

      const totalUSD = roundMoney(Math.max(0, subtotalUSD - discountUSD + shippingUSD));
      const nowIso = new Date().toISOString();
      const orderId = generateOrderId(db.orders);

      // Decrement stock atomically
      for (const [productId, qty] of requestedQtyByProduct.entries()) {
        const prod = db.products.find((p) => p.id === productId);
        if (prod) {
          prod.stock = Math.max(0, prod.stock - qty);
        }
      }

      const newOrder = {
        id: orderId,
        userId: req.user?.id || null,
        guest: !req.user,
        customer: {
          name: customerName,
          email: customerEmail,
          phone: String(customer.phone || '').trim(),
        },
        shippingAddress: {
          line1: addressLine,
          line2: String(shippingAddress.line2 || '').trim(),
          city,
          state: String(shippingAddress.state || '').trim(),
          postalCode,
          country,
        },
        items: normalizedItems,
        pricing: {
          itemsSubtotalUSD,
          warrantyTotalUSD,
          subtotalUSD,
          shippingBaseUSD,
          shippingDiscountUSD,
          shippingUSD,
          discountUSD,
          totalUSD,
        },
        deliveryTier: normalizedTier,
        promo: appliedPromo,
        paymentMethod: String(paymentMethod || 'card'),
        paymentStatus: 'Authorized',
        status: 'Confirmed',
        trackingNumber: `VL-TRK-${orderId.slice(-4)}-${Math.floor(1000 + Math.random() * 9000)}`,
        estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        notes: String(notes || '').trim().slice(0, 500),
        trackingHistory: [
          {
            status: 'Confirmed',
            timestamp: nowIso,
            location: ORDER_STATUS_META.Confirmed.location,
            note: ORDER_STATUS_META.Confirmed.note,
          },
        ],
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      db.orders.unshift(newOrder);
      return newOrder;
    });

    res.status(201).json({
      success: true,
      order,
    });
  })
);

// GET /api/orders/my (Authenticated user's orders — placed before /:id)
router.get(
  '/my',
  authenticate,
  asyncHandler(async (req, res) => {
    const db = await readDB();
    const orders = db.orders
      .filter((o) => o.userId === req.user.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      total: orders.length,
      orders,
    });
  })
);

// GET /api/orders/:id
router.get(
  '/:id',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const db = await readDB();
    const orderId = String(req.params.id || '').trim().toUpperCase();
    const order = db.orders.find((o) => o.id.toUpperCase() === orderId);

    if (!order) {
      throw new ApiError(404, `Order "${req.params.id}" not found.`);
    }

    // If a different authenticated non-admin user requests another account's order, deny
    if (
      req.user &&
      req.user.role !== 'admin' &&
      order.userId &&
      order.userId !== req.user.id
    ) {
      throw new ApiError(403, 'You do not have permission to view this order.');
    }

    res.json({
      success: true,
      order,
    });
  })
);

export default router;
