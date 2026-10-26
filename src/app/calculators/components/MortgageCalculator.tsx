'use client';

import React, { useState, useCallback } from 'react';
import Link from 'next/link';

interface MortgageInputs {
  homePrice: string;
  downPayment: string;
  interestRate: string;
  loanTermYears: string;
  propertyTax: string;
  insurance: string;
}

interface MortgageResults {
  monthlyPrincipalInterest: number;
  monthlyPropertyTax: number;
  monthlyInsurance: number;
  totalMonthly: number;
  totalInterest: number;
  totalCost: number;
  loanAmount: number;
  ltv: number;
}

function formatCurrency(val: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
}

function formatPercent(val: number): string {
  return val.toFixed(2) + '%';
}

function calculateMortgage(inputs: MortgageInputs): MortgageResults | null {
  const homePrice = parseFloat(inputs.homePrice.replace(/,/g, ''));
  const downPaymentPct = parseFloat(inputs.downPayment);
  const annualRate = parseFloat(inputs.interestRate);
  const termYears = parseInt(inputs.loanTermYears);
  const annualTax = parseFloat(inputs.propertyTax.replace(/,/g, ''));
  const annualInsurance = parseFloat(inputs.insurance.replace(/,/g, ''));

  if ([homePrice, downPaymentPct, annualRate, termYears].some(isNaN)) return null;
  if (homePrice <= 0 || annualRate <= 0 || termYears <= 0) return null;

  const downPaymentAmt = homePrice * (downPaymentPct / 100);
  const loanAmount = homePrice - downPaymentAmt;
  const monthlyRate = annualRate / 100 / 12;
  const numPayments = termYears * 12;

  const monthlyPI =
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
    (Math.pow(1 + monthlyRate, numPayments) - 1);

  const monthlyTax = isNaN(annualTax) ? 0 : annualTax / 12;
  const monthlyIns = isNaN(annualInsurance) ? 0 : annualInsurance / 12;
  const totalMonthly = monthlyPI + monthlyTax + monthlyIns;
  const totalInterest = monthlyPI * numPayments - loanAmount;
  const ltv = (loanAmount / homePrice) * 100;

  return {
    monthlyPrincipalInterest: monthlyPI,
    monthlyPropertyTax: monthlyTax,
    monthlyInsurance: monthlyIns,
    totalMonthly,
    totalInterest,
    totalCost: loanAmount + totalInterest,
    loanAmount,
    ltv,
  };
}

export default function MortgageCalculator() {
  const [inputs, setInputs] = useState<MortgageInputs>({
    homePrice: '450000',
    downPayment: '20',
    interestRate: '7.2',
    loanTermYears: '30',
    propertyTax: '5400',
    insurance: '1200',
  });

  const results = calculateMortgage(inputs);

  const handleChange = useCallback((field: keyof MortgageInputs, value: string) => {
    setInputs((prev) => ({ ...prev, [field]: value }));
  }, []);

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      {/* Inputs */}
      <div className="lg:col-span-3 bg-card rounded-card-lg p-8 md:p-10 border border-border shadow-sm">
        <h2 className="text-2xl font-extrabold text-foreground tracking-tight mb-2">Mortgage Payment</h2>
        <p className="text-sm text-muted mb-8 leading-relaxed">
          Calculate your monthly mortgage payment including principal, interest, taxes, and insurance (PITI).
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest text-muted block">
              Home Price ($)
            </label>
            <input
              type="number"
              value={inputs.homePrice}
              onChange={(e) => handleChange('homePrice', e.target.value)}
              className="calc-input w-full px-4 py-3.5 rounded-xl text-foreground font-semibold text-base"
              placeholder="450000"
              min="0"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest text-muted block">
              Down Payment (%)
            </label>
            <input
              type="number"
              value={inputs.downPayment}
              onChange={(e) => handleChange('downPayment', e.target.value)}
              className="calc-input w-full px-4 py-3.5 rounded-xl text-foreground font-semibold text-base"
              placeholder="20"
              min="0"
              max="100"
              step="0.5"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest text-muted block">
              Interest Rate (% / yr)
            </label>
            <input
              type="number"
              value={inputs.interestRate}
              onChange={(e) => handleChange('interestRate', e.target.value)}
              className="calc-input w-full px-4 py-3.5 rounded-xl text-foreground font-semibold text-base"
              placeholder="7.2"
              min="0"
              step="0.05"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest text-muted block">
              Loan Term (years)
            </label>
            <select
              value={inputs.loanTermYears}
              onChange={(e) => handleChange('loanTermYears', e.target.value)}
              className="calc-input w-full px-4 py-3.5 rounded-xl text-foreground font-semibold text-base cursor-pointer"
            >
              <option value="10">10 years</option>
              <option value="15">15 years</option>
              <option value="20">20 years</option>
              <option value="25">25 years</option>
              <option value="30">30 years</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest text-muted block">
              Annual Property Tax ($)
            </label>
            <input
              type="number"
              value={inputs.propertyTax}
              onChange={(e) => handleChange('propertyTax', e.target.value)}
              className="calc-input w-full px-4 py-3.5 rounded-xl text-foreground font-semibold text-base"
              placeholder="5400"
              min="0"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-black uppercase tracking-widest text-muted block">
              Annual Insurance ($)
            </label>
            <input
              type="number"
              value={inputs.insurance}
              onChange={(e) => handleChange('insurance', e.target.value)}
              className="calc-input w-full px-4 py-3.5 rounded-xl text-foreground font-semibold text-base"
              placeholder="1200"
              min="0"
            />
          </div>
        </div>

        {/* Methodology note */}
        <div className="mt-8 p-4 bg-secondary rounded-xl border border-border">
          <p className="text-[11px] font-bold uppercase tracking-widest text-muted mb-1">Methodology</p>
          <p className="text-sm text-muted leading-relaxed">
            Uses standard amortization formula: M = P[r(1+r)ⁿ]/[(1+r)ⁿ−1].
            P = principal, r = monthly rate, n = total payments.{' '}
            <Link href="/glossary" className="text-accent underline underline-offset-2">Learn terms →</Link>
          </p>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-2 flex flex-col gap-5">
        {results ? (
          <>
            {/* Primary result */}
            <div className="bg-primary rounded-card-lg p-8 relative overflow-hidden">
              <div
                className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(181,129,58,0.15) 0%, transparent 70%)' }}
                aria-hidden="true"
              />
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-2">Total Monthly Payment</p>
              <p className="text-5xl font-extrabold text-white tracking-tight">{formatCurrency(results.totalMonthly)}</p>
              <p className="text-sm text-white/40 mt-1 font-medium">per month</p>
            </div>

            {/* Breakdown */}
            <div className="bg-card rounded-card-lg p-8 border border-border shadow-sm space-y-4">
              <p className="text-[11px] font-black uppercase tracking-widest text-muted">Payment Breakdown</p>
              {[
                { label: 'Principal & Interest', value: formatCurrency(results.monthlyPrincipalInterest) },
                { label: 'Property Tax', value: formatCurrency(results.monthlyPropertyTax) },
                { label: 'Insurance', value: formatCurrency(results.monthlyInsurance) },
              ].map((row) => (
                <div key={row.label} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                  <span className="text-sm font-semibold text-muted">{row.label}</span>
                  <span className="text-sm font-extrabold text-foreground">{row.value}</span>
                </div>
              ))}
            </div>

            {/* Loan summary */}
            <div className="bg-card rounded-card-lg p-8 border border-border shadow-sm space-y-4">
              <p className="text-[11px] font-black uppercase tracking-widest text-muted">Loan Summary</p>
              {[
                { label: 'Loan Amount', value: formatCurrency(results.loanAmount) },
                { label: 'Total Interest Paid', value: formatCurrency(results.totalInterest) },
                { label: 'Total Cost', value: formatCurrency(results.totalCost) },
                { label: 'LTV Ratio', value: formatPercent(results.ltv), highlight: results.ltv > 80 },
              ].map((row) => (
                <div key={row.label} className="flex justify-between items-center py-2 border-b border-border last:border-0">
                  <span className="text-sm font-semibold text-muted">{row.label}</span>
                  <span className={`text-sm font-extrabold ${row.highlight ? 'text-red-500' : 'text-foreground'}`}>
                    {row.value}
                  </span>
                </div>
              ))}
              {results.ltv > 80 && (
                <p className="text-[12px] text-red-500 font-semibold">
                  ⚠ LTV above 80% — PMI may apply.{' '}
                  <Link href="/glossary" className="underline underline-offset-2">Learn about LTV →</Link>
                </p>
              )}
            </div>
          </>
        ) : (
          <div className="bg-card rounded-card-lg p-10 border border-border text-center">
            <p className="text-muted font-medium">Enter valid values to see results.</p>
          </div>
        )}
      </div>
    </div>
  );
}