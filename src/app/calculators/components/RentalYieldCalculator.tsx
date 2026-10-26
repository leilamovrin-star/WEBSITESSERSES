'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';

interface YieldInputs {
  purchasePrice: string;
  annualRent: string;
  annualExpenses: string;
  annualMortgage: string;
}

function formatCurrency(val: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
}

function formatPercent(val: number): string {
  return val.toFixed(2) + '%';
}

export default function RentalYieldCalculator() {
  const [inputs, setInputs] = useState<YieldInputs>({
    purchasePrice: '420000',
    annualRent: '30000',
    annualExpenses: '7500',
    annualMortgage: '18000',
  });

  const handleChange = useCallback((field: keyof YieldInputs, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  }, []);

  const calc = () => {
    const price = parseFloat(inputs.purchasePrice) || 0;
    const rent = parseFloat(inputs.annualRent) || 0;
    const expenses = parseFloat(inputs.annualExpenses) || 0;
    const mortgage = parseFloat(inputs.annualMortgage) || 0;

    const grossYield = price > 0 ? (rent / price) * 100 : 0;
    const netIncome = rent - expenses;
    const netYield = price > 0 ? (netIncome / price) * 100 : 0;
    const cashFlow = netIncome - mortgage;
    const monthlyCashFlow = cashFlow / 12;

    return { grossYield, netYield, netIncome, cashFlow, monthlyCashFlow };
  };

  const r = calc();

  const getYieldColor = (y: number) => {
    if (y < 4) return 'text-blue-500';
    if (y < 6) return 'text-green-600';
    if (y < 8) return 'text-accent';
    return 'text-orange-500';
  };

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      <div className="lg:col-span-3 bg-card rounded-card-lg p-8 md:p-10 border border-border shadow-sm">
        <h2 className="text-2xl font-extrabold text-foreground tracking-tight mb-2">Rental Yield Calculator</h2>
        <p className="text-sm text-muted mb-8 leading-relaxed">
          Gross yield = annual rent ÷ property price. Net yield accounts for expenses.
          Both are key metrics for comparing rental investments.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { field: 'purchasePrice', label: 'Purchase Price ($)', placeholder: '420000' },
            { field: 'annualRent', label: 'Annual Rental Income ($)', placeholder: '30000' },
            { field: 'annualExpenses', label: 'Annual Operating Expenses ($)', placeholder: '7500' },
            { field: 'annualMortgage', label: 'Annual Mortgage Payments ($)', placeholder: '18000' },
          ].map(({ field, label, placeholder }) => (
            <div key={field} className="space-y-2">
              <label className="text-[11px] font-black uppercase tracking-widest text-muted block">{label}</label>
              <input
                type="number"
                value={inputs[field as keyof YieldInputs]}
                onChange={(e) => handleChange(field as keyof YieldInputs, e.target.value)}
                className="calc-input w-full px-4 py-3.5 rounded-xl text-foreground font-semibold text-base"
                placeholder={placeholder}
                min="0"
              />
            </div>
          ))}
        </div>

        {/* Quick reference */}
        <div className="mt-8 bg-secondary rounded-xl border border-border overflow-hidden">
          <div className="px-5 py-3 border-b border-border">
            <p className="text-[11px] font-black uppercase tracking-widest text-muted">Quick Reference</p>
          </div>
          <div className="divide-y divide-border">
            {[
              { label: 'Gross Yield', formula: 'Annual Rent ÷ Purchase Price × 100' },
              { label: 'Net Yield', formula: '(Annual Rent − Expenses) ÷ Purchase Price × 100' },
              { label: 'Cash Flow', formula: 'Net Income − Annual Mortgage' },
            ].map((row) => (
              <div key={row.label} className="px-5 py-3 flex flex-col sm:flex-row sm:items-center gap-1">
                <span className="text-[11px] font-black uppercase tracking-widest text-foreground w-28 flex-shrink-0">{row.label}</span>
                <span className="text-sm text-muted font-mono">{row.formula}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 p-4 bg-secondary rounded-xl border border-border">
          <p className="text-sm text-muted leading-relaxed">
            <Link href="/glossary" className="text-accent underline underline-offset-2">Learn rental yield terminology →</Link>
          </p>
        </div>
      </div>

      <div className="lg:col-span-2 flex flex-col gap-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-primary rounded-card-lg p-6 relative overflow-hidden">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white/40 mb-2">Gross Yield</p>
            <p className={`text-4xl font-extrabold tracking-tight ${getYieldColor(r.grossYield)}`}>{formatPercent(r.grossYield)}</p>
          </div>
          <div className="bg-primary rounded-card-lg p-6 relative overflow-hidden">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white/40 mb-2">Net Yield</p>
            <p className={`text-4xl font-extrabold tracking-tight ${getYieldColor(r.netYield)}`}>{formatPercent(r.netYield)}</p>
          </div>
        </div>

        <div className="bg-card rounded-card-lg p-8 border border-border shadow-sm space-y-4">
          <p className="text-[11px] font-black uppercase tracking-widest text-muted">Cash Flow Analysis</p>
          {[
            { label: 'Annual Rental Income', value: formatCurrency(parseFloat(inputs.annualRent) || 0) },
            { label: 'Annual Expenses', value: `−${formatCurrency(parseFloat(inputs.annualExpenses) || 0)}` },
            { label: 'Net Operating Income', value: formatCurrency(r.netIncome), accent: true },
            { label: 'Mortgage Payments', value: `−${formatCurrency(parseFloat(inputs.annualMortgage) || 0)}` },
            {
              label: 'Monthly Cash Flow',
              value: formatCurrency(r.monthlyCashFlow),
              accent: true,
              highlight: r.monthlyCashFlow < 0,
            },
          ].map((row) => (
            <div key={row.label} className="flex justify-between items-center py-2 border-b border-border last:border-0">
              <span className="text-sm font-semibold text-muted">{row.label}</span>
              <span
                className={`text-sm font-extrabold ${
                  row.highlight ? 'text-red-500' : row.accent ? 'text-accent' : 'text-foreground'
                }`}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>

        {r.monthlyCashFlow < 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <p className="text-sm font-bold text-red-600">
              ⚠ Negative cash flow — this property costs more than it earns monthly.
              Consider raising rent, reducing expenses, or renegotiating financing.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}