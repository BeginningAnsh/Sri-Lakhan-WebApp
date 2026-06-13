import React from 'react';
import Image from 'next/image';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// --- TYPE DEFINITIONS ---
interface ValuePillar {
  id: string;
  title: string;
  description: string;
}

interface LegacyNode {
  id: string;
  role: string;
  name: string;
  subtitle: string;
  image: string;
}

export default function AboutPage() {
  // Legacy timeline data array structured for presentation [cite: 77]
  const legacyTimeline: LegacyNode[] = [
    {
      id: 'founder',
      role: 'Founder',
      name: 'Shree Lakhan Prasad',
      subtitle: 'Established 1985',
      image: '/legacy/founder.jpg',
    },
    {
      id: 'proprietor',
      role: 'Proprietor',
      name: 'Shree Dharam Kumar Verma',
      subtitle: "L. P. & Son's Jewellers",
      image: '/legacy/proprietor.jpg',
    },
  ];

  // Core brand values matching the showroom design pillars [cite: 53]
  const values: ValuePillar[] = [
    {
      id: 'heritage',
      title: 'Heritage',
      description: 'Preserving a timeless legacy of purity and elegance passed down through generations.',
    },
    {
      id: 'trust',
      title: 'Trust',
      description: 'Built on uncompromising transparency and hallmark purity guaranteed since day one.',
    },
    {
      id: 'craftsmanship',
      title: 'Craftsmanship',
      description: 'Every masterpiece is meticulously detailed by master artisans with absolute perfection.',
    },
    {
      id: 'service',
      title: 'Personal Service',
      description: 'Experience true boutique hospitality tailored precisely to your family milestones.',
    },
  ];

  return (
    <div className="w-full min-h-screen bg-[#0B0A08] text-[#C4B5A3] selection:bg-[#D4AF37] selection:text-black overflow-hidden">
      
      {/* Shared Global Navigation */}
      <Navbar />

      {/* ==================== HERO SECTION ==================== */}
      <header className="relative w-full h-[55vh] sm:h-[60vh] bg-[#0B0A08] flex items-center justify-center pt-20 border-b border-[#D4AF37]/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.06),transparent_60%)] pointer-events-none" />
        
        <div className="relative max-w-4xl mx-auto text-center px-4 z-10 flex flex-col items-center">
          <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#D4AF37] font-medium mb-3">
            Our Story
          </span>
          
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#AA7C11] tracking-[0.25em] font-extralight uppercase pl-[0.25em] mb-4">
            About Sri Lakhan
          </h1>

          <div className="flex items-center justify-center gap-3 opacity-60 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37] bg-[#0B0A08]" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>

          <p className="text-xs sm:text-sm md:text-base tracking-[0.2em] uppercase text-[#A69076] font-light">
            A Heritage of Trust Since 1985
          </p>
        </div>
      </header>

      {/* ==================== LEGACY SECTION ==================== */}
      <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 border-b border-[#D4AF37]/5 bg-[#0D0C0A]">
        <div className="relative max-w-4xl mx-auto z-10 flex flex-col items-center">
          
          <div className="text-center mb-12">
            <h2 className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-2">
              Our Legacy
            </h2>
            <div className="flex items-center justify-center gap-2 opacity-40">
              <div className="h-[1px] w-6 bg-[#D4AF37]" />
              <div className="w-1 h-1 rotate-45 bg-[#D4AF37]" />
              <div className="h-[1px] w-6 bg-[#D4AF37]" />
            </div>
          </div>
          
          <div className="flex flex-col items-center w-full">
            {legacyTimeline.map((item, index) => (
              <React.Fragment key={item.id}>
                {/* Portrait Timeline Block */}
                <div className="flex flex-col items-center text-center group">
                  <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full border-2 border-[#AA7C11]/40 group-hover:border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.1)] group-hover:shadow-[0_0_30px_rgba(212,175,55,0.25)] transition-all duration-700 ease-out overflow-hidden bg-[#11100D]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="144px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  
                  <span className="text-[10px] tracking-[0.25em] text-[#A69076] uppercase font-medium mt-4 mb-1">
                    {item.role}
                  </span>
                  <h4 className="font-serif text-lg text-[#E6C687] tracking-wide font-normal">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#C4B5A3] font-light tracking-wide mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                {/* Vertical Connector Line */}
                {index < legacyTimeline.length - 1 && (
                  <div className="w-[1px] h-16 bg-gradient-to-b from-[#D4AF37] via-[#AA7C11]/20 to-[#D4AF37] my-4 opacity-60" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== STORY SECTION ==================== */}
      <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 border-b border-[#D4AF37]/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.03),transparent_70%)] pointer-events-none" />
        
        <div className="relative max-w-3xl mx-auto z-10 text-center">
          <div className="text-center mb-10">
            <h2 className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-2">
              The Journey
            </h2>
            <div className="flex items-center justify-center gap-2 opacity-40">
              <div className="h-[1px] w-6 bg-[#D4AF37]" />
              <div className="w-1 h-1 rotate-45 bg-[#D4AF37]" />
              <div className="h-[1px] w-6 bg-[#D4AF37]" />
            </div>
          </div>

          {/* Luxury Editorial Paragraphs */}
          <div className="space-y-8 text-base sm:text-lg text-[#C4B5A3] font-light leading-relaxed tracking-wide text-balance">
            <p>
              Since taking our foundational steps in <span className="text-[#E6C687]">1985</span>, Sri Lakhan has carved out an illustrious narrative as Jamshedpur&apos;s luxury landmark. Operating under the trusted proprietorship of <span className="text-[#E6C687]">L. P. Son&apos;s Jewellers</span>, our showroom has been the heart of matrimonial and celebratory milestones for generations of discerning families.
            </p>
            <p>
              Our history is defined by a deep affinity for fine Indian heritage and an unyielding standard of purity. By seamlessly balancing time-honored artisanal methods with contemporary design concepts, we transform classic metals and precious diamonds into intimate, physical poetry that safe-keeps your legacies forever.
            </p>
          </div>
        </div>
      </section>

      {/* ==================== VALUES SECTION ==================== */}
      <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 border-b border-[#D4AF37]/5 bg-[#0D0C0A]">
        <div className="relative max-w-5xl mx-auto z-10">
          
          <div className="text-center mb-12">
            <h2 className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-2">
              Our Core Values
            </h2>
            <div className="flex items-center justify-center gap-2 opacity-40">
              <div className="h-[1px] w-6 bg-[#D4AF37]" />
              <div className="w-1 h-1 rotate-45 bg-[#D4AF37]" />
              <div className="h-[1px] w-6 bg-[#D4AF37]" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {values.map((value) => (
              <div
                key={value.id}
                className="group relative bg-[#11100D] border border-[#AA7C11]/20 hover:border-[#D4AF37]/50 transition-all duration-500 rounded-[2px] p-6 text-center"
              >
                {/* Decorative Frame Elements */}
                <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-[#D4AF37]/10 group-hover:border-[#D4AF37]/40 transition-colors duration-500" />
                <div className="absolute top-2 right-2 w-1.5 h-1.5 border-t border-r border-[#D4AF37]/10 group-hover:border-[#D4AF37]/40 transition-colors duration-500" />
                <div className="absolute bottom-2 left-2 w-1.5 h-1.5 border-b border-l border-[#D4AF37]/10 group-hover:border-[#D4AF37]/40 transition-colors duration-500" />
                <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-[#D4AF37]/10 group-hover:border-[#D4AF37]/40 transition-colors duration-500" />

                {/* Minimalist Accent Circle */}
                <div className="w-9 h-9 rounded-full border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-4 bg-[#0B0A08]">
                  <div className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]" />
                </div>

                <h3 className="font-serif text-lg text-[#E6C687] tracking-wide mb-2 font-normal">
                  {value.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#A69076] font-light leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CONCLUDING SECTION ==================== */}
      <section className="relative w-full py-24 px-4 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05),transparent_60%)] pointer-events-none" />
        
        <div className="relative max-w-2xl mx-auto z-10 flex flex-col items-center">
          <div className="w-12 h-[1px] bg-[#D4AF37]/30 mb-6" />
          
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#AA7C11] tracking-[0.2em] font-light uppercase mb-4">
            Serving Generations Since 1985
          </h2>
          
          <p className="text-xs sm:text-sm tracking-[0.15em] text-[#A69076] uppercase font-light">
            Sri Lakhan Jewellers &bull; Jamshedpur
          </p>
          
          <div className="w-12 h-[1px] bg-[#D4AF37]/30 mt-6" />
        </div>
      </section>

      {/* Shared Global Footer */}
      <Footer />

    </div>
  );
}