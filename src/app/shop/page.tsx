import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import ShopClient from '@/app/shop/components/ShopClient';

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <ShopClient />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
