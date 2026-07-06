import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top: Brand + Links */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 mb-12">
          {/* Brand */}
          <div className="lg:w-1/3">
            <div className="flex items-center gap-3 mb-5">
              <AppLogo size={36} />
              <span className="font-display text-xl italic text-foreground">LuxeHome</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-xs">
              Curating premium furniture for discerning homeowners since 2009. Quality,
              craftsmanship, and beauty in every piece.
            </p>
            <div className="flex gap-3">
              {['instagram', 'pinterest', 'facebook']?.map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-full bg-secondary border border-border flex items-center justify-center text-muted-foreground hover:bg-foreground hover:text-primary-foreground hover:border-foreground transition-all duration-300"
                  aria-label={social}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {social === 'instagram' && (
                      <>
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </>
                    )}
                    {social === 'pinterest' && (
                      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.03-2.83.19-.77 1.27-5.37 1.27-5.37s-.32-.65-.32-1.61c0-1.51.88-2.64 1.97-2.64.93 0 1.38.7 1.38 1.53 0 .93-.59 2.33-.9 3.62-.26 1.08.53 1.95 1.58 1.95 1.9 0 3.17-2.44 3.17-5.34 0-2.19-1.48-3.86-4.16-3.86-3.05 0-4.94 2.27-4.94 4.82 0 .88.26 1.49.66 1.97.18.22.21.3.14.56-.05.18-.16.62-.2.79-.07.26-.27.35-.5.25-1.4-.57-2.05-2.12-2.05-3.86 0-2.87 2.43-6.33 7.24-6.33 3.87 0 6.43 2.81 6.43 5.82 0 3.99-2.21 6.99-5.46 6.99-1.09 0-2.12-.59-2.47-1.25l-.68 2.62c-.25.95-.91 2.14-1.36 2.86.97.29 2 .45 3.06.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                    )}
                    {social === 'facebook' && (
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    )}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-16">
            <div>
              <h4 className="text-accent text-xs font-bold uppercase tracking-widest mb-5">Shop</h4>
              <ul className="space-y-3">
                {['Living Room', 'Bedroom', 'Dining Room', 'Office', 'Outdoor']?.map((item) => (
                  <li key={item}>
                    <Link
                      href="/shop"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-accent text-xs font-bold uppercase tracking-widest mb-5">
                Company
              </h4>
              <ul className="space-y-3">
                {['About Us', 'Craftsmanship', 'Sustainability', 'Careers', 'Press']?.map(
                  (item) => (
                    <li key={item}>
                      <Link
                        href="/"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div>
              <h4 className="text-accent text-xs font-bold uppercase tracking-widest mb-5">
                Support
              </h4>
              <ul className="space-y-3">
                {['Contact Us', 'FAQ', 'Delivery Info', 'Returns', 'Privacy Policy']?.map(
                  (item) => (
                    <li key={item}>
                      <Link
                        href="/"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm">© 2026 LuxeHome. All rights reserved.</p>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span>Free delivery on orders over $1,500</span>
          </div>
          <div className="flex gap-4">
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
