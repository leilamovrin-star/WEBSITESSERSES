import React from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-10">
        {/* Left: Logo + tagline */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <AppLogo size={32} />
            <span className="font-extrabold text-base tracking-tight text-foreground">EstateIQ</span>
          </div>
          <p className="text-sm text-muted font-medium max-w-[220px] leading-relaxed">
            Free tools for smarter real estate decisions.
          </p>
        </div>

        {/* Right: Links */}
        <div className="flex flex-wrap gap-x-10 gap-y-4">
          <Link href="/" className="text-[14px] font-semibold text-muted hover:text-foreground transition-colors">Home</Link>
          <Link href="/calculators" className="text-[14px] font-semibold text-muted hover:text-foreground transition-colors">Calculators</Link>
          <Link href="/glossary" className="text-[14px] font-semibold text-muted hover:text-foreground transition-colors">Glossary</Link>
          <Link href="#" className="text-[14px] font-semibold text-muted hover:text-foreground transition-colors">Privacy</Link>
          <Link href="#" className="text-[14px] font-semibold text-muted hover:text-foreground transition-colors">Terms</Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-[13px] font-semibold text-muted/60">© 2026 EstateIQ. All rights reserved.</p>
        <p className="text-[13px] font-semibold text-muted/60">Educational purposes only. Not financial advice.</p>
      </div>
    </footer>
  );
}