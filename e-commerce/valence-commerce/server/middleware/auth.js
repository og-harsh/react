import jwt from 'jsonwebtoken';
import { readDB } from '../utils/db.js';
import { sanitizeUser } from '../utils/validators.js';
import { ApiError } from './errorHandler.js';

export function getJwtSecret() {
  return process.env.JWT_SECRET || 'valence_dev_industrial_secret_change_in_prod_2026';
}

export function signToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role,
    },
    getJwtSecret(),
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

function extractBearerToken(req) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return null;
  }
  return header.slice(7).trim() || null;
}

export async function authenticate(req, _res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      return next(new ApiError(401, 'Authentication required. Please provide a Bearer token.'));
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const db = await readDB();
    const user = db.users.find((u) => u.id === decoded.sub);
    if (!user) {
      return next(new ApiError(401, 'Account associated with this token no longer exists.'));
    }

    req.user = sanitizeUser(user);
    req.userRecord = user;
    return next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return next(new ApiError(401, 'Session expired. Please sign in again.'));
    }
    return next(new ApiError(401, 'Invalid authentication token.'));
  }
}

export async function optionalAuth(req, _res, next) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      req.user = null;
      return next();
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const db = await readDB();
    const user = db.users.find((u) => u.id === decoded.sub);
    req.user = user ? sanitizeUser(user) : null;
    req.userRecord = user || null;
    return next();
  } catch {
    req.user = null;
    return next();
  }
}

export function requireAdmin(req, _res, next) {
  if (!req.user) {
    return next(new ApiError(401, 'Authentication required.'));
  }
  if (req.user.role !== 'admin') {
    return next(new ApiError(403, 'Forbidden. Administrator clearance required.'));
  }
  return next();
}
