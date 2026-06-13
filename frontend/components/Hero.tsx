import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[85vh] bg-[#0B0A08] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 selection:bg-[#D4AF37] selection:text-black">
      {/* Premium Ambient Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(212,175,55,0.08),transparent_65%)]" />
      
      {/* Subtle Ambient Gold Dust Effect (Static/No Ping) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-[#D4AF37] rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-[#F3E5AB] rounded-full" />
        <div className="absolute bottom-1/3 left-1/3 w-1 h-1 bg-[#AA7C11] rounded-full" />
      </div>

      {/* Hero Content Container */}
      <div className="relative max-w-5xl w-full text-center z-10 flex flex-col items-center justify-center py-12">
        
        {/* 1. LPJ Emblem Logo */}
        <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 mb-[-30px] drop-shadow-[0_0_45px_rgba(212,175,55,0.55)]">
          <Image
            src="/branding/lpj-emblem.png"
            alt="LPJ Emblem Logo"
            fill
            priority
            className="object-contain"
          />
        </div>

        {/* 2. Sri Lakhan Typography Image */}
        <div className="relative w-80 h-20 sm:w-[520px] sm:h-28 md:w-[650px] md:h-36 mb-4 drop-shadow-[0_0_25px_rgba(212,175,55,0.25)]">
          <Image
            src="/branding/sri-lakhan-logo.png"
            alt="SRI LAKHAN"
            fill
            priority
            className="object-contain"
          />
        </div>

        {/* 3. Since 1985 (Heritage Tagline) */}
        <p className="text-xs sm:text-sm md:text-base tracking-[0.3em] uppercase text-[#D4AF37] font-medium mb-6 pl-[0.3em]">
          A Heritage of Trust Since 1985
        </p>

        {/* Divider Design */}
        <div className="flex items-center justify-center gap-4 w-full max-w-xs mb-6 opacity-60">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <div className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37] bg-[#0B0A08]" />
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* 4. Proprietorship Information */}
        <div className="flex flex-col items-center gap-1 mb-8 max-w-md mx-auto">
          <p className="text-[10px] sm:text-xs tracking-[0.25em] text-[#A69076] uppercase font-light">
            Under the Proprietorship of
          </p>
          <p className="text-sm sm:text-base tracking-[0.15em] text-[#E6C687] font-medium font-serif">
            L. P. & Son&apos;s Jewellers
          </p>
        </div>

        {/* 5. Description */}
        <p className="max-w-2xl text-sm sm:text-base md:text-lg text-[#C4B5A3] font-light leading-relaxed tracking-wide mb-12 px-4 text-balance">
          Discover timeless gold, silver and diamond jewellery crafted with elegance and trust for generations.
        </p>

        {/* 6. Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto px-6">
          
          {/* Primary CTA */}
          <Link
            href="/collections"
            className="group relative w-full sm:w-52 h-12 px-8 bg-gradient-to-r from-[#AA7C11] via-[#D4AF37] to-[#AA7C11] text-black font-semibold tracking-[0.15em] uppercase text-xs transition-all duration-500 ease-out hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] overflow-hidden rounded-[2px] flex items-center justify-center"
>
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#FFFDF9] to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
            <span className="relative z-10 flex items-center justify-center gap-2">
              Explore Collections
            </span>
          </Link>

          {/* Secondary CTA */}
          <Link
            href="/contact"
            className="group relative w-full sm:w-52 h-12 px-8 bg-transparent text-[#E6C687] font-medium tracking-[0.15em] uppercase text-xs border border-[#AA7C11]/50 hover:border-[#D4AF37] transition-all duration-500 ease-out overflow-hidden rounded-[2px]"
          >
            <span className="absolute inset-0 w-full h-full bg-[#D4AF37]/5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <span className="relative flex items-center justify-center h-12 px-8 ">
              Visit Store
            </span>
          </Link>
          
        </div>
      </div>

      {/* Decorative Bottom Corner Framing Elements */}
      <div className="absolute bottom-8 left-8 w-12 h-12 border-b border-l border-[#D4AF37]/20 hidden md:block" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-[#D4AF37]/20 hidden md:block" />
      <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-[#D4AF37]/20 hidden md:block" />
      <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-[#D4AF37]/20 hidden md:block" />
    </section>
  );
}