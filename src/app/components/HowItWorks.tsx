'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

const steps = [
{
  num: '01',
  title: 'Pick your calculator',
  desc: 'Choose from mortgage payment, ROI, cap rate, or rental yield. Each tool is purpose-built for a specific investment question.',
  cta: { label: 'See Calculators', href: '/calculators' }
},
{
  num: '02',
  title: 'Enter your numbers',
  desc: 'Input property price, loan terms, rental income, or operating costs. Results update instantly — no waiting, no account required.',
  cta: null
},
{
  num: '03',
  title: 'Understand the result',
  desc: 'Every output links to a plain-English glossary definition so you always know what the number means and how to act on it.',
  cta: { label: 'Browse Glossary', href: '/glossary' }
}];


export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.how-card');
    if (!cards) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.delay || '0';
            setTimeout(() => el.classList.add('revealed'), parseInt(delay));
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );

    cards.forEach((card, i) => {
      card.classList.add('stagger-child');
      (card as HTMLElement).dataset.delay = String(i * 130);
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="space-y-4">
            <span className="section-num text-foreground block">04/</span>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-foreground leading-tight">
              Three steps.
              <br />
              <span className="text-gradient-gold">Any deal analyzed.</span>
            </h2>
          </div>
          <p className="text-base text-muted max-w-sm leading-relaxed md:text-right">
            EstateIQ is designed for clarity — whether you&apos;re running your first
            mortgage calculation or evaluating a multi-unit rental.
          </p>
        </div>

        {/*
           BENTO AUDIT: 3 step cards + 1 image card = 4 total
           Desktop grid-cols-4:
           Row 1: [Step 1 cs-1] [Step 2 cs-1] [Step 3 cs-1] [Image cs-1]
           Placed 4/4 ✓
           Tablet grid-cols-2:
           Row 1: [Step 1] [Step 2]
           Row 2: [Step 3] [Image]
           Placed 4/4 ✓
          */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) =>
          <div
            key={step.num}
            className="how-card bg-card rounded-card-lg p-8 flex flex-col gap-5 border border-border shadow-sm hover-lift">
            
              <div className="flex items-start justify-between">
                <span className="text-5xl font-extrabold text-gradient-gold leading-none">{step.num}</span>
              </div>
              <div className="space-y-3 flex-1">
                <h3 className="text-xl font-extrabold text-foreground tracking-tight leading-snug">{step.title}</h3>
                <p className="text-[15px] text-muted leading-relaxed">{step.desc}</p>
              </div>
              {step.cta &&
            <Link
              href={step.cta.href}
              className="inline-flex items-center gap-2 text-sm font-bold text-accent uppercase tracking-widest hover:gap-4 transition-all duration-200 group mt-auto">
              
                  {step.cta.label}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
            }
            </div>
          )}

          {/* Image card */}
          <div className="how-card rounded-card-lg overflow-hidden border border-border shadow-sm min-h-[280px] relative group">
            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_109182e11-1784360964427.png"
              alt="Person reviewing financial documents and laptop in bright modern office, well-lit, natural daylight"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/60">Built for</span>
              <p className="text-lg font-extrabold text-white tracking-tight mt-1">Every skill level.</p>
            </div>
          </div>
        </div>
      </div>
    </section>);

}