'use client';

import { useEffect, useState, FormEvent } from 'react';
import { apiGet, apiPut } from '@/lib/api';

interface RatesData {
  gold24k: number;
  gold22k: number;
  gold18k: number;
  silver: number;
}

interface RatesResponse {
  success: boolean;
  data: RatesData | null;
}

interface RatesUpdateResponse {
  success: boolean;
  message?: string;
  data?: RatesData;
}

export default function AdminRatesPage() {
  const [gold24k, setGold24k] = useState<string>('');
  const [gold22k, setGold22k] = useState<string>('');
  const [gold18k, setGold18k] = useState<string>(''); // Added: 18K State hook array
  const [silver, setSilver] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    const fetchRates = async () => {
      try {
        setLoading(true);
        const response = await apiGet<any>('/api/rates').catch(() => apiGet<any>('/rates'));
        
        // Un-nest response body accurately following structural utility output rules
        const rateObj = response?.data || (response?.gold24k !== undefined ? response : null);
        
        if (rateObj) {
          setGold24k(rateObj.gold24k.toString());
          setGold22k(rateObj.gold22k.toString());
          setGold18k((rateObj.gold18k ?? 0).toString()); // Safely map database value block
          setSilver(rateObj.silver.toString());
        }
      } catch (err) {
        setErrorMessage('Failed to fetch current market rates.');
      } finally {
        setLoading(false);
      }
    };

    fetchRates();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMessage('');
    setErrorMessage('');

    const payload = {
      gold24k: Number(gold24k),
      gold22k: Number(gold22k),
      gold18k: Number(gold18k), // Included explicitly in form submission stream
      silver: Number(silver),
    };

    if (isNaN(payload.gold24k) || isNaN(payload.gold22k) || isNaN(payload.gold18k) || isNaN(payload.silver)) {
      setErrorMessage('Please enter valid numeric values for all rate updates.');
      setSaving(false);
      return;
    }

    try {
      const response = await apiPut<any>('/api/rates', payload).catch(() => apiPut<any>('/rates', payload));
      if (response && (response.success || response.data)) {
        setSuccessMessage('Rates updated successfully');
      } else {
        setErrorMessage('Failed to update rates');
      }
    } catch {
      setErrorMessage('Failed to update rates');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] w-full flex items-center justify-center bg-[#0B0A08]">
        <p className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] animate-pulse">
          Loading Live Showroom Rates...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto font-serif text-stone-100 relative">
      <div className="absolute top-1/4 right-1/4 w-[250px] h-[250px] bg-[#D4AF37] opacity-[0.02] blur-[80px] pointer-events-none rounded-full" />

      {/* Title Header */}
      <div className="mb-10 pb-6 border-b border-[#D4AF37]/10">
        <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-1">
          Commodity Pricing Interface
        </p>
        <h1 className="text-3xl font-normal tracking-wide text-stone-100">
          Update Live Rates
        </h1>
      </div>

      {successMessage && (
        <div className="mb-6 p-4 bg-emerald-950/30 border border-emerald-800/40 text-emerald-300 text-sm rounded-sm font-sans tracking-wide text-center">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="mb-6 p-4 bg-red-950/30 border border-red-800/40 text-red-300 text-sm rounded-sm font-sans tracking-wide text-center">
          {errorMessage}
        </div>
      )}

      {/* Main Luxury Settings Form Card */}
      <div className="bg-[#11100D] border border-[#D4AF37]/10 p-8 md:p-10 rounded-sm shadow-xl relative z-10">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 24K Gold Rate Input */}
            <div className="space-y-2">
              <label htmlFor="gold24k" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                24K Gold Rate <span className="text-stone-500 font-serif lowercase">(per gram)</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 font-sans text-sm">₹</span>
                <input
                  id="gold24k"
                  type="number"
                  step="any"
                  required
                  value={gold24k}
                  onChange={(e) => setGold24k(e.target.value)}
                  className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm pl-10 pr-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors duration-200"
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* 22K Gold Rate Input */}
            <div className="space-y-2">
              <label htmlFor="gold22k" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                22K Gold Rate <span className="text-stone-500 font-serif lowercase">(per gram)</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 font-sans text-sm">₹</span>
                <input
                  id="gold22k"
                  type="number"
                  step="any"
                  required
                  value={gold22k}
                  onChange={(e) => setGold22k(e.target.value)}
                  className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm pl-10 pr-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors duration-200"
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* 18K Gold Rate Input - ADDED: Manual Admin Management field */}
            <div className="space-y-2">
              <label htmlFor="gold18k" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                18K Gold Rate <span className="text-stone-500 font-serif lowercase">(per gram)</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 font-sans text-sm">₹</span>
                <input
                  id="gold18k"
                  type="number"
                  step="any"
                  required
                  value={gold18k}
                  onChange={(e) => setGold18k(e.target.value)}
                  className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm pl-10 pr-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors duration-200"
                  placeholder="0.00"
                />
              </div>
            </div>

            {/* Silver Rate Input */}
            <div className="space-y-2">
              <label htmlFor="silver" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                Silver Rate <span className="text-stone-500 font-serif lowercase">(per gram)</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 font-sans text-sm">₹</span>
                <input
                  id="silver"
                  type="number"
                  step="any"
                  required
                  value={silver}
                  onChange={(e) => setSilver(e.target.value)}
                  className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm pl-10 pr-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors duration-200"
                  placeholder="0.00"
                />
              </div>
            </div>

          </div>

          <div className="pt-4 border-t border-stone-900/60 flex items-center justify-between flex-wrap gap-4">
            <p className="text-[11px] text-stone-500 tracking-wide font-sans max-w-md">
              * Updating these metrics pushes changes instantly to the live storefront marquee ticker ribbon and public summary channels.
            </p>
            <button
              type="submit"
              disabled={saving}
              className="bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0A08] disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] font-medium px-8 py-3.5 transition-all duration-300 rounded-sm cursor-pointer disabled:cursor-not-allowed min-w-[160px] text-center"
            >
              {saving ? 'Saving...' : 'Update Rates'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}