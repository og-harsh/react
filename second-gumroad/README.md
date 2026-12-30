# AURORA® — Creative Technology Studio

> *Beyond the ordinary. Into the extraordinary.*  
> Crafted by **KALPA LABS**.

An art-directed, dark-minimalist creative technology landing page built with React, Vite, Tailwind CSS, GSAP ScrollTrigger, and a lightweight studio-lit Three.js WebGL sculpture.

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **GSAP + ScrollTrigger** for editorial motion choreography
- **Three.js** for the interactive translucent glass & brushed-chrome Hero sculpture
- **Canvas 2D** 3D-projected parametric ribbon sculpture for the Creative Statement section
- **Lucide React** icons
- **Google Fonts**: `Space Grotesk`, `Cormorant Garamond`, `Inter`

## Features

- All 10 editorial sections in sequence: Navigation, Hero, Studio Philosophy, Services, Selected Work, Approach Timeline, Creative Statement, Insights Journal, Final CTA, and Multi-column Footer.
- Synchronized curtain Preloader & fine-pointer Custom Cursor (automatically respects `prefers-reduced-motion`).
- Interactive overlays: Service Detail Drawer, Case Study Modal with next-project traversal, full-length Journal Reader Modal, validated Project Inquiry Drawer, and Legal Policy Modal.
- Bespoke high-resolution studio artwork bundled cleanly from `src/assets/images/` via the centralized `src/data/media.js` registry.

## Getting Started

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
├── assets/
│   ├── images/
│   └── icons/
├── components/
├── sections/
├── hooks/
├── data/
├── animations/
├── styles/
├── App.jsx
└── main.jsx
```
