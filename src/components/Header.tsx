'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Calculators', href: '/calculators' },
  { label: 'Glossary', href: '/glossary' },
];

interface HeaderProps {
  variant?: 'transparent' | 'solid';
}

export default function Header({ variant = 'transparent' }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const isSolid = variant === 'solid' || scrolled;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isSolid
          ? 'py-3 bg-primary/95 backdrop-blur-md border-b border-white/10 shadow-lg'
          : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <AppLogo size={36} />
          <span className="font-extrabold text-lg tracking-tight text-white hidden sm:block">
            EstateIQ
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center pill-nav gap-8 px-8 py-3">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/65 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <Link
          href="/calculators"
          className="hidden md:inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
        >
          Run a Calculation
        </Link>

        {/* Hamburger */}
        <button
          className="md:hidden w-11 h-11 flex flex-col items-center justify-center gap-[5px] group"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 top-0 z-40 bg-primary/97 backdrop-blur-xl flex flex-col items-center justify-center gap-10 md:hidden"
          onClick={() => setMenuOpen(false)}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-2xl font-bold uppercase tracking-widest text-white hover:text-accent transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/calculators"
            className="mt-4 bg-accent text-accent-foreground px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-accent/90 transition-all"
            onClick={() => setMenuOpen(false)}
          >
            Run a Calculation
          </Link>
        </div>
      )}
    </header>
  );
}