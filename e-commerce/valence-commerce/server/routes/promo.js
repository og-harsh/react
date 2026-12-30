import { Router } from 'express';
import { readDB } from '../utils/db.js';
import { EXPRESS_SHIPPING_USD, evaluatePromoCode } from '../utils/validators.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// POST /api/promo/validate
router.post(
  '/validate',
  asyncHandler(async (req, res) => {
    const code = String(req.body?.code || '').trim();
    const subtotalUSD = Number(req.body?.subtotalUSD ?? req.body?.subtotal ?? 0);
    const shippingUSD =
      req.body?.shippingUSD !== undefined ? Number(req.body.shippingUSD) : EXPRESS_SHIPPING_USD;

    if (!code) {
      throw new ApiError(400, 'Promo code is required.');
    }
    if (Number.isNaN(subtotalUSD) || subtotalUSD < 0) {
      throw new ApiError(400, 'Valid subtotal amount is required.');
    }

    const db = await readDB();
    const result = evaluatePromoCode(db.promoCodes, code, subtotalUSD, shippingUSD);

    if (!result.valid) {
      throw new ApiError(400, result.reason);
    }

    res.json({
      success: true,
      promo: result,
    });
  })
);

export default router;
