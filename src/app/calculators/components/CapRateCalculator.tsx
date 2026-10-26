'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';

interface CapRateInputs {
  propertyValue: string;
  grossRentalIncome: string;
  vacancyRate: string;
  propertyMgmt: string;
  maintenance: string;
  insurance: string;
  propertyTax: string;
  otherExpenses: string;
}

function formatCurrency(val: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
}

function formatPercent(val: number): string {
  return val.toFixed(2) + '%';
}

function getRating(capRate: number): { label: string; color: string } {
  if (capRate < 4) return { label: 'Below Market — Low Risk', color: 'text-blue-500' };
  if (capRate < 6) return { label: 'Conservative — Stable Market', color: 'text-green-600' };
  if (capRate < 8) return { label: 'Moderate — Good Value', color: 'text-accent' };
  if (capRate < 10) return { label: 'Aggressive — Higher Risk', color: 'text-orange-500' };
  return { label: 'Speculative — Very High Risk', color: 'text-red-500' };
}

export default function CapRateCalculator() {
  const [inputs, setInputs] = useState<CapRateInputs>({
    propertyValue: '500000',
    grossRentalIncome: '42000',
    vacancyRate: '5',
    propertyMgmt: '3360',
    maintenance: '2100',
    insurance: '1800',
    propertyTax: '6000',
    otherExpenses: '1200',
  });

  const handleChange = useCallback((field: keyof CapRateInputs, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  }, []);

  const calc = () => {
    const pv = parseFloat(inputs.propertyValue) || 0;
    const gri = parseFloat(inputs.grossRentalIncome) || 0;
    const vacancy = parseFloat(inputs.vacancyRate) || 0;
    const mgmt = parseFloat(inputs.propertyMgmt) || 0;
    const maint = parseFloat(inputs.maintenance) || 0;
    const ins = parseFloat(inputs.insurance) || 0;
    const tax = parseFloat(inputs.propertyTax) || 0;
    const other = parseFloat(inputs.otherExpenses) || 0;

    const effectiveGrossIncome = gri * (1 - vacancy / 100);
    const totalExpenses = mgmt + maint + ins + tax + other;
    const noi = effectiveGrossIncome - totalExpenses;
    const capRate = pv > 0 ? (noi / pv) * 100 : 0;
    const expenseRatio = effectiveGrossIncome > 0 ? (totalExpenses / effectiveGrossIncome) * 100 : 0;

    return { effectiveGrossIncome, totalExpenses, noi, capRate, expenseRatio };
  };

  const r = calc();
  const rating = getRating(r.capRate);

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      <div className="lg:col-span-3 bg-card rounded-card-lg p-8 md:p-10 border border-border shadow-sm">
        <h2 className="text-2xl font-extrabold text-foreground tracking-tight mb-2">Cap Rate Calculator</h2>
        <p className="text-sm text-muted mb-8 leading-relaxed">
          Capitalization rate = NOI ÷ Property Value. Measures a property&apos;s income potential independent of financing.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {[
            { field: 'propertyValue', label: 'Property Value ($)' },
            { field: 'grossRentalIncome', label: 'Gross Annual Rent ($)' },
            { field: 'vacancyRate', label: 'Vacancy Rate (%)' },
            { field: 'propertyMgmt', label: 'Property Mgmt ($/yr)' },
            { field: 'maintenance', label: 'Maintenance ($/yr)' },
            { field: 'insurance', label: 'Insurance ($/yr)' },
            { field: 'propertyTax', label: 'Property Tax ($/yr)' },
            { field: 'otherExpenses', label: 'Other Expenses ($/yr)' },
          ].map(({ field, label }) => (
            <div key={field} className="space-y-2">
              <label className="text-[11px] font-black uppercase tracking-widest text-muted block">{label}</label>
              <input
                type="number"
                value={inputs[field as keyof CapRateInputs]}
                onChange={(e) => handleChange(field as keyof CapRateInputs, e.target.value)}
                className="calc-input w-full px-4 py-3.5 rounded-xl text-foreground font-semibold text-base"
                min="0"
                step={field === 'vacancyRate' ? '0.5' : '100'}
              />
            </div>
          ))}
        </div>

        <div className="mt-8 p-4 bg-secondary rounded-xl border border-border">
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted mb-1">Methodology</p>
          <p className="text-sm text-muted leading-relaxed">
            Cap Rate = NOI ÷ Property Value. NOI = Effective Gross Income − Operating Expenses.
            Does NOT include mortgage payments.{' '}
            <Link href="/glossary" className="text-accent underline underline-offset-2">Learn Cap Rate →</Link>
          </p>
        </div>
      </div>

      <div className="lg:col-span-2 flex flex-col gap-5">
        <div className="bg-primary rounded-card-lg p-8 relative overflow-hidden">
          <div
            className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(181,129,58,0.15) 0%, transparent 70%)' }}
            aria-hidden="true"
          />
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-2">Cap Rate</p>
          <p className="text-5xl font-extrabold text-white tracking-tight">{formatPercent(r.capRate)}</p>
          <p className={`text-sm mt-2 font-bold ${rating.color}`}>{rating.label}</p>
        </div>

        <div className="bg-card rounded-card-lg p-8 border border-border shadow-sm space-y-4">
          <p className="text-[11px] font-black uppercase tracking-widest text-muted">Income & Expenses</p>
          {[
            { label: 'Effective Gross Income', value: formatCurrency(r.effectiveGrossIncome) },
            { label: 'Total Operating Expenses', value: formatCurrency(r.totalExpenses) },
            { label: 'Net Operating Income (NOI)', value: formatCurrency(r.noi), accent: true },
            { label: 'Expense Ratio', value: formatPercent(r.expenseRatio) },
          ].map((row) => (
            <div key={row.label} className="flex justify-between items-center py-2 border-b border-border last:border-0">
              <span className="text-sm font-semibold text-muted">{row.label}</span>
              <span className={`text-sm font-extrabold ${row.accent ? 'text-accent' : 'text-foreground'}`}>{row.value}</span>
            </div>
          ))}
        </div>

        {/* Cap Rate Benchmark */}
        <div className="bg-secondary rounded-card-lg p-6 border border-border">
          <p className="text-[11px] font-black uppercase tracking-widest text-muted mb-4">Cap Rate Benchmarks</p>
          <div className="space-y-2">
            {[
              { range: '< 4%', desc: 'Class A, gateway cities', color: 'bg-blue-400' },
              { range: '4–6%', desc: 'Suburban stabilized', color: 'bg-green-400' },
              { range: '6–8%', desc: 'Value-add opportunities', color: 'bg-accent' },
              { range: '8–10%', desc: 'Secondary markets', color: 'bg-orange-400' },
              { range: '> 10%', desc: 'Distressed / speculative', color: 'bg-red-400' },
            ].map((b) => (
              <div key={b.range} className="flex items-center gap-3 text-sm">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${b.color}`} />
                <span className="font-bold text-foreground w-14">{b.range}</span>
                <span className="text-muted">{b.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}