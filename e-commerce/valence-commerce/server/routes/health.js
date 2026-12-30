import { Router } from 'express';
import { readDB, DB_PATH } from '../utils/db.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const db = await readDB();
    res.json({
      success: true,
      service: 'VALENCE® Precision Industrial Hardware API',
      status: 'operational',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
      environment: process.env.NODE_ENV || 'development',
      database: {
        engine: 'atomic-json-store',
        path: DB_PATH,
        products: db.products.length,
        users: db.users.length,
        orders: db.orders.length,
        promoCodes: db.promoCodes.length,
      },
    });
  })
);

export default router;
