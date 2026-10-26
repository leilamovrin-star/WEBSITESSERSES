'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

const stats = [
  { value: '$412K', label: 'Median US home price, Q2 2026', accent: true },
  { value: '6.8%', label: 'Average 30-yr fixed mortgage rate', accent: false },
  { value: '5.2%', label: 'National avg gross rental yield', accent: false },
  { value: '73M', label: 'Renter households in the US', accent: false },
];

export default function StatsCard() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef?.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add('revealed');
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    section?.classList?.add('section-reveal-init');
    observer?.observe(section);
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-8 pb-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-primary rounded-card-xl p-12 md:p-20 relative overflow-hidden">
          {/* Glow */}
          <div
            className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(181,129,58,0.12) 0%, transparent 70%)' }}
            aria-hidden="true"
          />

          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <div className="space-y-8">
              <span className="section-num text-white block">02/</span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight tracking-tighter">
                The market doesn&apos;t wait.
                <br />
                <span className="text-accent">Neither should your analysis.</span>
              </h2>
              <p className="text-lg text-white/45 max-w-md leading-relaxed">
                Real estate is the #1 wealth-building vehicle in America — but only
                for those who understand the numbers. EstateIQ puts every metric at your fingertips, free.
              </p>
              <Link
                href="/glossary"
                className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-xl group"
              >
                Learn the Terms
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Right: Stats grid */}
            <div className="grid grid-cols-2 gap-8">
              {stats?.map((stat, i) => (
                <div key={i} className="space-y-2">
                  <p className={`text-4xl md:text-5xl font-extrabold ${stat?.accent ? 'text-accent' : 'text-white'}`}>
                    {stat?.value}
                  </p>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-white/35 leading-relaxed">
                    {stat?.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}