import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { HOME_CATEGORIES } from '../data/collections';
import { ARTICLES } from '../data/articles';
import ProductCard from '../components/product/ProductCard';
import NewsletterSection from '../components/common/NewsletterSection';
import { useEditorialMotion } from '../hooks/useEditorialMotion';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

export default function Home() {
  useDocumentTitle('Wear Your Own Story');

  const scopeRef = useEditorialMotion([], (el) => {
    if (prefersReducedMotion()) return;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo(
      el.querySelectorAll('.hero-line'),
      { y: 54, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.95, stagger: 0.1 }
    )
      .fromTo(
        el.querySelectorAll('.hero-meta'),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 },
        '-=0.55'
      )
      .fromTo(
        el.querySelector('.hero-photo'),
        { clipPath: 'inset(6% 0% 0% 0%)', scale: 1.06 },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.15 },
        0.05
      );
  });

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);
  const previewArticles = ARTICLES.slice(0, 3);

  return (
    <div ref={scopeRef} className="w-full overflow-x-clip">
      {/* ══════════════════════════════════════════════════
          01. HERO — ASYMMETRICAL FASHION MAGAZINE COVER
      ══════════════════════════════════════════════════ */}
      <section className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-end">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-between lg:min-h-[680px] xl:min-h-[730px] relative z-10">
            <div className="hero-meta flex flex-wrap items-center justify-between gap-4 border-b border-espresso/15 pb-4">
              <span className="editorial-label text-espresso/75">
                VOL. 01 / SPRING–SUMMER 2027
              </span>
              <span className="font-italic-editorial text-lg text-tomato">
                The art of being you.
              </span>
            </div>

            <div className="py-10 lg:py-12 space-y-7">
              <h1 className="text-hero text-espresso font-display">
                <span className="block overflow-hidden">
                  <span className="hero-line block">DRESS LIKE</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="hero-line block">
                    YOU{' '}
                    <span className="font-italic-editorial font-medium text-tomato tracking-tight">
                      mean
                    </span>{' '}
                    IT.
                  </span>
                </span>
              </h1>

              <p className="hero-meta text-lg sm:text-xl text-espresso/80 max-w-md leading-relaxed">
                Not made to fit in. Made to stand out. Contemporary tailoring, Mediterranean warmth, and colour composed for your own story.
              </p>

              <div className="hero-meta flex flex-wrap items-center gap-4 pt-2">
                <Link to="/shop" className="btn-primary">
                  Explore the Collection <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link to="/about" className="btn-outline">
                  Discover Velora
                </Link>
              </div>
            </div>

            {/* Bottom Editorial Index */}
            <div className="hero-meta hidden lg:grid grid-cols-3 gap-4 pt-6 border-t border-espresso/15 text-xs text-espresso/70">
              <div>
                <p className="editorial-label text-espresso/45 mb-1">Palette</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-full bg-tomato" title="Tomato Red" />
                  <span className="w-3.5 h-3.5 rounded-full bg-electric" title="Electric Blue" />
                  <span className="w-3.5 h-3.5 rounded-full bg-pistachio border border-espresso/20" title="Pistachio Green" />
                  <span className="w-3.5 h-3.5 rounded-full bg-blush" title="Soft Pink" />
                </div>
              </div>
              <div>
                <p className="editorial-label text-espresso/45 mb-1">Edition</p>
                <p>Small-batch capsule</p>
              </div>
              <div>
                <p className="editorial-label text-espresso/45 mb-1">Ships</p>
                <p>Global &amp; India</p>
              </div>
            </div>
          </div>

          {/* Right Editorial Photography Column */}
          <div className="lg:col-span-6 xl:col-span-6 relative">
            <div className="relative ml-auto w-full lg:w-[94%]">
              <div className="hero-photo img-frame aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4] xl:max-h-[750px] w-full bg-cream-dark">
                <img
                  src="/images/hero-campaign.jpg"
                  alt="VELORA Spring-Summer 2027 editorial campaign portrait"
                  className="w-full h-full object-cover object-top"
                  data-parallax="18"
                />
              </div>

              {/* Subtle Editorial Stamp */}
              <div
                className="hero-meta hidden sm:flex absolute -left-8 lg:-left-12 bottom-12 w-28 h-28 rounded-full bg-electric text-cream flex-col items-center justify-center text-center p-2 shadow-lg -rotate-12"
                aria-hidden="true"
              >
                <span className="editorial-label text-[9px] text-pistachio tracking-[0.2em]">
                  NEW DROP
                </span>
                <span className="font-display text-xl leading-none my-0.5">SS27</span>
                <span className="font-italic-editorial text-xs text-cream/90">Vol. 01</span>
              </div>

              {/* Minimal Caption Plate */}
              <div className="hero-meta mt-3 flex items-center justify-between text-[11px] text-espresso/60 tracking-wide">
                <span>LOOK 01 — Seraia Bias-Cut Slip Dress in Vanilla Cream</span>
                <Link
                  to="/product/seraia-silk-slip-dress"
                  className="underline underline-offset-4 hover:text-tomato transition-colors shrink-0 ml-4"
                >
                  Shop look
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          02. QUIET MANIFESTO BAND
      ══════════════════════════════════════════════════ */}
      <section className="w-full border-y border-espresso/15 bg-cream-light">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="font-italic-editorial text-2xl sm:text-3xl text-espresso">
            “Fashion is not about following every trend. It is about expressing individuality, personality and confidence.”
          </p>
          <span className="editorial-label text-espresso/50 shrink-0">
            VELORA® Manifesto · 01
          </span>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          03. CATEGORY SECTION — THREE EDITORIAL PORTRAITS
      ══════════════════════════════════════════════════ */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-12 sm:pb-16 border-b border-espresso/15">
          <div className="lg:col-span-8 space-y-4" data-reveal="up">
            <p className="editorial-label text-tomato">Curated Chapters</p>
            <h2 className="text-display-lg text-espresso">
              FIND YOUR KIND
              <br />
              OF <span className="font-italic-editorial font-normal">style.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right space-y-4" data-reveal="up" data-reveal-delay="0.1">
            <p className="text-sm text-espresso/70 leading-relaxed max-w-sm lg:ml-auto">
              Three distinct moods engineered to mix effortlessly — from grounded everyday linens to unapologetic pigment.
            </p>
            <Link to="/collections" className="link-editorial text-espresso hover:text-tomato">
              Explore All Collections <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 pt-12 sm:pt-14" data-stagger>
          {HOME_CATEGORIES.map((cat, idx) => (
            <Link
              key={cat.number}
              to={cat.link}
              data-stagger-item
              className={`group flex flex-col ${idx === 1 ? 'md:mt-10' : ''}`}
            >
              <div
                className={`img-frame aspect-[3/4] w-full relative ${
                  idx === 0 ? 'arch-top' : ''
                }`}
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top img-zoom"
                />
                <span
                  className="absolute bottom-4 left-4 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase"
                  style={{
                    backgroundColor: cat.accent,
                    color: idx === 1 ? '#FFFFFF' : '#292820',
                  }}
                >
                  {cat.number}
                </span>
              </div>

              <div className="pt-5 space-y-2 border-b border-espresso/15 pb-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl sm:text-[26px] text-espresso group-hover:text-tomato transition-colors">
                    {cat.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-espresso/50 group-hover:text-tomato group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </div>
                <p className="text-sm text-espresso/70 leading-relaxed">{cat.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          04. FEATURED PRODUCTS — 8-PIECE EDITORIAL GRID
      ══════════════════════════════════════════════════ */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-espresso/15">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="space-y-3 max-w-2xl" data-reveal="up">
            <p className="editorial-label text-electric">Spring–Summer 2027 · Highlighted Edit</p>
            <h2 className="text-display-md text-espresso">
              THE PIECES EVERYONE&apos;S{' '}
              <span className="font-italic-editorial font-normal">talking about.</span>
            </h2>
          </div>
          <Link
            to="/shop"
            className="link-editorial text-espresso hover:text-tomato self-start md:self-auto"
          >
            View All 12 Pieces <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 lg:gap-x-7 gap-y-10 sm:gap-y-14" data-stagger>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          05. FULL-WIDTH COLLECTION CAMPAIGN
      ══════════════════════════════════════════════════ */}
      <section className="w-full bg-electric text-cream my-8 sm:my-16 overflow-hidden">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Bold Editorial Block */}
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-16 flex flex-col justify-between gap-10 relative bg-electric">
            <div className="space-y-6" data-reveal="up">
              <span className="inline-block px-3 py-1 bg-tomato text-white editorial-label text-[10px]">
                Campaign 03 · Colour Theory
              </span>
              <h2 className="text-display-lg text-cream">
                COLOUR
                <br />
                <span className="font-italic-editorial font-normal text-pistachio">outside</span>
                <br />
                THE LINES.
              </h2>
              <p className="text-sm sm:text-base text-cream/85 leading-relaxed max-w-md">
                Tomato red meets electric blue, soft blush, and sun-washed pistachio. Tailored to turn quiet streets into living galleries.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4" data-reveal="up" data-reveal-delay="0.1">
              <Link
                to="/collections/colour-theory"
                className="inline-flex items-center gap-2 bg-tomato hover:bg-cream hover:text-espresso text-white px-7 py-4 editorial-label transition-colors"
              >
                Discover the Collection <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Wide Campaign Photograph */}
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[520px] lg:min-h-[600px] overflow-hidden" data-reveal="image">
            <img
              src="/images/campaign-colour.jpg"
              alt="Colour Outside The Lines — VELORA editorial campaign"
              loading="lazy"
              className="w-full h-full object-cover object-center"
              data-parallax="22"
            />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          06. BRAND STORY — TWO-COLUMN EDITORIAL SPREAD
      ══════════════════════════════════════════════════ */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative" data-reveal="image">
            <div className="img-frame aspect-[4/5] w-full max-w-xl bg-cream-dark">
              <img
                src="/images/brand-story.jpg"
                alt="Inside the VELORA textile studio — linen swatches and tailoring tools"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="hidden sm:block absolute -right-4 lg:-right-10 -bottom-6 bg-blush text-espresso px-6 py-5 max-w-[230px] border border-espresso/15">
              <p className="editorial-label text-[9.5px] mb-1.5">Design Ethos</p>
              <p className="font-italic-editorial text-lg leading-snug">
                Small runs, tactile fabrics, worn without rules.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-7 lg:pl-6" data-reveal="up">
            <p className="editorial-label text-espresso/55">Our Philosophy</p>
            <h2 className="text-display-md text-espresso">
              STYLE IS PERSONAL.
              <br />
              MAKE IT <span className="font-italic-editorial font-normal text-tomato">yours.</span>
            </h2>
            <p className="text-lg sm:text-xl text-espresso/85 leading-relaxed font-display font-normal">
              We believe the best style is never borrowed. It is discovered, shaped and made your own.
            </p>
            <p className="text-sm sm:text-base text-espresso/70 leading-relaxed max-w-lg">
              Founded as an antidote to disposable uniformity, VELORA® pairs Mediterranean ease with crisp European tailoring. Designed for people who dress for curiosity, sunlit mornings, and the quiet confidence of feeling unmistakably themselves.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-6">
              <Link to="/about" className="btn-espresso">
                Our Story <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link to="/journal" className="link-editorial text-espresso hover:text-tomato">
                Read the Journal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          07. JOURNAL TEASER — MAGAZINE STRIP
      ══════════════════════════════════════════════════ */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-28 pt-10 border-t border-espresso/15">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2" data-reveal="up">
            <p className="editorial-label text-espresso/55">The Journal · Issue 01</p>
            <h2 className="text-display-sm text-espresso">
              Essays on <span className="font-italic-editorial font-normal">colour, craft &amp; dressing.</span>
            </h2>
          </div>
          <Link to="/journal" className="link-editorial text-espresso hover:text-tomato">
            All Stories <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" data-stagger>
          {previewArticles.map((art) => (
            <Link key={art.id} to="/journal" data-stagger-item className="group space-y-4">
              <div className="img-frame aspect-[4/3] w-full">
                <img
                  src={art.image}
                  alt={art.title}
                  loading="lazy"
                  className="w-full h-full object-cover img-zoom"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] text-espresso/55">
                  <span className="text-tomato font-semibold">{art.category}</span>
                  <span>·</span>
                  <span>{art.readTime}</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl text-espresso group-hover:text-tomato transition-colors leading-snug">
                  {art.title}
                </h3>
                <p className="text-sm text-espresso/70 line-clamp-2 leading-relaxed">
                  {art.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          08. NEWSLETTER
      ══════════════════════════════════════════════════ */}
      <NewsletterSection />
    </div>
  );
}
