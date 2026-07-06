import React, { Suspense } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import ProductDetailClient from '@/app/product-detail/components/ProductDetailClient';

export default function ProductDetailPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center">
            <div className="animate-pulse text-amber-700">Loading product...</div>
          </div>
        }
      >
        <ProductDetailClient />
      </Suspense>
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
