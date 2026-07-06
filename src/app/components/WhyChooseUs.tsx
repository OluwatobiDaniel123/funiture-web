'use client';

import React, { useEffect, useRef } from 'react';

const features = [
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Quality Craftsmanship',
    description:
      'Every piece is built by master artisans using responsibly sourced hardwoods and premium materials that last generations.',
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="1" y="3" width="15" height="13" rx="1" />
        <path d="M16 8h4l3 5v3h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: 'Free White-Glove Delivery',
    description:
      'Complimentary delivery and professional in-home assembly on all orders over $1,500. We handle everything.',
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    title: '5-Year Warranty',
    description:
      'Industry-leading coverage on all structural components and frames. We stand behind every piece we make.',
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    ),
    title: 'Expert Design Consultation',
    description:
      'Free one-on-one sessions with our certified interior designers to help you create your dream space.',
  },
];

export default function WhyChooseUs() {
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
    <section ref={sectionRef} className="why-section py-24 bg-foreground relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-5 bg-noise pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <div className="w-12 h-0.5 bg-accent mb-4" />
            <p className="text-accent text-xs font-bold tracking-widest uppercase mb-3">
              Our Promise
            </p>

            <h2 className="font-display text-section-title text-primary-foreground">
              Why Choose <span className="italic gold-gradient-text">LuxeHome</span>
            </h2>
          </div>

          <p className="text-white/50 text-sm font-light max-w-xs leading-relaxed">
            We believe exceptional furniture should come with exceptional service. Every detail,
            considered.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="feature-card group bg-foreground p-8 flex flex-col gap-6 hover:bg-white/5 transition-all duration-500 relative overflow-hidden"
              style={{
                transitionDelay: `${index * 120}ms`,
              }}
            >
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-500 group-hover:rotate-6">
                {feature.icon}
              </div>

              <div>
                <h3 className="font-display text-xl italic text-primary-foreground mb-3">
                  {feature.title}
                </h3>

                <p className="text-white/50 text-sm font-light leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Component Styles */}
      <style jsx>{`
        .why-section {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .why-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .feature-card {
          opacity: 0;
          transform: translateY(40px);
        }

        .feature-card.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
