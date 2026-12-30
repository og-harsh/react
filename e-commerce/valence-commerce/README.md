# VALENCE® — Precision Industrial Hardware

Full-stack, multi-page industrial electronics e-commerce platform built with a zero-friction Express.js REST API and an Awwwards-grade React + Three.js + GSAP + Lenis storefront.

---

## Architecture Overview

```text
valence-commerce/
├── package.json                 # npm workspaces + concurrently dev orchestrator
├── LICENSE.txt                  # Kalpa Labs commercial distribution license
├── server/                      # Node.js + Express.js (ES Modules) REST API
│   ├── server.js                # Express bootstrap, Helmet, CORS, routes, error handler
│   ├── .env.example             # Environment variable template
│   ├── data/db.json             # Auto-seeded atomic JSON persistent database
│   ├── middleware/
│   │   ├── auth.js              # JWT authenticate, optionalAuth, requireAdmin
│   │   └── errorHandler.js      # asyncHandler, ApiError, centralized JSON errors
│   ├── routes/
│   │   ├── health.js            # GET /api/health
│   │   ├── auth.js              # POST register/login, GET /me
│   │   ├── products.js          # Catalog filters, slug detail, reviews
│   │   ├── promo.js             # POST /api/promo/validate
│   │   ├── orders.js            # Create (guest/auth), /my, /:id lookup
│   │   ├── wishlist.js          # GET & POST /toggle
│   │   └── admin.js             # Analytics, order status cycle, product CRUD
│   └── utils/
│       ├── db.js                # Serialized lock + atomic temp-file/rename JSON store
│       ├── seedData.js          # 12 products, 2 users, 3 orders, 3 promo codes
│       ├── seedCli.js           # CLI helper (`npm run seed -- --force`)
│       └── validators.js        # Pricing, promo, slug, order ID, rating helpers
└── client/                      # Vite + React + Tailwind CSS storefront
    ├── vite.config.js           # `/api` proxy -> http://localhost:5000
    ├── tailwind.config.js       # Industrial Luxury palette & typography tokens
    └── src/
        ├── styles/index.css     # Tokens, film grain, hairlines, blueprint grid, @media print
        ├── services/api.js      # Centralized Bearer-token fetch client
        ├── utils/format.js      # USD/INR conversion & formatting, date helpers
        ├── data/editorialData.js# Journal essays, X-ray hotspots, lab timeline/materials
        ├── context/             # Auth, Cart, Compare, Currency, Toast providers
        ├── components/          # Preloader, CustomCursor, Navbar, CommandPalette,
        │                        # CartDrawer, CompareBar, HeroHardware3D, ProductCard,
        │                        # RouteGuards, MagneticButton, ToastViewport, Footer
        └── pages/               # Home, Shop, ProductDetail, Compare, About, Journal,
                                 # Cart, Checkout, Auth, Account, Admin, NotFound
```

---

## Key Features

- **Zero-Friction Persistence** — Runs out of the box with no external MongoDB or native SQLite builds. Atomic writes via unique temp file + `fsync` + retry `rename` prevent corruption on Windows/macOS/Linux.
- **Immersive Storefront UX** — Session-scoped industrial `Preloader`, desktop fine-pointer `CustomCursor`, `Cmd/Ctrl + K` live `CommandPalette`, `ReactLenis` smooth scrolling synced with GSAP `ScrollTrigger`, and an interactive Three.js WebGL centerpiece (`HeroHardware3D`) with clean GPU resource disposal and `prefers-reduced-motion` guards.
- **Flagship Product Engineering** — Interactive `VL-01` X-Ray hotspots on Home, **X-Ray Blueprint Mode** CAD overlay on Product Detail, Grid vs **Technical Spec Sheet View** in `/shop`, finish-driven SKU & price deltas, live stock telemetry bars, side-by-side `/compare` matrix (up to 3 units with difference highlighting), and verified owner reviews with rating recalculation.
- **Full Transactional Flow** — Persisted Cart with Valence Care+ 2-year warranty toggle, live promo validation (`POST /api/promo/validate`), 3-step Checkout (Shipping → Delivery Tier [Standard Free / Priority Air Express] → Sandbox Payment), atomic stock decrement, unique `VL-YYYY-XXXX` receipts, and print-clean invoice view (`window.print()`).
- **Role-Based Dashboards** — Protected `/account` portal (5-stage order fulfillment timeline, Wishlist move-to-cart, Profile) and Admin-only `/admin` Mission Control (4 KPI cards, interactive SVG 7-day sales sparkline, SVG revenue-by-category chart, full product CRUD modals, and live order stage cycling).
- **Global Currency Switch** — Instant `USD ($)` / `INR (₹)` conversion persisted across sessions.

---

## Quick Start

**Requirements:** Node.js `>= 18` (tested on Node `v25.3.0`, npm `11.6.2`).

```bash
cd valence-commerce
npm install
npm run dev
```

| Service | URL |
|---|---|
| Frontend Storefront | `http://localhost:5173` |
| Backend REST API | `http://localhost:5000` |
| Health Telemetry | `http://localhost:5000/api/health` |

### Useful Scripts
```bash
npm run dev           # Run backend + frontend concurrently
npm run dev:server    # Run Express API only (node --watch)
npm run dev:client    # Run Vite dev server only
npm run build         # Production build of client/ -> client/dist/
npm run preview       # Preview production client build locally
npm run seed          # Ensure db.json exists (append `-- --force` to reset seed data)
```

---

## Demo Credentials & Promo Codes

### Accounts (Quick-fill buttons available on `/auth`)
| Role | Email | Password |
|---|---|---|
| **Admin** | `admin@valence.tech` | `Admin@123` |
| **Customer** | `alex@valence.tech` | `User@123` |

### Promo Codes
| Code | Effect | Rule |
|---|---|---|
| `VALENCE10` | 10% off order subtotal | Any order |
| `LAUNCH20` | 20% off order subtotal | Subtotal strictly above `$300` |
| `FREESHIP` | Waives `$25` express air shipping | Any order on Express tier |

---

## REST API Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Operational status & DB entity counts |
| `POST` | `/api/auth/register` | Public | Register customer account (returns JWT) |
| `POST` | `/api/auth/login` | Public | Authenticate user (returns JWT) |
| `GET` | `/api/auth/me` | Bearer | Current user profile & counts |
| `GET` | `/api/products` | Public | Filter (`category`, `search`, `sort`, `minPrice`, `maxPrice`, `inStock`, `featured`) |
| `GET` | `/api/products/:slug` | Public | Single product detail + `relatedProducts` |
| `POST` | `/api/products/:id/reviews` | Bearer | Publish review & recalculate average rating |
| `POST` | `/api/promo/validate` | Public | Validate promo code & compute discount |
| `POST` | `/api/orders` | Optional | Create order (`deliveryTier`, server pricing, atomic stock decrement) |
| `GET` | `/api/orders/my` | Bearer | Authenticated user's order history |
| `GET` | `/api/orders/:id` | Optional | Retrieve order receipt by `VL-YYYY-XXXX` |
| `GET` | `/api/wishlist` | Bearer | Fetch hydrated wishlist products |
| `POST` | `/api/wishlist/toggle` | Bearer | Add/remove product from wishlist |
| `GET` | `/api/admin/analytics` | Admin | KPI metrics, category revenue, 7-day sales array, low-stock alerts |
| `GET` | `/api/admin/orders` | Admin | List/filter all orders |
| `PATCH` | `/api/admin/orders/:id/status` | Admin | Update or cycle fulfillment stage |
| `POST` | `/api/admin/products` | Admin | Create new hardware SKU |
| `PUT` | `/api/admin/products/:id` | Admin | Update hardware SKU |
| `DELETE` | `/api/admin/products/:id` | Admin | Delete SKU & prune wishlists |

---

## Deployment Guide

### Backend (`server/`) → Render / Railway
1. Create a new Web Service pointing to root directory `valence-commerce/server` (or repository root with build/start commands scoped to `server`).
2. **Build Command:** `npm install`
3. **Start Command:** `npm start`
4. Set environment variables:
   - `NODE_ENV=production`
   - `PORT=5000` (or provider default)
   - `JWT_SECRET=<generate a 64+ character random secret>`
   - `JWT_EXPIRES_IN=7d`
   - `CLIENT_URL=https://your-valence-storefront.vercel.app`
5. *(Recommended for persistent production writes)* Attach a persistent disk mounted at `/app/server/data` or swap `server/utils/db.js` for Postgres/MongoDB.

### Frontend (`client/`) → Vercel
1. Import repository in Vercel and set **Root Directory** to `valence-commerce/client`.
2. **Build Command:** `npm run build`
3. **Output Directory:** `dist`
4. Set environment variable:
   - `VITE_API_URL=https://your-valence-api.onrender.com/api`
5. Add a `vercel.json` SPA rewrite in `client/` so deep links resolve to `/index.html`:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

---

## License

Commercial software distribution licensed by **Kalpa Labs**. See [LICENSE.txt](./LICENSE.txt) for terms.
