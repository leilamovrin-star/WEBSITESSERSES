import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import CalculatorBento from '@/app/components/CalculatorBento';
import StatsCard from '@/app/components/StatsCard';
import GlossaryPreview from '@/app/components/GlossaryPreview';
import HowItWorks from '@/app/components/HowItWorks';
import HomeCTA from '@/app/components/HomeCTA';

export default function HomePage() {
  return (
    <main className="relative overflow-x-hidden">
      <div className="noise-overlay" aria-hidden="true" />
      <Header variant="transparent" />
      <HeroSection />
      <CalculatorBento />
      <StatsCard />
      <GlossaryPreview />
      <HowItWorks />
      <HomeCTA />
      <Footer />
    </main>
  );
}