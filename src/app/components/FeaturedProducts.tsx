'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import { featuredProducts } from '@/data/products';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill={star <= Math.round(rating) ? '#A18058' : 'none'}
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

// export default function FeaturedProducts() {
//   const sectionRef = useRef<HTMLElement>(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-visible')),
//       { threshold: 0.08 }
//     );
//     const el = sectionRef.current;
//     if (el) observer.observe(el);
//     return () => {
//       if (el) observer.unobserve(el);
//     };
//   }, []);

//   return (
//     <section ref={sectionRef} className="py-24 bg-secondary">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6 reveal-up">
//           <div>
//             <div className="section-divider mb-4" />
//             <p className="text-accent text-xs font-bold tracking-widest uppercase mb-3">
//               Handpicked for You
//             </p>
//             <h2 className="font-display text-section-title text-foreground">Featured Collection</h2>
//           </div>
//           <Link
//             href="/shop"
//             className="text-xs font-bold uppercase tracking-wider text-foreground border-b border-border hover:border-foreground pb-1 transition-all inline-flex items-center gap-2 group"
//           >
//             View All Products
//             <svg
//               width="14"
//               height="14"
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               className="group-hover:translate-x-1 transition-transform"
//             >
//               <path d="M7 17L17 7M17 7H7M17 7v10" />
//             </svg>
//           </Link>
//         </div>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
//           {featuredProducts.slice(0, 4).map((product) => (
//             <div
//               key={product.id}
//               className="group bg-card rounded-2xl overflow-hidden card-lift border border-border/50 shine-card"
//             >
//               {/* Image */}
//               <div className="relative aspect-[4/3] product-image-zoom">
//                 <AppImage
//                   src={product.image}
//                   alt={product.imageAlt}
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
//                 />
//                 {product.badge && (
//                   <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
//                     {product.badge}
//                   </span>
//                 )}
//                 {/* Overlay actions */}
//                 <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
//                 <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
//                   <Link
//                     href={`/product-detail?id=${product.id}`}
//                     className="flex-1 bg-background/95 backdrop-blur-sm text-foreground text-xs font-semibold py-2 rounded-full text-center hover:bg-foreground hover:text-primary-foreground transition-colors"
//                   >
//                     View Details
//                   </Link>
//                   <a
//                     href={`https://wa.me/1234567890?text=I'm interested in ${encodeURIComponent(
//                       product.name
//                     )}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="w-9 h-9 bg-[#25D366] rounded-full flex items-center justify-center flex-shrink-0"
//                   >
//                     <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
//                       <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
//                     </svg>
//                   </a>
//                 </div>
//               </div>

//               {/* Info */}
//               <div className="p-5">
//                 <p className="text-xs text-accent font-medium uppercase tracking-wider mb-1">
//                   {product.category}
//                 </p>
//                 <h3 className="font-display text-lg italic text-foreground mb-2 leading-tight">
//                   {product.name}
//                 </h3>
//                 <StarRating rating={product.rating} />
//                 <div className="flex items-center justify-between mt-3">
//                   <span className="text-xl font-bold text-foreground">
//                     ${product.price.toLocaleString()}
//                   </span>
//                   <span
//                     className={`text-xs px-2 py-1 rounded-full font-medium ${
//                       product.inStock ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-600'
//                     }`}
//                   >
//                     {product.inStock ? 'In Stock' : 'Out of Stock'}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

export default function FeaturedProducts() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.15,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="featured-products py-24 bg-secondary relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5 bg-noise pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6">
          <div>
            <div className="section-divider mb-4" />

            <p className="text-accent text-xs font-bold tracking-widest uppercase mb-3">
              Handpicked for You
            </p>

            <h2 className="font-display text-section-title text-foreground">Featured Collection</h2>
          </div>

          <Link
            href="/shop"
            className="text-xs font-bold uppercase tracking-wider text-foreground border-b border-border hover:border-foreground pb-1 transition-all inline-flex items-center gap-2 group"
          >
            View All Products
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:translate-x-1 transition-transform"
            >
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </Link>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 4).map((product, index) => (
            <div
              key={product.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="product-card group bg-card rounded-2xl overflow-hidden border border-border/50 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:border-accent/40"
              style={{
                transitionDelay: `${index * 120}ms`,
              }}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <AppImage
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width:640px)100vw,(max-width:1024px)50vw,25vw"
                />

                {product.badge && (
                  <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider transition-transform duration-500 group-hover:scale-105">
                    {product.badge}
                  </span>
                )}

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />

                <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 translate-y-5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <Link
                    href={`/product-detail?id=${product.id}`}
                    className="flex-1 rounded-full bg-background/95 backdrop-blur-sm py-2 text-center text-xs font-semibold hover:bg-foreground hover:text-primary-foreground transition-colors"
                  >
                    View Details
                  </Link>

                  <a
                    href={`https://wa.me/1234567890?text=I'm interested in ${encodeURIComponent(
                      product.name
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <p className="text-xs uppercase tracking-wider text-accent font-medium mb-1">
                  {product.category}
                </p>

                <h3 className="font-display text-lg italic text-foreground mb-2 leading-tight transition-colors group-hover:text-accent">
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
          ))}
        </div>
      </div>

      <style jsx>{`
        .featured-products {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .featured-products.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .product-card {
          opacity: 0;
          transform: translateY(45px);
          transition: opacity 0.7s ease, transform 0.7s ease, box-shadow 0.4s ease,
            border-color 0.4s ease;
        }

        .product-card.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
