'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

const categories = [
  {
    name: 'Living Room',
    count: 248,
    image: 'https://images.unsplash.com/photo-1732528705398-996403b8db61',
    alt: 'Modern living room with plush sofa and warm lighting, neutral tones',
    span: 'md:col-span-2',
  },
  {
    name: 'Bedroom',
    count: 186,
    image: 'https://images.unsplash.com/photo-1617098900591-3f90928e8c54',
    alt: 'Elegant bedroom with upholstered bed and soft bedding, calm atmosphere',
    span: 'md:col-span-1',
  },
  {
    name: 'Dining Room',
    count: 142,
    image: 'https://images.unsplash.com/photo-1628745423029-59d3491c0b44',
    alt: 'Sophisticated dining room with wooden table and modern chairs',
    span: 'md:col-span-1',
  },
  {
    name: 'Office',
    count: 95,
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_13e5f6f05-1768529075494.png',
    alt: 'Premium home office with ergonomic desk and minimalist design',
    span: 'md:col-span-1',
  },
  {
    name: 'Outdoor',
    count: 78,
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_13eeb1d95-1772218505274.png',
    alt: 'Luxurious outdoor patio furniture on a sunny terrace',
    span: 'md:col-span-2',
  },
];

export default function CategoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-visible')),
      { threshold: 0.1 }
    );
    const el = sectionRef?.current;
    if (el) observer?.observe(el);
    return () => {
      if (el) observer?.unobserve(el);
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6 reveal-up">
          <div>
            <div className="section-divider mb-4" />
            <p className="text-accent text-xs font-bold tracking-widest uppercase mb-3">
              Browse by Room
            </p>
            <h2 className="font-display text-section-title text-foreground">Shop by Category</h2>
          </div>
          <Link
            href="/shop"
            className="text-xs font-bold uppercase tracking-wider text-foreground border-b border-border hover:border-foreground pb-1 transition-all inline-flex items-center gap-2 group"
          >
            View All Categories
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

        {/* BENTO GRID AUDIT:
            Array has 5 cards: [Living Room cs-2, Bedroom cs-1, Dining cs-1, Office cs-1, Outdoor cs-2]
            Row 1: [col-1: LivingRoom cs-2] [col-3: Bedroom cs-1]
            Row 2: [col-1: Dining cs-1] [col-2: Office cs-1] [col-3: Outdoor cs-2 — fills col3 already from row2]
            Wait — 3-col grid:
            Row 1: [col-1-2: LivingRoom cs-2] [col-3: Bedroom cs-1]
            Row 2: [col-1: Dining cs-1] [col-2: Office cs-1] [col-3: Outdoor cs-1]
            Row 3: [col-1-3: — need 1 more card]
            
            Revised: 5 cards, 3-col:
            Row 1: [LivingRoom cs-2] [Bedroom cs-1]
            Row 2: [Dining cs-1] [Office cs-1] [Outdoor cs-1]
            Placed 5/5 ✓
           */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card: Living Room — col-span-2 */}
          <div className="md:col-span-2 group relative h-72 rounded-2xl overflow-hidden cursor-pointer shine-card">
            <AppImage
              src={categories?.[0]?.image}
              alt={categories?.[0]?.alt}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 66vw"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h3 className="font-display text-2xl italic mb-1">{categories?.[0]?.name}</h3>
              <p className="text-xs text-white/70 uppercase tracking-wider">
                {categories?.[0]?.count} pieces
              </p>
            </div>
            <div className="absolute top-4 right-4 w-9 h-9 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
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
                <path d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </div>
          </div>

          {/* Card: Bedroom — col-span-1 */}
          <div className="md:col-span-1 group relative h-72 rounded-2xl overflow-hidden cursor-pointer shine-card">
            <AppImage
              src={categories?.[1]?.image}
              alt={categories?.[1]?.alt}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h3 className="font-display text-2xl italic mb-1">{categories?.[1]?.name}</h3>
              <p className="text-xs text-white/70 uppercase tracking-wider">
                {categories?.[1]?.count} pieces
              </p>
            </div>
          </div>

          {/* Card: Dining Room — col-span-1 */}
          <div className="md:col-span-1 group relative h-72 rounded-2xl overflow-hidden cursor-pointer shine-card">
            <AppImage
              src={categories?.[2]?.image}
              alt={categories?.[2]?.alt}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h3 className="font-display text-2xl italic mb-1">{categories?.[2]?.name}</h3>
              <p className="text-xs text-white/70 uppercase tracking-wider">
                {categories?.[2]?.count} pieces
              </p>
            </div>
          </div>

          {/* Card: Office — col-span-1 */}
          <div className="md:col-span-1 group relative h-72 rounded-2xl overflow-hidden cursor-pointer shine-card">
            <AppImage
              src={categories?.[3]?.image}
              alt={categories?.[3]?.alt}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h3 className="font-display text-2xl italic mb-1">{categories?.[3]?.name}</h3>
              <p className="text-xs text-white/70 uppercase tracking-wider">
                {categories?.[3]?.count} pieces
              </p>
            </div>
          </div>

          {/* Card: Outdoor — col-span-1 */}
          <div className="md:col-span-1 group relative h-72 rounded-2xl overflow-hidden cursor-pointer shine-card">
            <AppImage
              src={categories?.[4]?.image}
              alt={categories?.[4]?.alt}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h3 className="font-display text-2xl italic mb-1">{categories?.[4]?.name}</h3>
              <p className="text-xs text-white/70 uppercase tracking-wider">
                {categories?.[4]?.count} pieces
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
