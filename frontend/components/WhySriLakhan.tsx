import React from 'react';
import Image from 'next/image';

// Interface for strictly typing the core pillar cards
interface ValuePillar {
  id: string;
  title: string;
  description: string;
}

// Interface for strictly typing the luxury statistics counters
interface StatItem {
  value: string;
  label: string;
}

// Interface for strictly typing the legacy timeline portraits
interface LegacyTimelineItem {
  id: string;
  role: string;
  name: string;
  subtitle: string;
  image: string;
}

export default function WhySriLakhan() {
  // Stat rows structured elegantly for presentation and effortless API updates
  const stats: StatItem[] = [
    { value: '1985', label: 'Established' },
    { value: '40+', label: 'Years of Trust' },
    { value: '1000+', label: 'Happy Families' },
    { value: '1', label: 'Trusted Location' },
  ];

  // Legacy timeline details crafted for premium presentation
  const legacyTimeline: LegacyTimelineItem[] = [
    {
      id: 'founder',
      role: 'Founder',
      name: 'Shri. Lakhan Prasad',
      subtitle: 'Established 1985',
      image: '/legacy/founder.jpg',
    },
    {
      id: 'proprietor',
      role: 'Proprietor',
      name: 'Dharam Kumar Verma',
      subtitle: "L. P. & Son's Jewellers",
      image: '/legacy/proprietor.jpg',
    },
  ];

  // Core brand values crafted for Jamshedpur's discerning audience
  const pillars: ValuePillar[] = [
    {
      id: 'heritage',
      title: 'Heritage',
      description: 'Preserving a timeless legacy of purity and elegance passed down through generations.',
    },
    {
      id: 'craftsmanship',
      title: 'Craftsmanship',
      description: 'Every masterpiece is meticulously detailed by master artisans with perfection.',
    },
    {
      id: 'trust',
      title: 'Trust',
      description: 'Built on uncompromising transparency and hallmark purity guaranteed since day one.',
    },
    {
      id: 'service',
      title: 'Personal Service',
      description: 'Experience true boutique hospitality tailored precisely to your family milestones.',
    },
  ];

  return (
    <section className="relative w-full bg-[#0B0A08] py-16 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/10 selection:bg-[#D4AF37] selection:text-black">
      {/* Premium Luxury Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.04),transparent_65%)] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto z-10 flex flex-col items-center">
        
        {/* Luxury Section Header matching existing showroom styles */}
        <div className="text-center mb-12">
          <h2 className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-2">
            Why Sri Lakhan
          </h2>
          <div className="flex items-center justify-center gap-3 opacity-50">
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="w-1 h-1 rotate-45 bg-[#D4AF37]" />
            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </div>

        {/* Premium Statistics Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl border-b border-[#AA7C11]/20 pb-12 mb-16 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="font-serif text-3xl sm:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#AA7C11] font-light tracking-wide mb-1.5">
                {stat.value}
              </span>
              <span className="text-[10px] sm:text-xs tracking-[0.2em] text-[#A69076] uppercase font-light">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Our Legacy Timeline Section */}
        <div className="w-full flex flex-col items-center mb-20">
          <h3 className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-10">
            Our Legacy
          </h3>
          
          <div className="flex flex-col items-center w-full max-w-md">
            {legacyTimeline.map((item, index) => (
              <React.Fragment key={item.id}>
                {/* Timeline Card Node */}
                <div className="flex flex-col items-center text-center group">
                  {/* Circular cropped portrait with luxury borders and soft gold glow */}
                  <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full border-2 border-[#AA7C11]/50 group-hover:border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.15)] group-hover:shadow-[0_0_30px_rgba(212,175,55,0.3)] transition-all duration-700 ease-out overflow-hidden bg-[#11100D]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-w-768px) 144px, 144px"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  
                  {/* Portrait Metadata */}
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

                {/* Vertical gold connector line executed sequentially between portraits */}
                {index < legacyTimeline.length - 1 && (
                  <div className="w-[1px] h-14 bg-gradient-to-b from-[#D4AF37] via-[#AA7C11]/40 to-[#D4AF37] my-4 opacity-70" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Premium Introductory Paragraph */}
        <div className="max-w-2xl text-center mb-16 px-4">
          <p className="text-base sm:text-lg text-[#C4B5A3] font-light leading-relaxed tracking-wide text-balance">
            Established in 1985, Sri Lakhan has proudly served generations of families under the esteemed proprietorship of L. P. & Son&apos;s Jewellers. As Jamshedpur&apos;s most trusted jewellery destination, we honor a golden heritage built upon immaculate quality, profound artistry, and lifetime relationships.
          </p>
        </div>

        {/* Value Pillars Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full px-4 sm:px-0">
          {pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="group relative bg-[#11100D] border border-[#AA7C11]/20 hover:border-[#D4AF37]/50 hover:shadow-[0_4px_25px_rgba(212,175,55,0.05)] transition-all duration-500 rounded-[2px] p-6 text-center"
            >
              {/* Inner Luxury Corner Accents */}
              <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-[#D4AF37]/10 group-hover:border-[#D4AF37]/50 transition-colors duration-500" />
              <div className="absolute top-2 right-2 w-1.5 h-1.5 border-t border-r border-[#D4AF37]/10 group-hover:border-[#D4AF37]/50 transition-colors duration-500" />
              <div className="absolute bottom-2 left-2 w-1.5 h-1.5 border-b border-l border-[#D4AF37]/10 group-hover:border-[#D4AF37]/50 transition-colors duration-500" />
              <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-[#D4AF37]/10 group-hover:border-[#D4AF37]/50 transition-colors duration-500" />

              {/* Minimal Luxury Placeholder Icon Circle */}
              <div className="w-10 h-10 rounded-full border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-4 group-hover:border-[#D4AF37] transition-colors duration-500 bg-[#0B0A08]">
                <div className="w-2 h-2 rotate-45 bg-[#D4AF37]" />
              </div>

              {/* Card Title */}
              <h3 className="font-serif text-lg text-[#E6C687] tracking-wide mb-2 font-normal">
                {pillar.title}
              </h3>

              {/* Supporting Sentence */}
              <p className="text-xs sm:text-sm text-[#C4B5A3] font-light leading-relaxed tracking-normal">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}