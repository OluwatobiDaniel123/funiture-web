'use client';
import React, { useState } from 'react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="py-24 bg-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-noise pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-2xl mx-auto px-6 text-center relative z-10">
        <div className="section-divider mx-auto mb-4" />
        <p className="text-accent text-xs font-bold tracking-widest uppercase mb-4">
          Stay Inspired
        </p>
        <h2 className="font-display text-section-title text-primary-foreground mb-4">
          Join the LuxeHome <span className="italic">Circle</span>
        </h2>
        <p className="text-white/50 text-sm font-light mb-10 leading-relaxed">
          Get exclusive access to new arrivals, interior design inspiration, and members-only offers
          delivered to your inbox.
        </p>

        {submitted ? (
          <div className="bg-white/5 border border-accent/30 rounded-2xl p-8 text-center">
            <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#A18058"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <p className="text-primary-foreground font-display italic text-xl mb-2">
              Welcome to the Circle
            </p>
            <p className="text-white/50 text-sm">
              Thank you for subscribing. Expect something beautiful in your inbox soon.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-3.5 text-sm text-primary-foreground placeholder-white/30 outline-none focus:border-accent/50 transition-colors"
            />
            <button type="submit" className="btn-accent flex-shrink-0">
              Subscribe
            </button>
          </form>
        )}

        <p className="text-white/30 text-xs mt-4">No spam. Unsubscribe anytime.</p>
      </div>
    </section>
  );
}
