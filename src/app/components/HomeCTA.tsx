'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

export default function HomeCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);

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
    <section className="py-8 pb-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div
          ref={sectionRef}
          className="bg-primary rounded-card-xl p-16 md:p-28 text-center relative overflow-hidden"
        >
          {/* Glow blobs */}
          <div
            className="absolute -top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(181,129,58,0.1) 0%, transparent 70%)' }}
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-8">
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/35">
              Start Now · Free · No Account
            </span>
            <h2 className="text-5xl md:text-8xl font-extrabold tracking-tighter uppercase italic text-white leading-none">
              Run your
              <br />
              <span className="text-gradient-gold">first analysis.</span>
            </h2>
            <p className="text-lg text-white/45 max-w-lg mx-auto leading-relaxed">
              Pick a calculator, enter your numbers, and get instant results.
              No jargon. No signup. No cost.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-4">
              <Link
                href="/calculators"
                className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-2xl group"
              >
                Open Calculators
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/glossary"
                className="inline-flex items-center gap-3 border border-white/20 text-white px-10 py-5 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white/10 transition-all duration-200"
              >
                Browse Glossary
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}