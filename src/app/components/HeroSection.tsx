'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const blobRef1 = useRef<HTMLDivElement>(null);
  const blobRef2 = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Entrance animation
    const els = [badgeRef.current, headlineRef.current, subRef.current, ctaRef.current];
    els.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = '0';
      el.style.transform = 'translateY(28px)';
      setTimeout(() => {
        if (!el) return;
        el.style.transition = `opacity 1s cubic-bezier(0.16,1,0.3,1) ${i * 150}ms, transform 1s cubic-bezier(0.16,1,0.3,1) ${i * 150}ms`;
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 200 + i * 150);
    });

    // Mouse parallax
    const onMouseMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const mx = (e.clientX - cx) / cx;
      const my = (e.clientY - cy) / cy;

      if (blobRef1.current) {
        blobRef1.current.style.transform = `translate(${mx * 40}px, ${my * 30}px)`;
      }
      if (blobRef2.current) {
        blobRef2.current.style.transform = `translate(${mx * -25}px, ${my * -20}px)`;
      }
      if (contentRef.current) {
        contentRef.current.style.transform = `rotateY(${mx * 3}deg) rotateX(${-my * 3}deg)`;
      }

      // Magnetic badge
      if (badgeRef.current) {
        const rect = badgeRef.current.getBoundingClientRect();
        const bx = rect.left + rect.width / 2;
        const by = rect.top + rect.height / 2;
        const dx = e.clientX - bx;
        const dy = e.clientY - by;
        const dist = Math.hypot(dx, dy);
        if (dist < 160) {
          badgeRef.current.style.transform = `translate(${dx * 0.14}px, ${dy * 0.14}px)`;
        } else {
          badgeRef.current.style.transform = 'translate(0,0)';
          badgeRef.current.style.transition = 'transform 0.6s cubic-bezier(0.34,1.56,0.64,1)';
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-end pb-20 overflow-hidden"
      style={{ perspective: '1000px' }}>
      
      {/* Background photo */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://images.unsplash.com/photo-1630842855879-67c587ff51db"
          alt="Aerial view of modern city buildings and residential neighborhoods at golden hour, warm sunlight, dark architectural shadows"
          fill
          priority
          className="object-cover"
          style={{ filter: 'brightness(0.48)' }} />
        
        {/* Gradient overlay scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-transparent to-transparent" />
      </div>

      {/* Atmospheric blobs */}
      <div
        ref={blobRef1}
        className="absolute top-1/4 left-1/3 w-[45vw] h-[45vw] blob-primary pointer-events-none z-0"
        style={{ transition: 'transform 1s cubic-bezier(0.16,1,0.3,1)' }}
        aria-hidden="true" />
      
      <div
        ref={blobRef2}
        className="absolute bottom-1/3 right-1/4 w-[35vw] h-[35vw] blob-secondary pointer-events-none z-0"
        style={{ transition: 'transform 1.2s cubic-bezier(0.16,1,0.3,1)' }}
        aria-hidden="true" />
      

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 pt-32">
        <div
          ref={contentRef}
          className="space-y-10"
          style={{ transformStyle: 'preserve-3d', transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1)' }}>
          
          {/* Badge */}
          <div
            ref={badgeRef}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-white/20 shadow-sm">
            
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-white/75">
              Free Investor Tools · No Signup Required
            </span>
          </div>

          {/* Headline */}
          <h1
            ref={headlineRef}
            className="text-hero-xl font-extrabold text-white uppercase">
            
            Invest
            <br />
            <span className="text-gradient-gold">Smarter.</span>
          </h1>

          {/* Sub */}
          <p
            ref={subRef}
            className="text-lg md:text-xl text-white/60 max-w-lg leading-relaxed font-medium">
            
            Mortgage calculators, ROI analysis, cap rate tools, and a plain-English
            glossary — everything you need to evaluate real estate deals with confidence.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-col sm:flex-row items-start gap-4">
            <Link
              href="/calculators"
              className="inline-flex items-center gap-3 bg-accent text-accent-foreground px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-xl shadow-accent/20 group">
              
              Open Calculators
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/glossary"
              className="inline-flex items-center gap-3 bg-white/15 backdrop-blur-md border border-white/25 text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-white/25 transition-all duration-200">
              
              Browse Glossary
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 opacity-50">
        <span className="text-[9px] uppercase tracking-[0.5em] text-white font-bold">Scroll</span>
        <div className="w-[1px] h-10 bg-white/20 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full h-1/2 bg-accent"
            style={{ animation: 'scrollBar 1.8s ease-in-out infinite' }} />
          
        </div>
      </div>

      <style>{`
        @keyframes scrollBar {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>);

}