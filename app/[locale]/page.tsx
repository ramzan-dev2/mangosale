'use client';

import { useTranslations } from 'next-intl';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ContentBoost from '@/components/ContentBoost';
import ProductGrid from '@/components/ProductGrid';
import VarietiesSection from '@/components/VarietiesSection';
import Footer from '@/components/Footer';

export default function Home() {
  const t = useTranslations();

  return (
    <div className="min-h-screen bg-gradient-to-b from-darker via-dark to-darker">
      <Header />
      <Hero />
      <ContentBoost />
      <ProductGrid />
      <VarietiesSection />
      <Footer />
    </div>
  );
}
