'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { apiGet } from '@/lib/api';

interface LiveRatesData {
  gold24k: number;
  gold22k: number;
  gold18k: number;
  silver: number;
  updatedAt?: string; // Capture the schema timestamp directly from the backend
}

interface RatesApiResponse {
  success: boolean;
  data: LiveRatesData;
}

function RatesPageContent() {
  const [rates, setRates] = useState<LiveRatesData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  const fetchLiveRates = async () => {
    try {
      setLoading(true);
      setError(false);
      const response = await apiGet<any>('/api/rates').catch(() => apiGet<any>('/rates'));
      const dataObj = response?.data || (response?.gold24k !== undefined ? response : null);
      
      if (dataObj) {
        setRates(dataObj);
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveRates();
  }, []);

  const formatCurrency = (value: number) => {
    return `₹${value.toLocaleString('en-IN')}`;
  };

  // Safe date decorator mapping matching the premium showroom style formatting
  const formatDate = (dateString?: string) => {
    if (!dateString) return '09 Jun 2026'; // Stable elegant fallback context
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const activeRatesRows = rates ? [
    { metal: '24K Gold', purity: '999', rate: formatCurrency(rates.gold24k) },
    { metal: '22K Gold', purity: '916', rate: formatCurrency(rates.gold22k) },
    { metal: '18K Gold', purity: '750', rate: formatCurrency(rates.gold18k) },
    { metal: 'Silver', purity: '999', rate: formatCurrency(rates.silver) },
  ] : [];

  return (
    <div className="w-full min-h-screen bg-[#0B0A08] text-[#C4B5A3] selection:bg-[#D4AF37] selection:text-black overflow-hidden flex flex-col justify-between">
      <div>
        <Navbar />

        {/* ==================== HERO SECTION ==================== */}
        <header className="relative w-full pt-36 pb-12 border-b border-[#D4AF37]/10 text-center px-4">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.05),transparent_60%)] pointer-events-none" />
          
          <div className="relative max-w-4xl mx-auto z-10 flex flex-col items-center">
            <span className="text-[10px] sm:text-xs tracking-[0.35em] uppercase text-[#A69076] font-sans font-medium mb-3">
              Precious Metal Market
            </span>
            
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#AA7C11] tracking-[0.2em] font-extralight uppercase pl-[0.2em] mb-4 select-none">
              Today's Live Rates
            </h1>

            <div className="flex items-center justify-center gap-3 opacity-60 mb-6">
              <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <div className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37] bg-[#0B0A08]" />
              <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>

            <p className="text-xs sm:text-sm text-[#C4B5A3] font-sans font-light tracking-wide max-w-lg leading-relaxed text-balance">
              Current indicative jewellery metal rates for Sri Lakhan Jewellery.
            </p>
          </div>
        </header>

        {/* ==================== RATES VIEWER WORKSPACE ==================== */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          {loading ? (
            <div className="w-full py-20 flex flex-col items-center justify-center space-y-3 font-sans">
              <div className="w-8 h-8 border-2 border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full animate-spin" />
              <p className="tracking-[0.2em] text-[10px] uppercase text-[#D4AF37] animate-pulse">Synchronizing Market Feeds...</p>
            </div>
          ) : error || !rates ? (
            <div className="w-full border border-red-950/40 bg-[#11100D] p-8 text-center rounded-sm shadow-xl font-sans">
              <p className="text-sm text-red-400 font-light tracking-wide mb-4">Unable to stream current valuation indexes from the showroom core matrix.</p>
              <button 
                onClick={fetchLiveRates}
                className="bg-transparent border border-[#D4AF37] text-[#D4AF37] px-5 py-2 text-xs uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-all duration-300 rounded-sm"
              >
                Retry Stream
              </button>
            </div>
          ) : (
            <div className="space-y-10 animate-fade-in">
              
              {/* Desktop & Tablet Table Framework */}
              <div className="hidden sm:block bg-[#11100D] border border-[#AA7C11]/20 rounded-sm shadow-2xl overflow-hidden relative">
                <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-[#D4AF37]/30" />
                <div className="absolute top-2 right-2 w-1.5 h-1.5 border-t border-r border-[#D4AF37]/30" />
                <div className="absolute bottom-2 left-2 w-1.5 h-1.5 border-b border-l border-[#D4AF37]/30" />
                <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-[#D4AF37]/30" />

                <table className="w-full text-left font-sans border-collapse">
                  <thead>
                    <tr className="border-b border-[#AA7C11]/20 bg-[#161512] text-[10px] tracking-[0.25em] uppercase text-[#A69076] h-14">
                      <th className="pl-8 font-medium">Metal Type</th>
                      <th className="px-6 font-medium">Purity</th>
                      <th className="pr-8 text-right font-medium">Rate Per Gram</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#AA7C11]/10 text-stone-200 font-light tracking-wide">
                    {activeRatesRows.map((row, index) => (
                      <tr key={index} className="hover:bg-[#141310] transition-colors duration-200 h-16">
                        <td className="pl-8 font-serif text-lg text-white font-medium">{row.metal}</td>
                        <td className="px-6 font-mono text-xs text-stone-400">{row.purity}</td>
                        <td className="pr-8 text-right font-mono text-base text-[#D4AF37] font-medium">{row.rate}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card Stack Layout Representation */}
              <div className="sm:hidden space-y-4">
                {activeRatesRows.map((row, index) => (
                  <div 
                    key={index}
                    className="bg-[#11100D] border border-[#AA7C11]/20 p-5 rounded-sm flex items-center justify-between shadow-xl relative"
                  >
                    <div className="space-y-1">
                      <h3 className="font-serif text-base text-white tracking-wide">{row.metal}</h3>
                      <span className="block font-mono text-[10px] text-[#A69076]">Purity Index: {row.purity}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[9px] font-sans text-stone-500 uppercase tracking-widest mb-0.5">Per Gram</span>
                      <span className="font-mono text-base text-[#D4AF37] font-medium">{row.rate}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* UPDATED: Dynamic Status Footer Note Layer mapped to database logs */}
              <div className="text-center font-sans">
                <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#A69076] bg-[#161512] px-5 py-2 border border-stone-900 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse" />
                  Last Updated : {formatDate(rates.updatedAt)}
                </span>
              </div>

              {/* Informational Warning Container */}
              <div className="relative border border-[#D4AF37]/10 bg-[#11100D]/30 p-6 md:p-8 text-center rounded-sm max-w-2xl mx-auto">
                <div className="absolute top-0 left-4 w-4 h-[1px] bg-[#D4AF37]/30" />
                <div className="absolute top-0 right-4 w-4 h-[1px] bg-[#D4AF37]/30" />
                <div className="absolute bottom-0 left-4 w-4 h-[1px] bg-[#D4AF37]/30" />
                <div className="absolute bottom-0 right-4 w-4 h-[1px] bg-[#D4AF37]/30" />

                <p className="font-sans text-xs font-light tracking-wide text-[#C4B5A3]/80 leading-relaxed text-balance">
                  Rates are indicative and may vary slightly at the time of purchase depending on market fluctuations and making charges.
                </p>
              </div>

            </div>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}

export default function PublicLiveRatesDashboardPage() {
  return (
    <Suspense 
      fallback={
        <div className="min-h-screen w-full bg-[#0B0A08] flex items-center justify-center font-serif text-[#D4AF37] tracking-widest text-xs uppercase animate-pulse">
          Loading Live Metal Market...
        </div>
      }
    >
      <RatesPageContent />
    </Suspense>
  );
}