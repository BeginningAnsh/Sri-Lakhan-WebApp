'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiGet } from '@/lib/api';

interface RateData {
  gold24k: number;
  gold22k: number;
  gold18k: number;
  silver: number;
  updatedAt?: string; // Capture the schema timestamp directly from the backend
}

export default function RateStrip() {
  const [rates, setRates] = useState<RateData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoading(true);
        const response = await apiGet<any>('/api/rates').catch(() => apiGet<any>('/rates'));
        const rateObj = response?.data || (response?.gold24k !== undefined ? response : null);
        
        if (rateObj) {
          setRates(rateObj);
          setError(false);
        } else {
          setError(true);
        }
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchRates();
  }, []);

  const formatPrice = (val: number) => {
    return `₹${val.toLocaleString('en-IN')}`;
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

  return (
    <section className="relative w-full bg-[#0B0A08] py-12 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/10 selection:bg-[#D4AF37] selection:text-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.04),transparent_70%)] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto z-10 flex flex-col items-center">
        
        {/* Luxury Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-2">
            Today&apos;s Live Rates
          </h2>
          <div className="flex items-center justify-center gap-3 opacity-50">
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="w-1 h-1 rotate-45 bg-[#D4AF37]" />
            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-16 w-full">
            <p className="text-[#D4AF37] animate-pulse tracking-[0.15em] text-xs uppercase font-light font-sans">
              Syncing Showroom Rates...
            </p>
          </div>
        ) : error || !rates ? (
          <div className="text-center py-8 font-sans">
            <p className="text-stone-500 text-xs uppercase tracking-widest mb-6">Live Rates Temporarily Unavailable</p>
            <Link 
              href="/rates"
              className="group/btn inline-flex items-center gap-2 bg-transparent text-[#D4AF37] border border-[#D4AF37]/30 hover:border-[#D4AF37] text-[11px] font-sans font-semibold tracking-[0.2em] uppercase px-6 py-3 transition-all duration-500 ease-out hover:bg-[#D4AF37] hover:text-black rounded-sm"
            >
              Show Live Rates <span className="text-xs transition-transform duration-300 group-hover/btn:translate-x-1">&rarr;</span>
            </Link>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center gap-6 max-w-4xl px-4 sm:px-0 mb-10 animate-fade-in">
            
            {/* TIER 1: FEATURED 22K GOLD BOX */}
            <div className="w-full sm:w-2/3 lg:w-1/2 relative group bg-[#11100D] border border-[#D4AF37]/40 hover:border-[#D4AF37] transition-all duration-500 rounded-[2px] p-7 text-center shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
              <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors duration-500" />
              <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors duration-500" />
              <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors duration-500" />
              <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#D4AF37]/60 group-hover:border-[#D4AF37] transition-colors duration-500" />

              <h3 className="text-xs tracking-[0.25em] text-[#D4AF37] font-semibold uppercase mb-2 font-sans">
                22K GOLD
              </h3>
              <p className="font-serif text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#AA7C11] font-light tracking-wide">
                {formatPrice(rates.gold22k)}
                <span className="text-sm font-sans tracking-normal text-[#C4B5A3] font-light ml-1">/g</span>
              </p>
            </div>

            {/* TIER 2: SECONDARY INDICES */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              {[
                { label: '24K GOLD', price: `${formatPrice(rates.gold24k)}/g` },
                { label: '18K GOLD', price: `${formatPrice(rates.gold18k)}/g` },
                { label: 'SILVER', price: `${formatPrice(rates.silver)}/g` }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="relative group bg-[#11100D] border border-[#AA7C11]/20 hover:border-[#D4AF37]/50 transition-colors duration-500 rounded-[2px] p-5 text-center shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
                >
                  <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-[#D4AF37]/30 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
                  <div className="absolute top-2 right-2 w-1.5 h-1.5 border-t border-r border-[#D4AF37]/30 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
                  <div className="absolute bottom-2 left-2 w-1.5 h-1.5 border-b border-l border-[#D4AF37]/30 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
                  <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-[#D4AF37]/30 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />

                  <h4 className="text-[10px] sm:text-xs tracking-[0.2em] text-[#A69076] font-medium uppercase mb-2 font-sans">
                    {item.label}
                  </h4>
                  <p className="font-serif text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] to-[#E6C687] font-light tracking-wide">
                    {item.price.split('/')[0]}
                    <span className="text-xs font-sans tracking-normal text-[#C4B5A3] font-light ml-0.5">/g</span>
                  </p>
                </div>
              ))}
            </div>

            {/* RESTORED: Last Updated Timestamp Module with micro-shimmer pulsing accent indicator[cite: 13] */}
            <div className="flex items-center gap-2 text-[10px] sm:text-xs tracking-[0.15em] text-[#A69076] uppercase font-light font-sans pt-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse" />
              Last Updated : {formatDate(rates.updatedAt)}
            </div>

            {/* BUTTON LINK ARCHITECTURE */}
            <div className="w-full flex justify-center pt-2">
              <Link 
                href="/rates"
                className="group/btn inline-flex items-center justify-center gap-2 bg-transparent text-[#D4AF37] border border-[#D4AF37]/30 hover:border-[#D4AF37] text-[11px] font-sans font-semibold tracking-[0.2em] uppercase px-8 py-3.5 transition-all duration-500 ease-out hover:bg-[#D4AF37] hover:text-black hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] rounded-sm"
              >
                Show Live Rates
                <span className="text-xs transition-transform duration-300 ease-out group-hover/btn:translate-x-1 leading-none font-sans select-none">
                  &rarr;
                </span>
              </Link>
            </div>

          </div>
        )}
      </div>
    </section>
  );
}