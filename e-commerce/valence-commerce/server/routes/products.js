import { Router } from 'express';
import crypto from 'crypto';
import { readDB, updateDB } from '../utils/db.js';
import { CATEGORIES, computeRatingStats } from '../utils/validators.js';
import { authenticate } from '../middleware/auth.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

// GET /api/products
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const db = await readDB();
    const {
      category,
      search,
      sort = 'featured',
      minPrice,
      maxPrice,
      inStock,
      featured,
    } = req.query;

    let products = [...db.products];

    if (category && String(category).toLowerCase() !== 'all') {
      const targetCat = String(category).trim().toLowerCase();
      products = products.filter((p) => p.category.toLowerCase() === targetCat);
    }

    if (featured === 'true' || featured === '1') {
      products = products.filter((p) => Boolean(p.featured));
    }

    if (inStock === 'true' || inStock === '1') {
      products = products.filter((p) => Number(p.stock) > 0);
    }

    if (minPrice !== undefined && minPrice !== '') {
      const min = Number(minPrice);
      if (Number.isNaN(min) || min < 0) {
        throw new ApiError(400, 'Invalid minPrice filter value.');
      }
      products = products.filter((p) => Number(p.priceUSD) >= min);
    }

    if (maxPrice !== undefined && maxPrice !== '') {
      const max = Number(maxPrice);
      if (Number.isNaN(max) || max < 0) {
        throw new ApiError(400, 'Invalid maxPrice filter value.');
      }
      products = products.filter((p) => Number(p.priceUSD) <= max);
    }

    if (search && String(search).trim()) {
      const q = String(search).trim().toLowerCase();
      products = products.filter((p) => {
        const specValues = p.specs ? Object.values(p.specs).join(' ') : '';
        const haystack = [
          p.name,
          p.tagline,
          p.sku,
          p.category,
          p.badge || '',
          p.description,
          specValues,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
    }

    switch (String(sort).toLowerCase()) {
      case 'price-asc':
        products.sort((a, b) => a.priceUSD - b.priceUSD);
        break;
      case 'price-desc':
        products.sort((a, b) => b.priceUSD - a.priceUSD);
        break;
      case 'rating':
        products.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'featured':
      default:
        products.sort(
          (a, b) =>
            Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
            a.sku.localeCompare(b.sku)
        );
        break;
    }

    const prices = db.products.map((p) => p.priceUSD);
    res.json({
      success: true,
      total: products.length,
      products,
      filters: {
        categories: CATEGORIES,
        priceRange: {
          min: prices.length ? Math.min(...prices) : 0,
          max: prices.length ? Math.max(...prices) : 0,
        },
      },
    });
  })
);

// GET /api/products/:slug
router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const db = await readDB();
    const { slug } = req.params;

    const product = db.products.find((p) => p.slug === slug || p.id === slug);
    if (!product) {
      throw new ApiError(404, `Product "${slug}" not found.`);
    }

    const sameCategory = db.products.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const otherFeatured = db.products.filter(
      (p) => p.id !== product.id && p.category !== product.category && p.featured
    );
    const relatedProducts = [...sameCategory, ...otherFeatured].slice(0, 4);

    res.json({
      success: true,
      product,
      relatedProducts,
    });
  })
);

// POST /api/products/:id/reviews
router.post(
  '/:id/reviews',
  authenticate,
  asyncHandler(async (req, res) => {
    const productKey = req.params.id;
    const rating = Number(req.body?.rating);
    const title = String(req.body?.title || '').trim();
    const comment = String(req.body?.comment || '').trim();

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new ApiError(400, 'Rating must be an integer between 1 and 5.');
    }
    if (comment.length < 5 || comment.length > 1200) {
      throw new ApiError(400, 'Review comment must be between 5 and 1200 characters.');
    }

    const result = await updateDB((db) => {
      const product = db.products.find((p) => p.id === productKey || p.slug === productKey);
      if (!product) {
        throw new ApiError(404, `Product "${productKey}" not found.`);
      }

      if (!Array.isArray(product.reviews)) {
        product.reviews = [];
      }

      const verifiedPurchase = db.orders.some(
        (order) =>
          order.userId === req.user.id &&
          order.items.some((item) => item.productId === product.id)
      );

      const newReview = {
        id: `rev-${crypto.randomUUID().slice(0, 8)}`,
        userId: req.user.id,
        author: req.user.name,
        roleLabel: req.user.role === 'admin' ? 'VALENCE Lab' : verifiedPurchase ? 'Verified Owner' : 'Member',
        rating,
        title: title || 'Field Report',
        comment,
        verifiedPurchase,
        createdAt: new Date().toISOString(),
      };

      product.reviews.unshift(newReview);
      const stats = computeRatingStats(product.reviews);
      product.rating = stats.rating;
      product.reviewCount = stats.reviewCount;

      return { review: newReview, product };
    });

    res.status(201).json({
      success: true,
      review: result.review,
      rating: result.product.rating,
      reviewCount: result.product.reviewCount,
      product: result.product,
    });
  })
);

export default router;
