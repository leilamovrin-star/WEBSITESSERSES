'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';

interface GlossaryTerm {
  term: string;
  abbr?: string;
  category: string;
  definition: string;
  formula?: string;
  example?: string;
  relatedTerms?: string[];
}

const TERMS: GlossaryTerm[] = [
  {
    term: 'Amortization',
    category: 'Mortgage',
    definition: 'The gradual repayment of a loan through scheduled payments over time. Each payment covers both interest and principal, with the interest portion decreasing and principal portion increasing over the loan term.',
    example: 'On a 30-year mortgage, early payments are ~80% interest. By year 25, they\'re ~80% principal.',
    relatedTerms: ['Principal', 'Interest Rate', 'Loan Term'],
  },
  {
    term: 'Appreciation',
    category: 'Investment',
    definition: 'The increase in a property\'s value over time. Can be natural (market-driven) or forced (through renovations and improvements). Appreciation is a primary wealth-building mechanism in real estate.',
    example: 'A home purchased for $300K in 2018 selling for $420K in 2026 appreciated 40% over 8 years.',
    relatedTerms: ['ROI', 'Equity', 'Market Value'],
  },
  {
    term: 'Cap Rate',
    abbr: 'Capitalization Rate',
    category: 'Investment Metric',
    definition: 'The ratio of a property\'s Net Operating Income (NOI) to its current market value, expressed as a percentage. Used to compare investment properties independent of financing. Higher cap rate = higher potential return and higher risk.',
    formula: 'Cap Rate = NOI ÷ Property Value × 100',
    example: 'A $500K property with $30K NOI has a 6% cap rate.',
    relatedTerms: ['NOI', 'Property Value', 'ROI'],
  },
  {
    term: 'Cash Flow',
    category: 'Investment Metric',
    definition: 'The net income from a rental property after all expenses — including mortgage payments — have been deducted from rental income. Positive cash flow means the property earns more than it costs monthly.',
    formula: 'Cash Flow = Rental Income − All Expenses (including mortgage)',
    example: '$2,400/mo rent − $2,100/mo total expenses = $300/mo positive cash flow.',
    relatedTerms: ['NOI', 'Rental Yield', 'Operating Expenses'],
  },
  {
    term: 'Cash-on-Cash Return',
    abbr: 'CoC',
    category: 'Investment Metric',
    definition: 'Annual pre-tax cash flow divided by the total cash invested (down payment + closing costs + renovation). Measures the return on actual cash deployed, not total property value.',
    formula: 'CoC = Annual Cash Flow ÷ Total Cash Invested × 100',
    example: '$6,000 annual cash flow on $60,000 invested = 10% CoC return.',
    relatedTerms: ['ROI', 'Cash Flow', 'Down Payment'],
  },
  {
    term: 'Closing Costs',
    category: 'Mortgage',
    definition: 'Fees and expenses paid at the close of a real estate transaction, beyond the property price. Typically 2–5% of the loan amount. Includes lender fees, title insurance, appraisal, attorney fees, and prepaid items.',
    example: 'On a $400K purchase, closing costs of 3% = $12,000 due at closing.',
    relatedTerms: ['Down Payment', 'Mortgage', 'Escrow'],
  },
  {
    term: 'Debt Service',
    category: 'Mortgage',
    definition: 'The total annual mortgage payments required on a loan, including both principal and interest. Used in the Debt Service Coverage Ratio (DSCR) to assess whether a property\'s income can cover its loan obligations.',
    formula: 'Annual Debt Service = Monthly Payment × 12',
    relatedTerms: ['DSCR', 'Principal', 'Interest Rate'],
  },
  {
    term: 'DSCR',
    abbr: 'Debt Service Coverage Ratio',
    category: 'Investment Metric',
    definition: 'Ratio of a property\'s NOI to its annual debt service. Lenders use DSCR to evaluate commercial loan risk. A DSCR above 1.25 is typically required for approval — it means income covers debt payments with 25% cushion.',
    formula: 'DSCR = NOI ÷ Annual Debt Service',
    example: '$36K NOI ÷ $28K annual mortgage = 1.29 DSCR (lender-approved).',
    relatedTerms: ['NOI', 'Debt Service', 'Cap Rate'],
  },
  {
    term: 'Down Payment',
    category: 'Mortgage',
    definition: 'The upfront cash payment made by a buyer toward the purchase price of a property. The remaining amount is financed via mortgage. Conventional loans typically require 20% to avoid PMI; FHA loans allow as low as 3.5%.',
    example: '20% down on a $450K home = $90,000 down payment, $360K mortgage.',
    relatedTerms: ['LTV', 'PMI', 'Mortgage'],
  },
  {
    term: 'Equity',
    category: 'Investment',
    definition: 'The difference between a property\'s current market value and the outstanding mortgage balance. Equity builds through loan paydown, property appreciation, or both. It represents the owner\'s actual ownership stake in the property.',
    formula: 'Equity = Market Value − Mortgage Balance',
    example: '$450K home value − $320K remaining loan = $130K equity.',
    relatedTerms: ['LTV', 'Appreciation', 'Refinance'],
  },
  {
    term: 'Escrow',
    category: 'Legal',
    definition: 'A neutral third-party account that holds funds during a transaction until allconditions are met. In real estate, escrow holds the buyer\'s deposit during the purchase process and later manages ongoing property tax and insurance payments.',
    example: 'Your lender collects $450/month into escrow to cover your annual $5,400 property tax bill.',
    relatedTerms: ['Closing Costs', 'Property Tax', 'Title'],
  },
  {
    term: 'Gross Rent Multiplier',
    abbr: 'GRM',
    category: 'Investment Metric',
    definition: 'A quick valuation metric calculated by dividing a property\'s price by its annual gross rental income. Lower GRM = faster payback from rent. Used for rough comparisons, not detailed analysis.',
    formula: 'GRM = Property Price ÷ Annual Gross Rent',
    example: '$420K property ÷ $30K annual rent = GRM of 14.',
    relatedTerms: ['Cap Rate', 'Rental Yield', 'NOI'],
  },
  {
    term: 'Hard Money Loan',
    category: 'Financing',
    definition: 'A short-term, asset-based loan from a private lender, secured by real property. Higher interest rates (8–15%) and fees than conventional loans, but faster approval. Commonly used by house flippers and investors who need quick capital.',
    example: 'An investor uses a 12-month hard money loan at 11% to fund a fix-and-flip before refinancing.',
    relatedTerms: ['LTV', 'Bridge Loan', 'Private Lender'],
  },
  {
    term: 'Interest Rate',
    category: 'Mortgage',
    definition: 'The annual percentage charged by a lender for borrowing money, applied to the outstanding loan principal. Can be fixed (stays the same) or adjustable (changes periodically based on a market index).',
    example: 'A 7.25% annual rate on a $360K loan = $26,100 in interest in year one (before amortization).',
    relatedTerms: ['APR', 'Amortization', 'ARM'],
  },
  {
    term: 'LTV',
    abbr: 'Loan-to-Value Ratio',
    category: 'Mortgage',
    definition: 'The ratio of the mortgage loan amount to the appraised value of the property, expressed as a percentage. Lenders use LTV to assess risk. Most conventional loans require LTV ≤ 80% to avoid PMI. Lower LTV = better rates.',
    formula: 'LTV = Loan Amount ÷ Appraised Value × 100',
    example: '$360K loan on a $450K home = 80% LTV.',
    relatedTerms: ['Down Payment', 'PMI', 'Equity'],
  },
  {
    term: 'Market Value',
    category: 'Property',
    definition: 'The estimated price a property would sell for in an arm\'s-length transaction between a willing buyer and seller, given adequate market exposure. Determined by comparable sales (comps), location, condition, and market conditions.',
    relatedTerms: ['Appraisal', 'Equity', 'Appreciation'],
  },
  {
    term: 'Mortgage',
    category: 'Mortgage',
    definition: 'A loan secured by real property, used to purchase or refinance a home. The borrower pledges the property as collateral. If payments stop, the lender can foreclose. Standard terms are 15 or 30 years with fixed or adjustable rates.',
    example: 'A $360K 30-year fixed mortgage at 7.2% has a monthly P&I payment of $2,447.',
    relatedTerms: ['Amortization', 'Interest Rate', 'LTV'],
  },
  {
    term: 'NOI',
    abbr: 'Net Operating Income',
    category: 'Investment Metric',
    definition: 'Annual income generated by a property after all operating expenses are deducted, but before mortgage payments and income taxes. The single most important number in commercial real estate analysis.',
    formula: 'NOI = Gross Income − Vacancy Loss − Operating Expenses',
    example: '$48K gross rent − $2.4K vacancy − $12K expenses = $33.6K NOI.',
    relatedTerms: ['Cap Rate', 'DSCR', 'Cash Flow'],
  },
  {
    term: 'Operating Expenses',
    category: 'Investment Metric',
    definition: 'Recurring costs required to maintain and operate a rental property, excluding mortgage payments. Typically includes property taxes, insurance, property management, maintenance, repairs, utilities, and HOA fees.',
    example: 'Common rule of thumb: operating expenses run 35–50% of gross rental income.',
    relatedTerms: ['NOI', 'Cash Flow', 'Cap Rate'],
  },
  {
    term: 'PMI',
    abbr: 'Private Mortgage Insurance',
    category: 'Mortgage',
    definition: 'Insurance required by lenders when a borrower\'s down payment is less than 20% (LTV > 80%). Protects the lender — not the borrower — in case of default. Typically costs 0.5–1.5% of the loan amount annually.',
    example: 'On a $360K loan at 1% PMI = $3,600/year ($300/month) until LTV reaches 80%.',
    relatedTerms: ['LTV', 'Down Payment', 'Mortgage'],
  },
  {
    term: 'Principal',
    category: 'Mortgage',
    definition: 'The original loan amount borrowed, or the remaining balance still owed, excluding interest. Each mortgage payment reduces the principal balance. Early in a loan, most of the payment is interest; later, more goes to principal.',
    example: 'On a $360K mortgage, the first payment might apply $547 to principal and $2,160 to interest.',
    relatedTerms: ['Amortization', 'Interest Rate', 'Equity'],
  },
  {
    term: 'Property Management',
    category: 'Operations',
    definition: 'The operation, control, and oversight of real estate on behalf of an owner. A property manager handles tenant screening, rent collection, maintenance, and legal compliance. Typically charges 8–12% of monthly rent.',
    example: 'At 10%, managing a $2,400/month rental costs $240/month = $2,880/year.',
    relatedTerms: ['Operating Expenses', 'NOI', 'Vacancy Rate'],
  },
  {
    term: 'Refinance',
    category: 'Mortgage',
    definition: 'Replacing an existing mortgage with a new loan, typically to get a lower interest rate, change the loan term, or extract equity (cash-out refinance). Involves new closing costs, so requires a break-even analysis.',
    example: 'Refinancing from 7.5% to 6.5% on a $350K loan saves ~$230/month.',
    relatedTerms: ['Equity', 'Interest Rate', 'Closing Costs'],
  },
  {
    term: 'Rental Yield',
    category: 'Investment Metric',
    definition: 'Annual rental income as a percentage of the property\'s purchase price. Gross yield uses total rent; net yield subtracts operating expenses. A key metric for comparing rental investments across markets.',
    formula: 'Gross Yield = Annual Rent ÷ Property Price × 100',
    example: '$30K annual rent on a $420K property = 7.1% gross rental yield.',
    relatedTerms: ['Cap Rate', 'Cash Flow', 'NOI'],
  },
  {
    term: 'ROI',
    abbr: 'Return on Investment',
    category: 'Investment Metric',
    definition: 'The percentage return on the total capital invested in a property, including cash flow and appreciation over a holding period. A broader measure than cash-on-cash return because it includes equity gains.',
    formula: 'ROI = (Total Return ÷ Total Investment) × 100',
    example: '$80K total return on $60K invested over 5 years = 133% ROI (26.6% annualized).',
    relatedTerms: ['Cash-on-Cash Return', 'Cap Rate', 'Appreciation'],
  },
  {
    term: 'Title',
    category: 'Legal',
    definition: 'Legal ownership of a property. A clear title means there are no liens, disputes, or encumbrances on the property. Title insurance protects buyers and lenders against defects in title that arise after purchase.',
    relatedTerms: ['Escrow', 'Closing Costs', 'Deed'],
  },
  {
    term: 'Vacancy Rate',
    category: 'Investment Metric',
    definition: 'The percentage of time or units in a rental property that are unoccupied. Used to calculate Effective Gross Income from Gross Potential Rent. National average is ~6–7%; markets vary significantly.',
    formula: 'Vacancy Rate = Vacant Units ÷ Total Units × 100',
    example: 'A 10-unit building with 1 vacant unit has a 10% vacancy rate.',
    relatedTerms: ['NOI', 'Gross Rent', 'Operating Expenses'],
  },
  {
    term: 'ARV',
    abbr: 'After Repair Value',
    category: 'Investment',
    definition: 'The estimated market value of a property after all planned renovations are completed. Critical for fix-and-flip investors and lenders. The 70% rule states: don\'t pay more than 70% of ARV minus repair costs.',
    formula: 'Max Purchase Price = (ARV × 70%) − Repair Costs',
    example: '$300K ARV × 70% − $40K repairs = max offer of $170K.',
    relatedTerms: ['Hard Money Loan', 'Market Value', 'ROI'],
  },
  {
    term: 'ARM',
    abbr: 'Adjustable-Rate Mortgage',
    category: 'Mortgage',
    definition: 'A mortgage with an interest rate that changes periodically based on a market index (e.g., SOFR). Typically offers a lower fixed rate for an initial period (e.g., 5/1 ARM = fixed for 5 years, then adjusts annually).',
    example: 'A 5/1 ARM at 5.8% vs. a 30-yr fixed at 7.2% — saves money if sold or refinanced within 5 years.',
    relatedTerms: ['Interest Rate', 'Refinance', 'Mortgage'],
  },
  {
    term: 'Bridge Loan',
    category: 'Financing',
    definition: 'Short-term financing used to bridge the gap between purchasing a new property and selling an existing one, or between construction and permanent financing. Higher rates than conventional loans; typically 6–24 months.',
    relatedTerms: ['Hard Money Loan', 'Refinance', 'Closing Costs'],
  },
  {
    term: 'Deed',
    category: 'Legal',
    definition: 'A legal document that transfers ownership of real property from one party to another. Must be signed by the grantor (seller), witnessed, and recorded with the local government to be legally effective.',
    relatedTerms: ['Title', 'Escrow', 'Closing Costs'],
  },
  {
    term: 'Depreciation',
    category: 'Tax',
    definition: 'A non-cash tax deduction that allows real estate investors to deduct a portion of a property\'s cost each year over its "useful life" (27.5 years for residential, 39 years for commercial). One of real estate\'s biggest tax advantages.',
    formula: 'Annual Depreciation = Building Value ÷ 27.5 (residential)',
    example: '$350K building value ÷ 27.5 = $12,727 annual tax deduction.',
    relatedTerms: ['NOI', 'Cash Flow', '1031 Exchange'],
  },
  {
    term: '1031 Exchange',
    category: 'Tax',
    definition: 'A tax-deferral strategy that allows investors to sell a property and reinvest the proceeds into a "like-kind" property without paying capital gains taxes at the time of sale. Named after IRS Section 1031.',
    example: 'Sell a $500K rental, defer $80K in capital gains by reinvesting into a $600K property within 180 days.',
    relatedTerms: ['Capital Gains', 'Depreciation', 'ROI'],
  },
  {
    term: 'Capital Gains',
    category: 'Tax',
    definition: 'Profit from selling a property for more than its adjusted purchase price. Short-term gains (held < 1 year) are taxed as ordinary income. Long-term gains (held > 1 year) receive preferential tax rates of 0%, 15%, or 20%.',
    example: 'Bought for $300K, sold for $450K = $150K capital gain. Held 3 years = long-term rate applies.',
    relatedTerms: ['1031 Exchange', 'Depreciation', 'ROI'],
  },
  {
    term: 'HOA',
    abbr: 'Homeowners Association',
    category: 'Property',
    definition: 'An organization in a planned community, condo, or subdivision that sets and enforces rules for properties. Collects dues to maintain common areas. HOA fees are an operating expense that reduces cash flow.',
    example: '$400/month HOA fees on a condo reduce annual NOI by $4,800.',
    relatedTerms: ['Operating Expenses', 'Cash Flow', 'NOI'],
  },
  {
    term: 'Appraisal',
    category: 'Property',
    definition: 'A professional assessment of a property\'s market value, conducted by a licensed appraiser. Required by most lenders before approving a mortgage. Based on comparable sales, property condition, and location factors.',
    relatedTerms: ['Market Value', 'LTV', 'Mortgage'],
  },
  {
    term: 'APR',
    abbr: 'Annual Percentage Rate',
    category: 'Mortgage',
    definition: 'The true annual cost of a loan, including the interest rate plus all fees (origination fees, points, mortgage insurance). APR is always ≥ the stated interest rate. Use APR to compare loan offers accurately.',
    example: 'A 7.2% interest rate loan with $5K in fees has an APR of ~7.45% on a $360K loan.',
    relatedTerms: ['Interest Rate', 'Closing Costs', 'Mortgage'],
  },
];

const CATEGORIES = ['All', ...Array.from(new Set(TERMS.map((t) => t.category))).sort()];
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function GlossaryHub() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedTerm, setExpandedTerm] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    return TERMS.filter((t) => {
      const matchesSearch =
        search === '' ||
        t.term.toLowerCase().includes(search.toLowerCase()) ||
        t.definition.toLowerCase().includes(search.toLowerCase()) ||
        (t.abbr && t.abbr.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = activeCategory === 'All' || t.category === activeCategory;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [search, activeCategory]);

  const groupedByLetter = useMemo(() => {
    const groups: Record<string, GlossaryTerm[]> = {};
    filtered.forEach((t) => {
      const letter = t.term[0].toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(t);
    });
    return groups;
  }, [filtered]);

  const availableLetters = Object.keys(groupedByLetter);

  const scrollToLetter = (letter: string) => {
    const el = document.getElementById(`letter-${letter}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pt-24 pb-24 min-h-screen">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-12">
        <div className="grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-7 space-y-4">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted block">
              Real Estate Education
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-foreground leading-tight">
              Real Estate Glossary
            </h1>
            <p className="text-lg text-muted leading-relaxed max-w-xl">
              {TERMS.length}+ terms explained in plain English. From mortgage basics to advanced investment metrics.
            </p>
          </div>
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="bg-secondary rounded-xl border border-border p-4 space-y-1">
              <div className="flex justify-between text-sm">
                <span className="font-semibold text-muted">Total Terms</span>
                <span className="font-extrabold text-foreground">{TERMS.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="font-semibold text-muted">Categories</span>
                <span className="font-extrabold text-foreground">{CATEGORIES.length - 1}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="font-semibold text-muted">With Formulas</span>
                <span className="font-extrabold text-foreground">{TERMS.filter((t) => t.formula).length}</span>
              </div>
            </div>
            <Link
              href="/calculators"
              className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-accent/90 transition-all duration-200 shadow-md"
            >
              Open Calculators →
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky Search + Filter Bar */}
      <div className="sticky top-[60px] z-40 bg-background/95 backdrop-blur-md border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search terms, definitions..."
              className="calc-input w-full pl-11 pr-4 py-3 rounded-full text-foreground font-medium text-sm"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-card text-muted border border-border hover:border-accent hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 flex gap-8">
        {/* Alphabet sidebar */}
        <div className="hidden lg:flex flex-col gap-0.5 sticky top-40 self-start">
          {ALPHABET.map((letter) => (
            <button
              key={letter}
              onClick={() => scrollToLetter(letter)}
              disabled={!availableLetters.includes(letter)}
              className={`w-8 h-7 text-[11px] font-black rounded transition-all duration-150 ${
                availableLetters.includes(letter)
                  ? 'text-accent hover:bg-accent hover:text-accent-foreground cursor-pointer'
                  : 'text-muted/30 cursor-default'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>

        {/* Terms list */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl font-extrabold text-muted mb-2">No terms found</p>
              <p className="text-muted">Try a different search term or category.</p>
              <button
                onClick={() => { setSearch(''); setActiveCategory('All'); }}
                className="mt-4 text-accent font-bold underline underline-offset-2"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="space-y-12 pb-8">
              {Object.entries(groupedByLetter).sort().map(([letter, terms]) => (
                <div key={letter} id={`letter-${letter}`}>
                  {/* Letter header */}
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-5xl font-extrabold text-gradient-gold leading-none">{letter}</span>
                    <div className="flex-1 h-[1px] bg-border" />
                    <span className="text-[11px] font-black uppercase tracking-widest text-muted">{terms.length} term{terms.length > 1 ? 's' : ''}</span>
                  </div>

                  {/* Terms */}
                  <div className="space-y-3">
                    {terms.map((term) => (
                      <div
                        key={term.term}
                        className="bg-card rounded-card-lg border border-border shadow-sm overflow-hidden hover-lift"
                      >
                        {/* Term header — always visible */}
                        <button
                          className="w-full text-left px-8 py-6 flex items-start justify-between gap-4 group"
                          onClick={() => setExpandedTerm(expandedTerm === term.term ? null : term.term)}
                          aria-expanded={expandedTerm === term.term}
                        >
                          <div className="flex items-start gap-4 flex-1 min-w-0">
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-3 mb-1">
                                <h2 className="text-xl font-extrabold text-foreground tracking-tight">{term.term}</h2>
                                {term.abbr && (
                                  <span className="text-[11px] font-bold text-muted">{term.abbr}</span>
                                )}
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent bg-accent/8 px-2.5 py-0.5 rounded-full">
                                  {term.category}
                                </span>
                              </div>
                              <p className="text-sm text-muted leading-relaxed line-clamp-2">
                                {term.definition}
                              </p>
                            </div>
                          </div>
                          <svg
                            className={`w-5 h-5 text-muted flex-shrink-0 mt-1 transition-transform duration-300 ${expandedTerm === term.term ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </button>

                        {/* Expanded content */}
                        {expandedTerm === term.term && (
                          <div className="px-8 pb-8 border-t border-border pt-6 space-y-5">
                            {/* Full definition */}
                            <p className="text-[15px] text-muted leading-relaxed">{term.definition}</p>

                            {/* Formula */}
                            {term.formula && (
                              <div className="bg-secondary rounded-xl px-5 py-4 border border-border">
                                <p className="text-[10px] font-black uppercase tracking-widest text-muted mb-2">Formula</p>
                                <p className="text-sm font-bold text-foreground font-mono">{term.formula}</p>
                              </div>
                            )}

                            {/* Example */}
                            {term.example && (
                              <div className="border-l-2 border-accent pl-4">
                                <p className="text-[10px] font-black uppercase tracking-widest text-muted mb-1">Example</p>
                                <p className="text-sm text-muted italic leading-relaxed">{term.example}</p>
                              </div>
                            )}

                            {/* Related terms */}
                            {term.relatedTerms && term.relatedTerms.length > 0 && (
                              <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-muted mb-3">Related Terms</p>
                                <div className="flex flex-wrap gap-2">
                                  {term.relatedTerms.map((rt) => (
                                    <button
                                      key={rt}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setSearch(rt);
                                        setExpandedTerm(rt);
                                        setActiveCategory('All');
                                      }}
                                      className="px-3 py-1.5 rounded-full text-[12px] font-bold bg-secondary border border-border text-muted hover:border-accent hover:text-accent transition-colors duration-150"
                                    >
                                      {rt}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}