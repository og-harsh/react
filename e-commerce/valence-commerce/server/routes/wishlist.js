import { Router } from 'express';
import { readDB, updateDB } from '../utils/db.js';
import { authenticate } from '../middleware/auth.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// GET /api/wishlist
router.get(
  '/',
  authenticate,
  asyncHandler(async (req, res) => {
    const db = await readDB();
    const user = db.users.find((u) => u.id === req.user.id);
    const wishlistIds = Array.isArray(user?.wishlist) ? user.wishlist : [];
    const products = wishlistIds
      .map((id) => db.products.find((p) => p.id === id))
      .filter(Boolean);

    res.json({
      success: true,
      wishlistIds: products.map((p) => p.id),
      products,
    });
  })
);

// POST /api/wishlist/toggle
router.post(
  '/toggle',
  authenticate,
  asyncHandler(async (req, res) => {
    const productKey = String(req.body?.productId || '').trim();
    if (!productKey) {
      throw new ApiError(400, 'productId is required.');
    }

    const result = await updateDB((db) => {
      const product = db.products.find((p) => p.id === productKey || p.slug === productKey);
      if (!product) {
        throw new ApiError(404, `Product "${productKey}" not found.`);
      }

      const user = db.users.find((u) => u.id === req.user.id);
      if (!user) {
        throw new ApiError(404, 'User not found.');
      }

      if (!Array.isArray(user.wishlist)) {
        user.wishlist = [];
      }

      const idx = user.wishlist.indexOf(product.id);
      let action;
      if (idx === -1) {
        user.wishlist.push(product.id);
        action = 'added';
      } else {
        user.wishlist.splice(idx, 1);
        action = 'removed';
      }

      const products = user.wishlist
        .map((id) => db.products.find((p) => p.id === id))
        .filter(Boolean);

      return {
        action,
        productId: product.id,
        wishlistIds: products.map((p) => p.id),
        products,
      };
    });

    res.json({
      success: true,
      ...result,
    });
  })
);

export default router;
