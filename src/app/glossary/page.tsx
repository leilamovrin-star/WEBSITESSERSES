import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GlossaryHub from '@/app/glossary/components/GlossaryHub';

export const metadata = {
  title: 'Real Estate Glossary — 40+ Terms Explained | EstateIQ',
  description: 'Plain-English definitions of 40+ real estate terms: mortgage, cap rate, NOI, LTV, amortization, ROI, and more. Free for students and investors.',
};

export default function GlossaryPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header variant="solid" />
      <GlossaryHub />
      <Footer />
    </main>
  );
}