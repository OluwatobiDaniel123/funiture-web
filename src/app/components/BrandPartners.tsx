'use client';
import React from 'react';

const brands = ['Cassina', 'B&B Italia', 'Poliform', 'Minotti', 'Flexform', 'Molteni&C'];

export default function BrandPartners() {
  return (
    <section className="py-16 bg-background border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-bold text-accent tracking-widest uppercase mb-10">
          Trusted Brand Partners
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {brands?.map((brand) => (
            <span
              key={brand}
              className="font-display text-xl italic text-muted-foreground/50 hover:text-accent transition-colors duration-300 cursor-default tracking-tight"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
