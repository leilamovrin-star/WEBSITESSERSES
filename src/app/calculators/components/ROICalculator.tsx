'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';

interface ROIInputs {
  purchasePrice: string;
  closingCosts: string;
  renovationCosts: string;
  annualRent: string;
  annualExpenses: string;
  annualAppreciation: string;
  holdingYears: string;
}

function formatCurrency(val: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
}

function formatPercent(val: number, decimals = 1): string {
  return val.toFixed(decimals) + '%';
}

export default function ROICalculator() {
  const [inputs, setInputs] = useState<ROIInputs>({
    purchasePrice: '350000',
    closingCosts: '10500',
    renovationCosts: '15000',
    annualRent: '28800',
    annualExpenses: '8400',
    annualAppreciation: '3.5',
    holdingYears: '5',
  });

  const handleChange = useCallback((field: keyof ROIInputs, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  }, []);

  const calc = () => {
    const purchase = parseFloat(inputs.purchasePrice) || 0;
    const closing = parseFloat(inputs.closingCosts) || 0;
    const reno = parseFloat(inputs.renovationCosts) || 0;
    const rent = parseFloat(inputs.annualRent) || 0;
    const expenses = parseFloat(inputs.annualExpenses) || 0;
    const appreciation = parseFloat(inputs.annualAppreciation) || 0;
    const years = parseFloat(inputs.holdingYears) || 1;

    const totalInvestment = purchase + closing + reno;
    const annualNOI = rent - expenses;
    const totalCashFlow = annualNOI * years;
    const salePrice = purchase * Math.pow(1 + appreciation / 100, years);
    const appreciationGain = salePrice - purchase;
    const totalReturn = totalCashFlow + appreciationGain;
    const roi = totalInvestment > 0 ? (totalReturn / totalInvestment) * 100 : 0;
    const annualROI = roi / years;
    const cashOnCash = totalInvestment > 0 ? (annualNOI / totalInvestment) * 100 : 0;

    return { totalInvestment, annualNOI, totalCashFlow, appreciationGain, totalReturn, roi, annualROI, cashOnCash, salePrice };
  };

  const r = calc();

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      {/* Inputs */}
      <div className="lg:col-span-3 bg-card rounded-card-lg p-8 md:p-10 border border-border shadow-sm">
        <h2 className="text-2xl font-extrabold text-foreground tracking-tight mb-2">Return on Investment (ROI)</h2>
        <p className="text-sm text-muted mb-8 leading-relaxed">
          Calculate total ROI including cash flow and appreciation over your holding period.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { field: 'purchasePrice', label: 'Purchase Price ($)', placeholder: '350000' },
            { field: 'closingCosts', label: 'Closing Costs ($)', placeholder: '10500' },
            { field: 'renovationCosts', label: 'Renovation Costs ($)', placeholder: '15000' },
            { field: 'annualRent', label: 'Annual Rental Income ($)', placeholder: '28800' },
            { field: 'annualExpenses', label: 'Annual Operating Expenses ($)', placeholder: '8400' },
            { field: 'annualAppreciation', label: 'Annual Appreciation Rate (%)', placeholder: '3.5' },
          ].map(({ field, label, placeholder }) => (
            <div key={field} className="space-y-2">
              <label className="text-[11px] font-black uppercase tracking-widest text-muted block">{label}</label>
              <input
                type="number"
                value={inputs[field as keyof ROIInputs]}
                onChange={(e) => handleChange(field as keyof ROIInputs, e.target.value)}
                className="calc-input w-full px-4 py-3.5 rounded-xl text-foreground font-semibold text-base"
                placeholder={placeholder}
                min="0"
                step={field === 'annualAppreciation' ? '0.1' : '1'}
              />
            </div>
          ))}

          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest text-muted block">Holding Period (years)</label>
            <select
              value={inputs.holdingYears}
              onChange={(e) => handleChange('holdingYears', e.target.value)}
              className="calc-input w-full px-4 py-3.5 rounded-xl text-foreground font-semibold text-base cursor-pointer"
            >
              {[1, 2, 3, 5, 7, 10, 15, 20].map((y) => (
                <option key={y} value={y}>{y} year{y > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-8 p-4 bg-secondary rounded-xl border border-border">
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted mb-1">Methodology</p>
          <p className="text-sm text-muted leading-relaxed">
            ROI = (Total Cash Flow + Appreciation Gain) ÷ Total Investment × 100.{' '}
            <Link href="/glossary" className="text-accent underline underline-offset-2">Learn ROI →</Link>
          </p>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-2 flex flex-col gap-5">
        <div className="bg-primary rounded-card-lg p-8 relative overflow-hidden">
          <div
            className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(181,129,58,0.15) 0%, transparent 70%)' }}
            aria-hidden="true"
          />
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-2">Total ROI</p>
          <p className="text-5xl font-extrabold text-white tracking-tight">{formatPercent(r.roi)}</p>
          <p className="text-sm text-white/40 mt-1 font-medium">over {inputs.holdingYears} year{parseInt(inputs.holdingYears) > 1 ? 's' : ''}</p>
        </div>

        <div className="bg-card rounded-card-lg p-8 border border-border shadow-sm space-y-4">
          <p className="text-[11px] font-black uppercase tracking-widest text-muted">Key Metrics</p>
          {[
            { label: 'Annual ROI', value: formatPercent(r.annualROI) },
            { label: 'Cash-on-Cash Return', value: formatPercent(r.cashOnCash) },
            { label: 'Annual NOI', value: formatCurrency(r.annualNOI) },
            { label: 'Total Cash Flow', value: formatCurrency(r.totalCashFlow) },
          ].map((row) => (
            <div key={row.label} className="flex justify-between items-center py-2 border-b border-border last:border-0">
              <span className="text-sm font-semibold text-muted">{row.label}</span>
              <span className="text-sm font-extrabold text-foreground">{row.value}</span>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-card-lg p-8 border border-border shadow-sm space-y-4">
          <p className="text-[11px] font-black uppercase tracking-widest text-muted">Investment Summary</p>
          {[
            { label: 'Total Investment', value: formatCurrency(r.totalInvestment) },
            { label: 'Appreciation Gain', value: formatCurrency(r.appreciationGain) },
            { label: 'Projected Sale Price', value: formatCurrency(r.salePrice) },
            { label: 'Total Return', value: formatCurrency(r.totalReturn), accent: true },
          ].map((row) => (
            <div key={row.label} className="flex justify-between items-center py-2 border-b border-border last:border-0">
              <span className="text-sm font-semibold text-muted">{row.label}</span>
              <span className={`text-sm font-extrabold ${row.accent ? 'text-accent' : 'text-foreground'}`}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}