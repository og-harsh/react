import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { COLLECTIONS, getCollectionBySlug } from '../data/collections';
import { getProductsByCollection } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function CollectionDetail() {
  const { slug } = useParams();
  const collection = getCollectionBySlug(slug);
  useDocumentTitle(collection ? collection.title : 'Collection');

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  const collectionProducts = useMemo(
    () => (collection ? getProductsByCollection(collection.slug) : []),
    [collection]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(collectionProducts.map((p) => p.category)));
    return ['All', ...unique];
  }, [collectionProducts]);

  const displayedProducts = useMemo(() => {
    let list = collectionProducts.filter(
      (p) => selectedCategory === 'All' || p.category === selectedCategory
    );
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [collectionProducts, selectedCategory, sortBy]);

  if (!collection) {
    return (
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-28 text-center space-y-5">
        <p className="editorial-label text-tomato">Collection Not Found</p>
        <h1 className="font-display text-4xl">This chapter isn&apos;t in the archive yet.</h1>
        <Link to="/collections" className="btn-espresso inline-flex">
          View All Collections
        </Link>
      </div>
    );
  }

  const isDarkAccent = collection.accentBg === '#244DB7';
  const relatedCollections = COLLECTIONS.filter((c) => c.slug !== collection.slug);

  return (
    <div className="page-enter w-full">
      {/* Collection-Themed Hero Banner */}
      <section
        className="w-full border-b border-espresso/15"
        style={{
          backgroundColor: collection.accentBg,
          color: isDarkAccent ? '#F6EEDC' : '#292820',
        }}
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 flex flex-col justify-between gap-10">
            <Link
              to="/collections"
              className={`inline-flex items-center gap-2 editorial-label w-fit hover:opacity-70 transition-opacity ${
                isDarkAccent ? 'text-pistachio' : 'text-espresso/70'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Collections
            </Link>

            <div className="space-y-5">
              <span
                className="inline-block px-3 py-1 editorial-label text-[10px]"
                style={{ backgroundColor: collection.accentBlock, color: collection.accentText }}
              >
                {collection.number} · {collection.accentLabel}
              </span>
              <h1 className="text-display-lg">{collection.title}</h1>
              <p className="font-italic-editorial text-2xl opacity-90">{collection.subtitle}</p>
              <p className="text-sm sm:text-base opacity-80 leading-relaxed max-w-xl">
                {collection.description}
              </p>
            </div>

            <div className="pt-4 border-t border-current/20 flex flex-wrap items-center justify-between gap-4 text-xs tracking-wide opacity-80">
              <span>{collection.moodNote}</span>
              <span className="uppercase tracking-[0.14em] font-semibold">
                {collectionProducts.length} Featured Pieces
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 img-frame min-h-[380px] sm:min-h-[480px] lg:min-h-[580px]">
            <img
              src={collection.image}
              alt={collection.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Filter Toolbar & Collection Products */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-espresso/15">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-espresso text-cream border-espresso'
                    : 'border-espresso/20 text-espresso hover:border-espresso'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort collection products"
            className="bg-transparent border border-espresso/20 px-3.5 py-2 text-xs font-medium focus:outline-none cursor-pointer"
          >
            <option value="featured" className="bg-cream">Curated Order</option>
            <option value="price-asc" className="bg-cream">Price: Low to High</option>
            <option value="price-desc" className="bg-cream">Price: High to Low</option>
          </select>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 lg:gap-x-7 gap-y-10 sm:gap-y-14">
          {displayedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Related Collections */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 border-t border-espresso/15">
        <div className="flex items-end justify-between gap-4 mb-10">
          <h2 className="text-display-sm text-espresso">
            More <span className="font-italic-editorial font-normal">collections.</span>
          </h2>
          <Link to="/collections" className="link-editorial text-espresso hover:text-tomato">
            View All <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {relatedCollections.map((rel) => (
            <Link
              key={rel.id}
              to={`/collections/${rel.slug}`}
              onClick={() => setSelectedCategory('All')}
              className="group space-y-3"
            >
              <div className="img-frame aspect-[4/3]">
                <img
                  src={rel.image}
                  alt={rel.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top img-zoom"
                />
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-xl group-hover:text-tomato transition-colors">
                  {rel.title}
                </h3>
                <span className="editorial-label text-espresso/45">{rel.number}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
