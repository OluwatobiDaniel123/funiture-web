'use client';
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import { allProducts, Product } from '@/data/products';

function StarRating({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((s) => (
          <svg
            key={s}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={s <= Math.round(rating) ? '#A18058' : 'none'}
            stroke="#A18058"
            strokeWidth="2"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>
      <span className="text-sm text-muted-foreground">
        {rating} ({reviews} reviews)
      </span>
    </div>
  );
}

export default function ProductDetailClient() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id') ?? '1';
  const [product, setProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const found = allProducts.find((p) => p.id === id) ?? allProducts[0];
    setProduct(found);
    setSelectedColor(found.colors[0]);
    setActiveImage(0);
  }, [id]);

  if (!product) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="skeleton w-48 h-8 mx-auto mb-4" />
          <div className="skeleton w-32 h-4 mx-auto" />
        </div>
      </div>
    );
  }

  const related = allProducts
  .filter((p) => p.category === product.category && p.id !== product.id)
  .slice(0, 4);

  const handleAddToInquiry = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="pt-20 min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-5 border-b border-border">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span className="text-border">/</span>
          <Link href="/shop" className="hover:text-foreground transition-colors">
            Shop
          </Link>
          <span className="text-border">/</span>
          <span className="text-accent">{product.category}</span>
          <span className="text-border">/</span>
          <span className="text-foreground font-medium truncate max-w-xs">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Gallery */}
          <div className="flex flex-col gap-4">
            {/* Main Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary">
              <AppImage
                src={product.images[activeImage] ?? product.image}
                alt={product.imageAlt}
                fill
                priority
                className="object-cover transition-opacity duration-500"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {product.badge}
                </span>
              )}
            </div>
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activeImage === i ? 'border-accent' : 'border-border hover:border-accent/50'
                    }`}
                  >
                    <AppImage
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-accent text-xs font-bold uppercase tracking-widest mb-2">
                {product.category}
              </p>
              <h1 className="font-display text-4xl italic text-foreground mb-3 leading-tight">
                {product.name}
              </h1>
              <StarRating rating={product.rating} reviews={product.reviews} />
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-bold text-foreground">
                ${product.price.toLocaleString()}
              </span>
              <span
                className={`text-sm px-3 py-1 rounded-full font-medium ${
                  product.inStock ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
                }`}
              >
                {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
              </span>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed border-t border-b border-border py-5">
              {product.description}
            </p>

            {/* Color Selection */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-foreground mb-3">
                Color:{' '}
                <span className="text-accent font-medium normal-case tracking-normal">
                  {selectedColor}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                      selectedColor === color
                        ? 'border-accent bg-accent text-accent-foreground'
                        : 'border-border text-muted-foreground hover:border-accent hover:text-accent'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <p className="text-xs font-bold uppercase tracking-widest text-foreground">Qty:</p>
              <div className="flex items-center border border-border rounded-full overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14" />
                  </svg>
                </button>
                <span className="w-10 text-center text-sm font-semibold text-foreground">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToInquiry}
                className={`flex-1 btn-primary justify-center ${added ? '!bg-green-600' : ''}`}
              >
                {added ? (
                  <>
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
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    Added to Inquiry
                  </>
                ) : (
                  'Request Quote'
                )}
              </button>
              <a
                href={`https://wa.me/1234567890?text=I'd like to order: ${encodeURIComponent(
                  product.name
                )} - Color: ${encodeURIComponent(selectedColor)} - Qty: ${quantity}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 bg-[#25D366] text-white rounded-full text-sm font-semibold hover:bg-[#1DA851] transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Order via WhatsApp
              </a>
            </div>

            <a
              href="tel:+11234567890"
              className="flex items-center gap-3 p-4 bg-secondary border border-border rounded-xl hover:border-accent/40 transition-all group"
            >
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6.06 6.06l.98-.98a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Speak to a specialist</p>
                <p className="text-sm font-semibold text-foreground">+1 (234) 567-890</p>
              </div>
            </a>

            {/* Specs */}
            <div className="border border-border rounded-2xl overflow-hidden">
              <div className="bg-secondary px-5 py-3 border-b border-border">
                <h3 className="text-xs font-bold uppercase tracking-widest text-accent">
                  Specifications
                </h3>
              </div>
              <div className="divide-y divide-border">
                {[
                  ['Dimensions', product.dimensions],
                  ['Material', product.material],
                  ['Style', product.style],
                  ['Weight', product.weight],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-start px-5 py-3 gap-4">
                    <span className="text-xs font-medium text-muted-foreground w-24 flex-shrink-0 pt-0.5">
                      {label}
                    </span>
                    <span className="text-sm text-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-20 pt-12 border-t border-border">
            <div className="flex items-end justify-between mb-10">
              <div>
                <div className="section-divider mb-3" />
                <h2 className="font-display text-3xl italic text-foreground">You May Also Like</h2>
              </div>
              <Link
                href="/shop"
                className="text-xs font-bold uppercase tracking-wider text-foreground border-b border-border hover:border-foreground pb-1 transition-all"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/product-detail?id=${p.id}`}
                  className="group bg-card rounded-2xl overflow-hidden card-lift border border-border/50 flex flex-col"
                >
                  <div className="relative aspect-[4/3] product-image-zoom">
                    <AppImage
                      src={p.image}
                      alt={p.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 25vw"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-accent font-medium uppercase tracking-wider mb-1">
                      {p.category}
                    </p>
                    <h3 className="font-display text-base italic text-foreground mb-2 leading-tight">
                      {p.name}
                    </h3>
                    <span className="text-lg font-bold text-foreground">
                      ${p.price.toLocaleString()}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
