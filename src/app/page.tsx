import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import HeroSection from '@/app/components/HeroSection';
import CategoriesSection from '@/app/components/CategoriesSection';
import FeaturedProducts from '@/app/components/FeaturedProducts';
import WhyChooseUs from '@/app/components/WhyChooseUs';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import NewsletterSection from '@/app/components/NewsletterSection';
import BrandPartners from '@/app/components/BrandPartners';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <CategoriesSection />
      <FeaturedProducts />
      <WhyChooseUs />
      <TestimonialsSection />
      <BrandPartners />
      <NewsletterSection />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
