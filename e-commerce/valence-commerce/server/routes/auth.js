import { Router } from 'express';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { readDB, updateDB } from '../utils/db.js';
import { isValidEmail, sanitizeUser } from '../utils/validators.js';
import { authenticate, signToken } from '../middleware/auth.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// POST /api/auth/register
router.post(
  '/register',
  asyncHandler(async (req, res) => {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!name || name.length < 2) {
      throw new ApiError(400, 'Full name must be at least 2 characters.');
    }
    if (!isValidEmail(email)) {
      throw new ApiError(400, 'Please provide a valid email address.');
    }
    if (password.length < 6) {
      throw new ApiError(400, 'Password must be at least 6 characters.');
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = await updateDB((db) => {
      const existing = db.users.find((u) => u.email.toLowerCase() === email);
      if (existing) {
        throw new ApiError(409, 'An account with this email already exists.');
      }

      const user = {
        id: `usr-${crypto.randomUUID().slice(0, 8)}`,
        name,
        email,
        passwordHash,
        role: 'customer',
        memberTier: 'STANDARD',
        wishlist: [],
        createdAt: new Date().toISOString(),
      };

      db.users.push(user);
      return user;
    });

    const token = signToken(newUser);
    res.status(201).json({
      success: true,
      token,
      user: sanitizeUser(newUser),
    });
  })
);

// POST /api/auth/login
router.post(
  '/login',
  asyncHandler(async (req, res) => {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!email || !password) {
      throw new ApiError(400, 'Email and password are required.');
    }

    const db = await readDB();
    const user = db.users.find((u) => u.email.toLowerCase() === email);
    if (!user) {
      throw new ApiError(401, 'Invalid email or password.');
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      throw new ApiError(401, 'Invalid email or password.');
    }

    const token = signToken(user);
    res.json({
      success: true,
      token,
      user: sanitizeUser(user),
    });
  })
);

// GET /api/auth/me
router.get(
  '/me',
  authenticate,
  asyncHandler(async (req, res) => {
    const db = await readDB();
    const orderCount = db.orders.filter((o) => o.userId === req.user.id).length;
    res.json({
      success: true,
      user: {
        ...req.user,
        orderCount,
        wishlistCount: Array.isArray(req.user.wishlist) ? req.user.wishlist.length : 0,
      },
    });
  })
);

export default router;
