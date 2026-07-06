'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef?.current;
    if (!section) return;
    const timer = setTimeout(() => section?.classList?.add('is-visible'), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c"
          alt="Luxurious living room with premium furniture in warm neutral tones, bright airy interior design"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-foreground/20 mix-blend-multiply" />
        <div className="absolute inset-0 hero-mask" />
      </div>
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 pt-40 w-full">
        <div className="flex flex-col lg:flex-row items-end gap-12 lg:gap-20">
          {/* Left: Text */}
          <div className="lg:w-7/12">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-dark border border-accent/30 text-primary-foreground text-xs font-medium tracking-widest uppercase mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              New 2026 Collection Available
            </div>

            <h1 className="font-display text-hero text-white mb-6 drop-shadow-lg">
              Premium Furniture
              <br />
              <span className="italic font-light opacity-90">for Modern Living</span>
            </h1>

            <p className="text-white/80 text-lg font-light mb-10 max-w-xl leading-relaxed drop-shadow-md">
              Furnish your home with handcrafted pieces that blend timeless elegance with
              contemporary comfort. Every detail, considered.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/shop" className="btn-primary shadow-xl shadow-foreground/20">
                Browse Collection
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/homepage#contact"
                className="btn-outline border-white/40 text-white hover:bg-white hover:text-foreground"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Right: Stats */}
          <div className="hidden lg:flex lg:w-5/12 flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-dark border border-white/10 p-6 rounded-2xl text-white">
                <div className="font-display text-3xl italic mb-1">2,400+</div>
                <div className="text-xs text-white/60 font-medium uppercase tracking-wider">
                  Premium Pieces
                </div>
              </div>
              <div className="bg-background/92 backdrop-blur-xl border border-white/20 p-6 rounded-2xl text-foreground">
                <div className="font-display text-3xl italic mb-1">15yr</div>
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                  Craftsmanship
                </div>
              </div>
              <div className="bg-background/92 backdrop-blur-xl border border-white/20 p-6 rounded-2xl text-foreground col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-display text-3xl italic mb-1">98%</div>
                    <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                      Customer Satisfaction
                    </div>
                  </div>
                  <div className="flex -space-x-2">
                    {[
                      'photo-1494790108377-be9c29b29330',
                      'photo-1507003211169-0a1dd7228f2d',
                      'photo-1438761681033-6461ffad8d80',
                    ]?.map((id, i) => (
                      <div
                        key={i}
                        className="w-9 h-9 rounded-full overflow-hidden border-2 border-white"
                      >
                        <AppImage
                          src={`https://images.unsplash.com/${id}?w=80&h=80&fit=crop&crop=face`}
                          alt="Happy customer portrait"
                          width={36}
                          height={36}
                          className="object-cover w-full h-full"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50">
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
