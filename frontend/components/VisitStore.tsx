import React from 'react';
import Image from 'next/image';

// Interface for type-safe information highlights [cite: 54, 60]
interface FeatureHighlight {
  id: string;
  text: string;
}

export default function VisitStore() {
  // Highlights array structured for seamless data mapping and future localization [cite: 53]
  const highlights: FeatureHighlight[] = [
    { id: 'est', text: 'Established 1985' },
    { id: 'trust', text: 'Trusted Jewellery Destination' },
    { id: 'service', text: 'Personalized Service' },
    { id: 'collection', text: 'Premium Collections' },
  ];

  return (
    <section className="relative w-full bg-[#0B0A08] py-16 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/10 selection:bg-[#D4AF37] selection:text-black">
      {/* Premium Luxury Ambient Glow matching showroom design language [cite: 53] */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.04),transparent_65%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto z-10 flex flex-col items-center">
        
        {/* Luxury Section Header consistent with previous showroom sections [cite: 51] */}
        <div className="text-center mb-12">
          <h2 className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-2">
            Visit Our Store
          </h2>
          <div className="flex items-center justify-center gap-3 opacity-50">
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="w-1 h-1 rotate-45 bg-[#D4AF37]" />
            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </div>

        {/* Master Layout: Responsive Two-Column Grid on Desktop, Single Column Stack on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 w-full items-center">
          
          {/* Left Column: Large Luxury Store Image Showcase [cite: 20] */}
          <div className="group relative w-full h-[300px] sm:h-[400px] lg:h-[480px] bg-[#11100D] border border-[#AA7C11]/30 hover:border-[#D4AF37] transition-all duration-700 ease-out overflow-hidden rounded-[2px] shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
            <Image
              src="/store/showroom.jpg"
              alt="Sri Lakhan Luxury Showroom"
              fill
              sizes="(max-w-1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            />
            {/* Subtle overlay accentuation to deepen shadows */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-700" />
            
            {/* Inner Luxury Corner Accents */}
            <div className="absolute top-3 left-3 w-2 h-2 border-t border-l border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
            <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
            <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
            <div className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
          </div>

          {/* Right Column: Premium Store Information & Branding Content */}
          <div className="flex flex-col items-start text-left">
            
            {/* Branding Hierarchy */}
            <span className="text-[10px] tracking-[0.25em] text-[#A69076] uppercase font-light mb-1">
              Under the Proprietorship of L. P. & Son&apos;s Jewellers
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#AA7C11] font-light tracking-wide mb-1 select-none">
              Sri Lakhan
            </h3>
            <p className="text-xs tracking-[0.2em] text-[#D4AF37] uppercase font-medium mb-6">
              Jamshedpur, Jharkhand
            </p>

            {/* Premium Invitation Paragraph [cite: 52] */}
            <p className="text-sm sm:text-base text-[#C4B5A3] font-light leading-relaxed tracking-wide mb-8 text-balance">
              We cordially invite you to cross our threshold and immerse yourself in an unmatched world of opulence. Step into our Jamshedpur showroom to touch, feel, and experience generations of master craftsmanship in real time. Let our family assist your family in finding the perfect heirloom pieces for your grandest milestones.
            </p>

            {/* Information Grid Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-10">
              {highlights.map((item) => (
                <div key={item.id} className="flex items-center gap-3 group">
                  {/* Custom Minimalist Gold Check Marker */}
                  <div className="w-4 h-4 rounded-full border border-[#D4AF37]/40 flex items-center justify-center shrink-0 bg-[#11100D]">
                    <span className="text-[9px] text-[#D4AF37] select-none">&#10003;</span>
                  </div>
                  <span className="text-xs sm:text-sm text-[#E6C687] font-light tracking-wide group-hover:text-[#FFFDF9] transition-colors duration-300">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Luxury CTA Button matching original layout principles [cite: 17, 53] */}
            <button className="group relative w-full sm:w-56 h-13 px-8 bg-gradient-to-r from-[#AA7C11] via-[#D4AF37] to-[#AA7C11] text-black font-semibold tracking-[0.15em] uppercase text-xs transition-all duration-500 ease-out hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] overflow-hidden rounded-[2px]">
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#FFFDF9] to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Visit Showroom
              </span>
            </button>

          </div>
        </div>

      </div>
    </section>
  );
}