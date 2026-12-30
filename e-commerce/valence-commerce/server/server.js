import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

import { initDB } from './utils/db.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

import healthRouter from './routes/health.js';
import authRouter from './routes/auth.js';
import productsRouter from './routes/products.js';
import promoRouter from './routes/promo.js';
import ordersRouter from './routes/orders.js';
import wishlistRouter from './routes/wishlist.js';
import adminRouter from './routes/admin.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

const normalizeOrigin = (url) => String(url || '').trim().replace(/\/+$/, '');

const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map(normalizeOrigin)
  .filter(Boolean);

const isDev = process.env.NODE_ENV !== 'production';

// Security & middleware stack
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin, Vite proxy, curl/health checks (no Origin header)
      if (!origin) {
        return callback(null, true);
      }
      const normalized = normalizeOrigin(origin);
      const isConfigured =
        allowedOrigins.includes('*') || allowedOrigins.includes(normalized);
      const isLocalDev =
        isDev &&
        (normalized.startsWith('http://localhost:') ||
          normalized.startsWith('http://127.0.0.1:'));

      if (isConfigured || isLocalDev) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/products', productsRouter);
app.use('/api/promo', promoRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/wishlist', wishlistRouter);
app.use('/api/admin', adminRouter);

// Root convenience endpoint
app.get('/', (_req, res) => {
  res.json({
    service: 'VALENCE® Precision Industrial Hardware API',
    docs: '/api/health',
    catalog: '/api/products',
  });
});

// 404 & centralized error handling
app.use(notFoundHandler);
app.use(errorHandler);

async function startServer() {
  try {
    const db = await initDB();
    app.listen(PORT, () => {
      console.log('────────────────────────────────────────────────────────');
      console.log(`  VALENCE® API ONLINE  →  http://localhost:${PORT}`);
      console.log(
        `  DATABASE SEEDED      →  ${db.products.length} products | ${db.users.length} users | ${db.orders.length} orders | ${db.promoCodes.length} promos`
      );
      console.log('────────────────────────────────────────────────────────');
    });
  } catch (err) {
    console.error('[VALENCE] Failed to bootstrap server:', err);
    process.exit(1);
  }
}

startServer();

export default app;
