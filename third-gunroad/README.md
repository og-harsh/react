# VELORA® — Contemporary Fashion E-Commerce Storefront
### A flagship digital product by KALPA LABS

**“Wear your own story.”**  
VELORA® is a responsive, multi-page contemporary fashion storefront combining Mediterranean warmth, editorial magazine art direction, expressive typography, and working React e-commerce functionality.

---

## Features & Pages

Built with **React 19, Vite, Tailwind CSS, React Router DOM, GSAP + ScrollTrigger, and Lucide React**:

1. **Homepage (`/`)** — Asymmetric editorial hero, manifesto ribbon, 3 art-directed style chapters, 8-product featured grid with hover alternate imagery, full-width Colour Theory campaign, brand story spread, journal teaser, newsletter & footer.
2. **Shop (`/shop`)** — Search, category filters, price tier brackets, New Arrivals toggle, sorting (featured, newest, price asc/desc), grid/list layout toggle, responsive mobile filter drawer.
3. **Collections (`/collections`)** — Magazine-style editorial directory of 4 signature collections.
4. **Collection Detail (`/collections/:slug`)** — Dynamic route with collection-specific colour identity, category filters, sorting, and cross-linked collections.
5. **Product Details (`/product/:slug`)** — Multi-thumbnail gallery with zoom lightbox, colour & size pickers, Size Guide modal, quantity selector, delivery notes, accordions, Add to Bag, Wishlist, and related products.
6. **Shopping Bag (`/cart`)** — Persistent `localStorage` cart, dynamic totals, complimentary shipping progress bar, demo promo codes (`VELORA10`, `SUMMER20`, `SHIPFREE`), and simulated demo checkout modal.
7. **Wishlist (`/wishlist`)** — Persistent `localStorage` saved items with Move to Bag & Remove actions.
8. **About (`/about`)** — Brand narrative, three philosophy pillars, design approach, honest sustainability template section, and manifesto.
9. **Journal (`/journal`)** — Fashion editorial magazine with an interactive full-article reader modal.
10. **Contact (`/contact`)** — Client-side validated contact form (demo mode, no external email sent), placeholder contact details, and interactive FAQ accordion.

Bonus global utilities:
- Instant full-screen Search modal (products + journal)
- Live currency switcher (`USD $`, `EUR €`, `INR ₹`)
- Quick View modal on every product card
- Account preference slide-over drawer
- Toast notifications
- Respects `prefers-reduced-motion`

---

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Customization Guide

| What to Customize | File Location |
|---|---|
| Colour palette & fonts | `tailwind.config.js` and `src/styles/index.css` |
| Products, pricing, sizes, colours | `src/data/products.js` |
| Collections & homepage categories | `src/data/collections.js` |
| Journal essays | `src/data/articles.js` |
| Currencies & demo promo codes | `src/utils/format.js` |
| Images | `public/images/` |

---

## Demo Notice

VELORA® is a fictional brand concept created as a commercial frontend template by **KALPA LABS**. Checkout, promo codes, account sign-in, newsletter signup, and contact submissions operate solely in the browser for demonstration purposes and do not process real payments or transmit external emails.

© 2027 VELORA®. All rights reserved.
