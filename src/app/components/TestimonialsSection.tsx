'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const testimonials = [
  {
    quote:
      'The quality exceeded every expectation. Our living room sofa is the centrepiece of our home — guests always ask where we got it. Absolutely worth every penny.',
    name: 'Margaret Sullivan',
    title: 'Interior Designer, New York',
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_13a632e62-1774976346382.png',
    rating: 5,
  },
  {
    quote:
      "LuxeHome's consultation service transformed our dining room. They understood our vision immediately and delivered furniture that felt custom-made for our space.",
    name: 'David & Patricia Chen',
    title: 'Homeowners, San Francisco',
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_124ff98cd-1782388733142.png',
    rating: 5,
  },
  {
    quote:
      'The white-glove delivery team was professional and meticulous. They assembled everything perfectly and left our home spotless. An outstanding end-to-end experience.',
    name: 'Amara Okonkwo',
    title: 'Architect, Chicago',
    avatar: 'https://img.rocket.new/generatedImages/rocket_gen_img_136bc083a-1783096092778.png',
    rating: 5,
  },
];

export default function TestimonialsSection() {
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
      className="testimonials-section py-24 bg-secondary relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 opacity-5 bg-noise pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-divider mx-auto mb-4" />

          <p className="text-accent text-xs font-bold tracking-widest uppercase mb-3">
            Client Stories
          </p>

          <h2 className="font-display text-section-title text-foreground">What Our Clients Say</h2>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={t.name}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              className="testimonial-card group bg-card rounded-2xl p-8 border border-border flex flex-col gap-6 transition-all duration-500 hover:-translate-y-2 hover:border-accent/40 hover:shadow-2xl"
              style={{
                transitionDelay: `${index * 120}ms`,
              }}
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg
                    key={i}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="#A18058"
                    stroke="#A18058"
                    strokeWidth="2"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="flex-1 text-foreground/80 text-sm leading-7 font-light italic">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4 pt-5 border-t border-border">
                <div className="overflow-hidden rounded-full w-12 h-12 flex-shrink-0">
                  <AppImage
                    src={t.avatar}
                    alt={`${t.name} portrait`}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <div>
                  <p className="font-semibold text-foreground">{t.name}</p>

                  <p className="text-xs text-muted-foreground mt-1">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        .testimonials-section {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .testimonials-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .testimonial-card {
          opacity: 0;
          transform: translateY(45px);
          transition: opacity 0.7s ease, transform 0.7s ease, box-shadow 0.4s ease,
            border-color 0.4s ease;
        }

        .testimonial-card.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
}
