import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CalculatorsHub from '@/app/calculators/components/CalculatorsHub';

export const metadata = {
  title: 'EstateIQ Calculators — Mortgage, ROI, Cap Rate & More',
  description: 'Free real-time real estate calculators: mortgage payment, ROI, cap rate, and rental yield. Instant results, no signup.',
};

export default function CalculatorsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header variant="solid" />
      <CalculatorsHub />
      <Footer />
    </main>
  );
}