import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import NewsletterSection from '../components/common/NewsletterSection';
import { useEditorialMotion } from '../hooks/useEditorialMotion';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const PILLARS = [
  {
    number: '01',
    title: 'Individuality First',
    body: 'We do not design uniforms for passing algorithms. Every piece is proportioned to adapt to how you style it, layer it, and inhabit your day.',
    bg: '#F6EEDC',
  },
  {
    number: '02',
    title: 'Pigment With Restraint',
    body: 'Colour brings joy to contemporary dressing. We anchor bold tomato red and electric blue inside generous vanilla cream and deep espresso.',
    bg: '#D6E6A4',
  },
  {
    number: '03',
    title: 'Honest Materials',
    body: 'Breathable European flax linen, crisp organic cotton poplin, and heavy mulberry silk are prioritized for tactile comfort and multi-season longevity.',
    bg: '#E8A9B8',
  },
];

export default function About() {
  useDocumentTitle('About Velora');
  const scopeRef = useEditorialMotion([]);

  return (
    <div ref={scopeRef} className="page-enter w-full">
      {/* Editorial Hero */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-20 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-5">
            <p className="editorial-label text-tomato">About VELORA® · By KALPA LABS</p>
            <h1 className="text-hero text-espresso">
              MORE THAN
              <br />
              WHAT YOU <span className="font-italic-editorial font-normal text-tomato">wear.</span>
            </h1>
          </div>
          <div className="lg:col-span-4 space-y-4 pb-2">
            <p className="font-italic-editorial text-2xl text-espresso/85 leading-snug">
              “Wear your own story.”
            </p>
            <p className="text-sm text-espresso/70 leading-relaxed">
              VELORA® is a fictional contemporary fashion brand concept designed by KALPA LABS to showcase editorial e-commerce art direction — warm, human, playful, and commercially built.
            </p>
          </div>
        </div>

        <div className="mt-12 img-frame aspect-[16/9] max-h-[600px] w-full" data-reveal="image">
          <img
            src="/images/about-hero.jpg"
            alt="Sun-drenched Mediterranean architecture and contemporary fashion story"
            className="w-full h-full object-cover object-center"
            data-parallax="20"
          />
        </div>
      </section>

      {/* Philosophy Pillars */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-espresso/15">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-stagger>
          {PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              data-stagger-item
              className="p-8 sm:p-10 border border-espresso/15 flex flex-col justify-between gap-12 min-h-[290px]"
              style={{ backgroundColor: pillar.bg }}
            >
              <span className="editorial-label text-espresso/60">{pillar.number}</span>
              <div className="space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl text-espresso">{pillar.title}</h2>
                <p className="text-sm text-espresso/80 leading-relaxed">{pillar.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Craft & Approach */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-espresso/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6" data-reveal="up">
            <p className="editorial-label text-electric">Design Approach</p>
            <h2 className="text-display-md text-espresso">
              Tailored in <span className="font-italic-editorial font-normal">sunlight,</span> built to stay.
            </h2>
            <p className="text-base text-espresso/80 leading-relaxed">
              Every silhouette begins with natural movement — relaxed shoulders, deep usable pockets, French seams against bare skin, and balanced hems that pair equally smoothly with woven flats in Goa, sneakers in Barcelona, or crisp leather slides in Milan.
            </p>
            <p className="text-sm text-espresso/70 leading-relaxed">
              Our fictional seasonal editions deliberately stay tight: four curated collections rather than endless weekly clutter. That restraint lets every fabric, button, and colour combination earn its place in your wardrobe.
            </p>
          </div>

          <div className="lg:col-span-6 img-frame aspect-[4/5]" data-reveal="image">
            <img
              src="/images/about-studio.jpg"
              alt="VELORA design studio moodboard and linen garments"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Honest Sustainability Note */}
      <section className="w-full bg-cream-light border-y border-espresso/15 py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-3" data-reveal="up">
            <p className="editorial-label text-espresso/55">Conscious Commitment</p>
            <h2 className="text-display-sm text-espresso">
              Honest intent over <span className="font-italic-editorial font-normal">loud slogans.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-espresso/75 leading-relaxed" data-reveal="up" data-reveal-delay="0.08">
            <p>
              We avoid fabricated statistics or unverified green certifications. Because VELORA® is a demonstration fashion storefront built for customization by real labels, every product template prioritizes transparent material descriptions, repair-friendly construction details, and garment care instructions.
            </p>
            <p>
              When adapted for your own commercial brand, simply plug in your verified mill origins, batch sizes, and audited supply-chain certifications directly inside <code>src/data/products.js</code> and this section.
            </p>
          </div>
        </div>
      </section>

      {/* Manifesto Band */}
      <section className="w-full bg-electric text-cream py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-8" data-reveal="up">
          <p className="editorial-label text-pistachio">The Brand Manifesto</p>
          <p className="font-display text-3xl sm:text-5xl lg:text-[54px] leading-[1.12] tracking-tight">
            We believe clothes should spark{' '}
            <span className="font-italic-editorial font-normal text-blush">curiosity,</span>{' '}
            carry memory, and leave room for who you are becoming.
          </p>
          <div className="pt-4 flex flex-wrap gap-4 justify-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-tomato hover:bg-cream hover:text-espresso text-white px-8 py-4 editorial-label transition-colors"
            >
              Explore the Collection <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-cream/50 hover:bg-cream hover:text-espresso text-cream px-8 py-4 editorial-label transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}
