'use client';

import React, { useState, useEffect } from 'react';
import MortgageCalculator from './MortgageCalculator';
import ROICalculator from './ROICalculator';
import CapRateCalculator from './CapRateCalculator';
import RentalYieldCalculator from './RentalYieldCalculator';

const tabs = [
  { id: 'mortgage', label: 'Mortgage', icon: '🏠' },
  { id: 'roi', label: 'ROI', icon: '📈' },
  { id: 'caprate', label: 'Cap Rate', icon: '📊' },
  { id: 'yield', label: 'Rental Yield', icon: '💰' },
];

export default function CalculatorsHub() {
  const [activeTab, setActiveTab] = useState('mortgage');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tab = params?.get('tab');
      if (tab && tabs?.find((t) => t?.id === tab)) setActiveTab(tab);
    }
  }, []);

  return (
    <div className="pt-24 pb-24 min-h-screen">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-12">
        <div className="max-w-2xl">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted block mb-3">
            Free Investment Tools
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-foreground leading-tight mb-4">
            Real Estate Calculators
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            Run mortgage, ROI, cap rate, and rental yield calculations instantly.
            Every result is explained in plain English.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="flex flex-wrap gap-3">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-200 ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                  : 'bg-card text-muted border border-border hover:border-accent hover:text-foreground'
              }`}
            >
              <span>{tab?.icon}</span>
              {tab?.label}
            </button>
          ))}
        </div>
      </div>

      {/* Calculator Panel */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="transition-all duration-300">
          {activeTab === 'mortgage' && <MortgageCalculator />}
          {activeTab === 'roi' && <ROICalculator />}
          {activeTab === 'caprate' && <CapRateCalculator />}
          {activeTab === 'yield' && <RentalYieldCalculator />}
        </div>
      </div>
    </div>
  );
}