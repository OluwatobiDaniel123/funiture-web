'use client';
import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import { allProducts, Product } from '@/data/products';

const categories = ['All', 'Living Room', 'Bedroom', 'Dining Room', 'Office', 'Outdoor'];
const sortOptions = ['Featured', 'Price: Low to High', 'Price: High to Low', 'Top Rated', 'Newest'];

function SkeletonCard() {
  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border">
      <div className="skeleton aspect-[4/3]" />
      <div className="p-5 space-y-3">
        <div className="skeleton h-3 w-1/3" />
        <div className="skeleton h-5 w-3/4" />
        <div className="skeleton h-3 w-1/2" />
        <div className="skeleton h-6 w-1/4" />
      </div>
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg
          key={s}
          width="11"
          height="11"
          viewBox="0 0 24 24"
          fill={s <= Math.round(rating) ? '#A18058' : 'none'}
          stroke="#A18058"
          strokeWidth="2"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
      <span className="text-xs text-muted-foreground ml-1">({rating})</span>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group bg-card rounded-2xl overflow-hidden card-lift border border-border/50 shine-card flex flex-col">
      <div className="relative aspect-[4/3] product-image-zoom flex-shrink-0">
        <AppImage
          src={product.image}
          alt={product.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {product.badge && (
          <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {product.badge}
          </span>
        )}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
        <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
          <Link
            href={`/product-detail?id=${product.id}`}
            className="flex-1 bg-background/95 backdrop-blur-sm text-foreground text-xs font-semibold py-2 rounded-full text-center hover:bg-foreground hover:text-primary-foreground transition-colors"
          >
            View Details
          </Link>
          <a
            href={`https://wa.me/1234567890?text=I'm interested in ${encodeURIComponent(
              product.name
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 bg-[#25D366] rounded-full flex items-center justify-center flex-shrink-0"
            aria-label="WhatsApp inquiry"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <p className="text-xs text-accent font-medium uppercase tracking-wider mb-1">
          {product.category}
        </p>
        <h3 className="font-display text-lg italic text-foreground mb-2 leading-tight flex-1">
          {product.name}
        </h3>
        <StarRating rating={product.rating} />
        <div className="flex items-center justify-between mt-3">
          <span className="text-xl font-bold text-foreground">
            ${product.price.toLocaleString()}
          </span>
          <span
            className={`text-xs px-2 py-1 rounded-full font-medium ${
              product.inStock ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
            }`}
          >
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ShopClient() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('Featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => {
    let list = [...allProducts];
    if (activeCategory !== 'All') list = list.filter((p) => p.category === activeCategory);
    if (searchQuery)
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sortBy === 'Price: Low to High') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'Price: High to Low') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'Top Rated') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeCategory, sortBy, searchQuery, priceRange]);

  return (
    <div className="pt-20 min-h-screen">
      {/* Hero Banner */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_1a78d323b-1770075602565.png"
          alt="Bright modern furniture showroom with premium pieces on display"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-foreground/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <h1 className="font-display text-4xl md:text-5xl italic text-white mb-2">
            Our Collection
          </h1>
          <p className="text-white/70 text-sm">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="mx-2 text-white/40">/</span>
            <span>Shop</span>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Toolbar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          {/* Search */}
          <div className="relative w-full md:w-72">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search furniture..."
              className="w-full pl-10 pr-4 py-2.5 bg-secondary border border-border rounded-full text-sm text-foreground placeholder-muted-foreground outline-none focus:border-accent/50 transition-colors"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden flex items-center gap-2 px-4 py-2.5 bg-secondary border border-border rounded-full text-sm font-medium"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="8" y1="12" x2="16" y2="12" />
                <line x1="12" y1="18" x2="12" y2="18" />
              </svg>
              Filters
            </button>

            <p className="text-sm text-muted-foreground hidden md:block">
              {filtered.length} products
            </p>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="ml-auto px-4 py-2.5 bg-secondary border border-border rounded-full text-sm text-foreground outline-none focus:border-accent/50 cursor-pointer"
            >
              {sortOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters — Desktop */}
          <aside className="hidden md:flex flex-col gap-8 w-56 flex-shrink-0">
            {/* Categories */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-accent mb-4">
                Categories
              </h3>
              <div className="flex flex-col gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`text-left px-3 py-2 rounded-lg text-sm transition-all ${
                      activeCategory === cat
                        ? 'bg-foreground text-primary-foreground font-medium'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-accent mb-4">
                Price Range
              </h3>
              <div className="space-y-3">
                {[
                  [0, 2000],
                  [2000, 4000],
                  [4000, 6000],
                  [6000, 10000],
                ].map(([min, max]) => (
                  <label
                    key={`${min}-${max}`}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <div
                      onClick={() => setPriceRange([min, max])}
                      className={`w-4 h-4 rounded border-2 transition-all ${
                        priceRange[0] === min && priceRange[1] === max
                          ? 'bg-accent border-accent'
                          : 'border-border group-hover:border-accent'
                      }`}
                    />

                    <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                      ${min.toLocaleString()} – ${max.toLocaleString()}
                    </span>
                  </label>
                ))}
                <label className="flex items-center gap-3 cursor-pointer group">
                  <div
                    onClick={() => setPriceRange([0, 10000])}
                    className={`w-4 h-4 rounded border-2 transition-all ${
                      priceRange[0] === 0 && priceRange[1] === 10000
                        ? 'bg-accent border-accent'
                        : 'border-border group-hover:border-accent'
                    }`}
                  />

                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    All Prices
                  </span>
                </label>
              </div>
            </div>

            {/* Availability */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-accent mb-4">
                Availability
              </h3>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-3 cursor-pointer">
                  <div className="w-4 h-4 rounded border-2 border-accent bg-accent" />
                  <span className="text-sm text-foreground">In Stock</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Mobile Sidebar */}
          {sidebarOpen && (
            <div className="fixed inset-0 z-50 flex md:hidden">
              <div
                className="absolute inset-0 bg-foreground/50"
                onClick={() => setSidebarOpen(false)}
              />
              <div className="relative ml-auto w-72 h-full bg-background p-6 overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-semibold text-foreground">Filters</h2>
                  <button onClick={() => setSidebarOpen(false)}>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
                      Categories
                    </h3>
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setActiveCategory(cat);
                          setSidebarOpen(false);
                        }}
                        className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-all mb-1 ${
                          activeCategory === cat
                            ? 'bg-foreground text-primary-foreground'
                            : 'text-muted-foreground hover:bg-secondary'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Grid */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-6">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-muted-foreground"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl italic text-foreground mb-2">
                  No products found
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Try adjusting your filters or search query.
                </p>
                <button
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                    setPriceRange([0, 10000]);
                  }}
                  className="btn-primary"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
