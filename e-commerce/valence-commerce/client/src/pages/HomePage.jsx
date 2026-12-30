import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Crosshair, ScanLine, ChevronRight } from 'lucide-react';
import { productsApi } from '../services/api.js';
import { useCurrency } from '../context/CurrencyContext.jsx';
import {
  CATEGORY_PANELS,
  PRESS_QUOTES,
  TICKER_ITEMS,
  XRAY_HOTSPOTS,
} from '../data/editorialData.js';
import HeroHardware3D from '../components/HeroHardware3D.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import ProductCard from '../components/ProductCard.jsx';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState(XRAY_HOTSPOTS[0].id);
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState('Audio');

  const pageRef = useRef(null);
  const { formatPrice } = useCurrency();

  useEffect(() => {
    let cancelled = false;
    productsApi
      .list({ featured: true, sort: 'featured' })
      .then((res) => {
        if (!cancelled) {
          setFeatured(res.products || []);
        }
      })
      .catch(() => {
        if (!cancelled) setFeatured([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.utils.toArray('.scroll-reveal-section').forEach((section) => {
        gsap.from(section, {
          y: 42,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, [loading]);

  const flagship = featured.find((p) => p.sku === 'VL-01') || featured[0];
  const currentHotspot =
    XRAY_HOTSPOTS.find((h) => h.id === activeHotspot) || XRAY_HOTSPOTS[0];

  return (
    <div ref={pageRef} className="bg-obsidian">
      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[100svh] flex flex-col justify-between pt-28 md:pt-32 pb-10 px-6 md:px-10 overflow-hidden bg-grid-hairline bg-grid-lg">
        {/* Ambient radial glow + 3D WebGL Sculpture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-12%] w-[780px] h-[780px] rounded-full bg-signal/[0.08] blur-[140px]"
        />
        <div className="absolute inset-0 md:left-[28%] lg:left-[34%] z-[1] opacity-90">
          <HeroHardware3D />
        </div>
        {/* Subtle bottom-left vignette for crystal typography legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-obsidian via-obsidian/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 z-[2] bg-gradient-to-t from-obsidian to-transparent"
        />

        {/* Hero Top Telemetry Metadata */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="hero-reveal flex items-center gap-3 font-mono text-[10px] tracking-telemetry uppercase text-steel">
            <span className="inline-block w-8 h-px bg-signal" />
            <span className="text-titanium">SERIES 04 // 2026</span>
            <span className="hidden sm:inline">· ZURICH INDUSTRIAL LAB</span>
          </div>
          <div className="hero-reveal hidden sm:flex items-center gap-4 font-mono text-[10px] tracking-telemetry uppercase text-steel">
            <span>47.3769° N / 8.5417° E</span>
            <span className="text-white/20">|</span>
            <span className="text-titanium">12 INSTRUMENTS ONLINE</span>
          </div>
        </div>

        {/* Hero Center Stacked Monumental Typography */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto my-auto py-10 md:py-16">
          <h1 className="hero-reveal font-display font-semibold uppercase text-titanium leading-[0.9] tracking-[-0.04em] text-[clamp(3.1rem,8.4vw,8.2rem)] max-w-5xl">
            Precision
            <br />
            Hardware
            <br />
            <span className="text-steel/85 font-normal">For The</span>{' '}
            <span className="relative inline-block">
              Next Era
              <span className="text-signal">.</span>
            </span>
          </h1>

          <div className="hero-reveal mt-8 md:mt-10 flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
            <MagneticButton>
              <Link
                to="/shop"
                data-cursor="VIEW ↗"
                className="inline-flex items-center gap-3 px-7 py-4 bg-signal hover:bg-signal-hover text-obsidian font-mono text-[11px] font-semibold tracking-telemetry uppercase transition-colors shadow-signal"
              >
                Explore Hardware
                <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} />
              </Link>
            </MagneticButton>

            <Link
              to="/about"
              className="inline-flex items-center gap-2.5 px-6 py-4 hairline-border-strong bg-obsidian/50 backdrop-blur-md hover:border-titanium text-titanium font-mono text-[11px] tracking-telemetry uppercase transition-colors w-fit"
            >
              Read Manifesto
              <ChevronRight className="w-3.5 h-3.5 text-signal" />
            </Link>
          </div>
        </div>

        {/* Hero Bottom Row: Descriptor + Live Flagship Spotlight Card */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <p className="hero-reveal text-sm text-steel max-w-md leading-relaxed">
            Solid-billet audio monitors, Hall-effect workstation decks, magnesium spatial optics,
            and GaN-IV power monoliths. Zero glue. Zero planned obsolescence.
          </p>

          {flagship && (
            <Link
              to={`/product/${flagship.slug}`}
              data-cursor="INSPECT"
              className="hero-reveal group w-full sm:w-[370px] glass-header p-3.5 flex items-center gap-4 hover:border-signal/60 transition-colors"
            >
              <div className="w-20 h-20 bg-obsidian hairline-border overflow-hidden shrink-0">
                <img
                  src={flagship.images?.[0]}
                  alt={flagship.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9px] tracking-telemetry uppercase text-signal">
                    Flagship · {flagship.sku}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-steel group-hover:text-signal transition-colors" />
                </div>
                <div className="font-display text-sm font-medium text-titanium truncate mt-1">
                  {flagship.name}
                </div>
                <div className="flex items-baseline justify-between mt-2">
                  <span className="tabular-nums-mono text-[10px] text-steel">
                    {(flagship.telemetryHighlights || [])
                      .slice(0, 2)
                      .map((t) => t.value)
                      .join(' · ')}
                  </span>
                  <span className="tabular-nums-mono text-sm font-semibold text-titanium">
                    {formatPrice(flagship.priceUSD)}
                  </span>
                </div>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* ── TECHNICAL TICKER ──────────────────────────────────────────────── */}
      <div className="hairline-t hairline-b bg-graphite overflow-hidden py-4 select-none">
        <div className="animate-marquee flex items-center">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="font-mono text-[11px] tracking-telemetry uppercase text-steel px-6 flex items-center gap-6 shrink-0"
            >
              <span className="text-titanium/90">{item}</span>
              <span className="w-1.5 h-1.5 bg-signal inline-block" />
            </span>
          ))}
        </div>
      </div>

      {/* ── FEATURED DROPS (ASYMMETRIC EDITORIAL GRID) ────────────────────── */}
      <section className="scroll-reveal-section max-w-[1440px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 hairline-b mb-10">
          <div>
            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
              01 // Featured Drops
            </div>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium text-titanium leading-[1.02]">
              Serialized Series 04
            </h2>
          </div>
          <Link
            to="/shop"
            className="font-mono text-[11px] tracking-telemetry uppercase text-titanium hover:text-signal transition-colors flex items-center gap-2 shrink-0"
          >
            View All 12 Instruments <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`bg-graphite hairline-border animate-pulse h-[420px] ${
                  i === 0 ? 'md:col-span-7' : i === 1 ? 'md:col-span-5' : 'md:col-span-4'
                }`}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {featured.slice(0, 7).map((product, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                    ? 'md:col-span-5'
                    : idx < 5
                      ? 'md:col-span-4'
                      : 'md:col-span-6';
              const variant = idx === 0 || idx >= 5 ? 'wide' : idx === 1 ? 'tall' : 'default';
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant={variant}
                  className={spanClass}
                />
              );
            })}
          </div>
        )}
      </section>

      {/* ── INTERACTIVE ENGINEERING X-RAY SECTION ─────────────────────────── */}
      <section className="scroll-reveal-section bg-graphite hairline-t hairline-b py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3 flex items-center gap-2">
                <ScanLine className="w-3.5 h-3.5" />
                02 // Engineering X-Ray · VL-01
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-titanium">
                Internal Architecture
              </h2>
            </div>
            <p className="text-sm text-steel max-w-md leading-relaxed">
              Select or hover any structural hotspot to inspect real mechanical tolerances,
              acoustic damping geometry, and silicon-doped cell balancing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Interactive Visual Canvas with SVG Callout Lines */}
            <div className="lg:col-span-8 relative bg-obsidian hairline-border overflow-hidden aspect-[16/10] blueprint-grid select-none">
              <img
                src={
                  flagship?.images?.[0] ||
                  'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=1400&q=85'
                }
                alt="MONOLITH-01 Internal X-Ray Inspection"
                className="w-full h-full object-cover opacity-55 grayscale contrast-125 mix-blend-luminosity"
              />

              {/* Subtle animated scan line */}
              <div
                aria-hidden="true"
                className="animate-scanline pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-signal/70 to-transparent"
              />

              {/* Corner CAD telemetry ticks */}
              <div className="absolute top-4 left-4 font-mono text-[9px] tracking-telemetry uppercase text-steel bg-obsidian/80 px-2.5 py-1 hairline-border">
                CAD VIEW // VL-01-BLK
              </div>
              <div className="absolute top-4 right-4 font-mono text-[9px] tracking-telemetry uppercase text-signal bg-obsidian/80 px-2.5 py-1 hairline-border">
                TOL ±0.02MM
              </div>
              <div className="absolute bottom-4 left-4 font-mono text-[9px] tracking-telemetry uppercase text-steel bg-obsidian/80 px-2.5 py-1 hairline-border">
                MASS 284.0 G · 50:50 BALANCE
              </div>

              {/* SVG Precision Callout Vector Overlay */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                {XRAY_HOTSPOTS.map((hs) => {
                  const isActive = hs.id === activeHotspot;
                  const midX = (hs.pin.x + hs.callout.x) / 2;
                  return (
                    <g key={hs.id}>
                      <polyline
                        points={`${hs.pin.x},${hs.pin.y} ${midX},${hs.callout.y} ${hs.callout.x},${hs.callout.y}`}
                        fill="none"
                        stroke={isActive ? '#FF4D00' : 'rgba(244,244,240,0.28)'}
                        strokeWidth={isActive ? '0.35' : '0.18'}
                        strokeDasharray={isActive ? 'none' : '1,1'}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Interactive Hotspot Pins + Callout Chips */}
              {XRAY_HOTSPOTS.map((hs) => {
                const isActive = hs.id === activeHotspot;
                return (
                  <div key={hs.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveHotspot(hs.id)}
                      onClick={() => setActiveHotspot(hs.id)}
                      data-cursor="INSPECT"
                      aria-label={`Inspect ${hs.label}`}
                      style={{ left: `${hs.pin.x}%`, top: `${hs.pin.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-10 p-2"
                    >
                      <span className="relative flex h-4 w-4 items-center justify-center">
                        {isActive && (
                          <span className="animate-pulse-ring absolute inline-flex h-7 w-7 rounded-full border border-signal" />
                        )}
                        <span
                          className={`relative inline-flex h-3 w-3 rounded-full border transition-colors ${
                            isActive
                              ? 'bg-signal border-titanium'
                              : 'bg-obsidian/90 border-titanium/70 hover:border-signal'
                          }`}
                        />
                      </span>
                    </button>

                    <button
                      type="button"
                      onMouseEnter={() => setActiveHotspot(hs.id)}
                      onClick={() => setActiveHotspot(hs.id)}
                      style={{ left: `${hs.callout.x}%`, top: `${hs.callout.y}%` }}
                      className={`hidden sm:flex absolute -translate-x-1/2 -translate-y-1/2 z-10 px-2.5 py-1 items-center gap-1.5 font-mono text-[9px] tracking-telemetry uppercase backdrop-blur-md transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-signal text-obsidian font-semibold'
                          : 'bg-obsidian/85 text-titanium hairline-border hover:border-signal'
                      }`}
                    >
                      <span>{hs.code}</span>
                      <span className="opacity-70">·</span>
                      <span>{hs.label}</span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right Telemetry Spec Console */}
            <div className="lg:col-span-4 bg-obsidian hairline-border p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 hairline-b">
                  <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel flex items-center gap-2">
                    <Crosshair className="w-3.5 h-3.5 text-signal" />
                    Node Inspector
                  </span>
                  <span className="tabular-nums-mono text-[10px] text-signal">
                    {currentHotspot.code} / 04
                  </span>
                </div>

                {/* Hotspot Selector List */}
                <div className="grid grid-cols-2 gap-1.5 mt-4">
                  {XRAY_HOTSPOTS.map((hs) => (
                    <button
                      key={hs.id}
                      type="button"
                      onClick={() => setActiveHotspot(hs.id)}
                      className={`px-3 py-2 text-left font-mono text-[10px] tracking-telemetry uppercase hairline-border transition-colors ${
                        hs.id === activeHotspot
                          ? 'border-signal bg-signal/10 text-titanium'
                          : 'text-steel hover:text-titanium'
                      }`}
                    >
                      {hs.code} · {hs.label.split(' ')[0]}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentHotspot.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="mt-8"
                  >
                    <h3 className="font-display text-2xl font-medium text-titanium">
                      {currentHotspot.label}
                    </h3>
                    <p className="text-sm text-steel mt-3 leading-relaxed">
                      {currentHotspot.summary}
                    </p>

                    <div className="grid grid-cols-2 gap-px bg-white/10 mt-6">
                      <div className="bg-graphite p-4">
                        <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel">
                          {currentHotspot.metricLabel}
                        </div>
                        <div className="tabular-nums-mono text-2xl text-signal mt-1">
                          {currentHotspot.metric}
                        </div>
                      </div>
                      <div className="bg-graphite p-4">
                        <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel">
                          Tolerance
                        </div>
                        <div className="tabular-nums-mono text-lg text-titanium mt-2">
                          {currentHotspot.tolerance}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <Link
                to={`/product/${flagship?.slug || 'monolith-01-headphones'}`}
                className="mt-8 py-3.5 bg-surface hover:bg-signal text-titanium hover:text-obsidian hairline-border hover:border-signal font-mono text-[10px] font-semibold tracking-telemetry uppercase flex items-center justify-center gap-2 transition-colors"
              >
                Inspect Full VL-01 Blueprint <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORY ARCHITECTURE ─────────────────────────────────────────── */}
      <section className="scroll-reveal-section max-w-[1440px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
              03 // System Taxonomy
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-medium text-titanium">
              Four Disciplines
            </h2>
          </div>
          <span className="font-mono text-[10px] tracking-telemetry uppercase text-steel">
            Select architecture to filter catalog
          </span>
        </div>

        <div className="flex flex-col lg:flex-row gap-3 min-h-[460px] lg:h-[540px]">
          {CATEGORY_PANELS.map((cat) => {
            const expanded = activeCategory === cat.key;
            return (
              <Link
                key={cat.key}
                to={`/shop?category=${cat.key}`}
                onMouseEnter={() => setActiveCategory(cat.key)}
                data-cursor="VIEW ↗"
                className={`group relative overflow-hidden hairline-border bg-graphite flex flex-col justify-between p-6 md:p-8 transition-all duration-500 ease-out min-h-[220px] lg:min-h-0 ${
                  expanded ? 'lg:flex-[1.7] border-signal/50' : 'lg:flex-1 hover:border-white/25'
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                    expanded
                      ? 'grayscale-0 scale-[1.04] brightness-[0.48]'
                      : 'grayscale brightness-[0.28] scale-100'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/30" />

                <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-telemetry uppercase">
                  <span className={expanded ? 'text-signal' : 'text-steel'}>
                    {cat.index} · {cat.code}
                  </span>
                  <ArrowUpRight
                    className={`w-4 h-4 transition-all duration-300 ${
                      expanded ? 'text-signal translate-x-0.5 -translate-y-0.5' : 'text-steel'
                    }`}
                  />
                </div>

                <div className="relative z-10">
                  <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel mb-2">
                    {cat.countLabel}
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl font-medium text-titanium">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-titanium/75 mt-2 max-w-xs leading-relaxed">
                    {cat.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── CRAFT MANIFESTO & PRESS QUOTES ────────────────────────────────── */}
      <section className="scroll-reveal-section bg-graphite hairline-t py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-20 hairline-b">
            <div className="lg:col-span-4">
              <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
                04 // Design Charter
              </div>
              <p className="font-mono text-[11px] tracking-telemetry uppercase text-steel leading-relaxed">
                Good hardware disappears into workflow.
                <br />
                Great hardware earns permanence on your desk.
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium text-titanium leading-[1.12] text-balance">
                We reject glued batteries, disposable plastics, and noisy aesthetics. Every
                VALENCE instrument opens with a single Torx-T6 driver and ships calibrated for a
                decade of daily use.
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 mt-12">
                {[
                  { value: '±0.02mm', label: 'CNC Tolerance' },
                  { value: '0', label: 'Glued Seams' },
                  { value: '10 YR', label: 'Spare Parts' },
                  { value: 'ISO 9001', label: 'Metrology Lab' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-obsidian p-5">
                    <div className="tabular-nums-mono text-2xl font-medium text-titanium">
                      {stat.value}
                    </div>
                    <div className="font-mono text-[9px] tracking-telemetry uppercase text-steel mt-1.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Press Quotes Selector */}
          <div className="pt-16">
            <div className="flex flex-wrap items-center gap-3 md:gap-8 mb-10">
              {PRESS_QUOTES.map((q, idx) => (
                <button
                  key={q.publication}
                  type="button"
                  onClick={() => setActiveQuoteIdx(idx)}
                  className={`font-mono text-xs tracking-telemetry uppercase pb-2 border-b transition-colors ${
                    idx === activeQuoteIdx
                      ? 'text-titanium border-signal'
                      : 'text-steel border-transparent hover:text-titanium'
                  }`}
                >
                  {q.publication}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.blockquote
                key={PRESS_QUOTES[activeQuoteIdx].publication}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="max-w-4xl"
              >
                <p className="font-display text-2xl sm:text-3xl md:text-4xl text-titanium leading-snug">
                  “{PRESS_QUOTES[activeQuoteIdx].quote}”
                </p>
                <footer className="mt-5 font-mono text-[10px] tracking-telemetry uppercase text-steel">
                  — {PRESS_QUOTES[activeQuoteIdx].publication} ·{' '}
                  {PRESS_QUOTES[activeQuoteIdx].issue}
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
