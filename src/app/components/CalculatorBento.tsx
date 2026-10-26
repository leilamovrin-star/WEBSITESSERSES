'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

const calculators = [
  {
    id: 'mortgage',
    label: '01 / Mortgage',
    title: 'Mortgage Payment',
    desc: 'Calculate your monthly payment based on loan amount, rate, and term.',
    stat: '$2,847',
    statLabel: 'est. monthly on $450K at 7.2%',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    colSpan: 'md:col-span-2',
    bg: 'bg-primary',
    textColor: 'text-white',
    statColor: 'text-accent',
    href: '/calculators?tab=mortgage',
  },
  {
    id: 'roi',
    label: '02 / ROI',
    title: 'Return on Investment',
    desc: 'Measure total returns relative to your initial investment capital.',
    stat: '12.4%',
    statLabel: 'avg annual ROI',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    colSpan: 'md:col-span-1',
    bg: 'bg-card',
    textColor: 'text-foreground',
    statColor: 'text-accent',
    href: '/calculators?tab=roi',
  },
  {
    id: 'caprate',
    label: '03 / Cap Rate',
    title: 'Cap Rate',
    desc: 'Net operating income as a percentage of property value.',
    stat: '5.8%',
    statLabel: 'typical range 4–10%',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    colSpan: 'md:col-span-1',
    bg: 'bg-card',
    textColor: 'text-foreground',
    statColor: 'text-accent',
    href: '/calculators?tab=caprate',
  },
  {
    id: 'yield',
    label: '04 / Yield',
    title: 'Rental Yield',
    desc: 'Annual rental income as a percentage of the property purchase price.',
    stat: '7.1%',
    statLabel: 'gross yield benchmark',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    colSpan: 'md:col-span-3',
    bg: 'bg-secondary',
    textColor: 'text-foreground',
    statColor: 'text-accent',
    href: '/calculators?tab=yield',
  },
];

export default function CalculatorBento() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.bento-card');
    if (!cards) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.delay || '0';
            setTimeout(() => {
              el.classList.add('revealed');
            }, parseInt(delay));
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((card, i) => {
      card.classList.add('stagger-child');
      (card as HTMLElement).dataset.delay = String(i * 100);
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted mb-3 block">
              Investment Tools
            </span>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-foreground leading-none">
              Four calculators.
              <br />
              <span className="text-gradient-gold">Every metric you need.</span>
            </h2>
          </div>
          <Link
            href="/calculators"
            className="inline-flex items-center gap-2 text-sm font-bold text-accent uppercase tracking-widest hover:gap-4 transition-all duration-200 group whitespace-nowrap"
          >
            All Calculators
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/*
          BENTO GRID AUDIT:
          Array has 4 cards: [Mortgage cs-2, ROI cs-1, Cap Rate cs-1, Rental Yield cs-3]
          Desktop (grid-cols-3):
          Row 1: [col-1: Mortgage cs-2] [col-3: ROI cs-1]
          Row 2: [col-1: Cap Rate cs-1] [col-2: Rental Yield cs-2] — wait, yield is cs-3 on desktop
          Revised: grid-cols-3
          Row 1: [Mortgage cs-2] [ROI cs-1]
          Row 2: [Cap Rate cs-1] [Yield cs-2]
          Placed 4/4 ✓
        */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Mortgage — col-span-2 */}
          <Link
            href={calculators[0].href}
            className={`bento-card group ${calculators[0].colSpan} rounded-card-lg p-8 md:p-10 flex flex-col justify-between min-h-[280px] hover-lift cursor-pointer border border-white/10 shadow-lg`}
            style={{ background: 'var(--primary)' }}
          >
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
                  {calculators[0].label}
                </span>
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white">
                  {calculators[0].icon}
                </div>
              </div>
              <svg className="w-5 h-5 text-white/30 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-extrabold text-white tracking-tight">{calculators[0].title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{calculators[0].desc}</p>
              <div className="pt-2 border-t border-white/10">
                <span className="text-3xl font-extrabold text-accent">{calculators[0].stat}</span>
                <span className="ml-2 text-[11px] text-white/40 uppercase tracking-wider">{calculators[0].statLabel}</span>
              </div>
            </div>
          </Link>

          {/* Card 2: ROI — col-span-1 */}
          <Link
            href={calculators[1].href}
            className="bento-card group rounded-card-lg p-8 flex flex-col justify-between min-h-[280px] hover-lift cursor-pointer border border-border shadow-sm bg-card"
          >
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">
                  {calculators[1].label}
                </span>
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground">
                  {calculators[1].icon}
                </div>
              </div>
              <svg className="w-5 h-5 text-muted/40 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-extrabold text-foreground tracking-tight">{calculators[1].title}</h3>
              <p className="text-sm text-muted leading-relaxed">{calculators[1].desc}</p>
              <div className="pt-2 border-t border-border">
                <span className="text-3xl font-extrabold text-accent">{calculators[1].stat}</span>
                <span className="ml-2 text-[11px] text-muted uppercase tracking-wider">{calculators[1].statLabel}</span>
              </div>
            </div>
          </Link>

          {/* Card 3: Cap Rate — col-span-1 */}
          <Link
            href={calculators[2].href}
            className="bento-card group rounded-card-lg p-8 flex flex-col justify-between min-h-[240px] hover-lift cursor-pointer border border-border shadow-sm bg-card"
          >
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">
                  {calculators[2].label}
                </span>
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-foreground">
                  {calculators[2].icon}
                </div>
              </div>
              <svg className="w-5 h-5 text-muted/40 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-extrabold text-foreground tracking-tight">{calculators[2].title}</h3>
              <p className="text-sm text-muted leading-relaxed">{calculators[2].desc}</p>
              <div className="pt-2 border-t border-border">
                <span className="text-3xl font-extrabold text-accent">{calculators[2].stat}</span>
                <span className="ml-2 text-[11px] text-muted uppercase tracking-wider">{calculators[2].statLabel}</span>
              </div>
            </div>
          </Link>

          {/* Card 4: Rental Yield — col-span-2 */}
          <Link
            href={calculators[3].href}
            className="bento-card group md:col-span-2 rounded-card-lg p-8 flex flex-col justify-between min-h-[240px] hover-lift cursor-pointer border border-border shadow-sm bg-secondary"
          >
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-3">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted">
                  {calculators[3].label}
                </span>
                <div className="w-10 h-10 rounded-xl bg-card flex items-center justify-center text-foreground shadow-sm">
                  {calculators[3].icon}
                </div>
              </div>
              <svg className="w-5 h-5 text-muted/40 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-foreground tracking-tight">{calculators[3].title}</h3>
                <p className="text-sm text-muted leading-relaxed max-w-sm">{calculators[3].desc}</p>
              </div>
              <div className="flex-shrink-0 pt-2 md:pt-0 border-t md:border-t-0 md:border-l border-border md:pl-8">
                <span className="text-4xl font-extrabold text-accent">{calculators[3].stat}</span>
                <p className="text-[11px] text-muted uppercase tracking-wider mt-1">{calculators[3].statLabel}</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}