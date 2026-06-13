import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface CollectionItem {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
}

export default function FeaturedCollections() {
  // Static permanent showroom categories mapping to the query string layout parameters
  const collections: CollectionItem[] = [
    {
      id: 'bridal',
      title: 'Bridal Collection',
      description: 'Timeless wedding jewellery',
      image: '/collections/newBridal.jpg',
      link: '/designs?collection=bridal-collection',
    },
    {
      id: 'gold',
      title: 'Gold Jewellery',
      description: 'Traditional & modern designs',
      image: '/collections/newGold.jpg',
      link: '/designs?collection=gold-jewellery',
    },
    {
      id: 'diamond',
      title: 'Diamond Collection',
      description: 'Crafted for elegance',
      image: '/collections/newDiamond.jpg',
      link: '/designs?collection=diamond-collection',
    },
    {
      id: 'silver',
      title: 'Silver Collection',
      description: 'Contemporary silver artistry',
      image: '/collections/newSilver.jpg',
      link: '/designs?collection=silver-collection',
    },
  ];

  return (
    <section className="relative w-full bg-[#0B0A08] py-16 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/10 selection:bg-[#D4AF37] selection:text-black">
      {/* Premium Luxury Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.05),transparent_50%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto z-10 flex flex-col items-center">
        
        {/* Luxury Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-2">
            Signature Collections
          </h2>
          <div className="flex items-center justify-center gap-3 opacity-50">
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="w-1 h-1 rotate-45 bg-[#D4AF37]" />
            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full lg:gap-8">
          {collections.map((item) => (
            <Link
              key={item.id}
              href={item.link}
              className="group relative w-full h-[320px] md:h-[500px] bg-[#11100D] border border-[#AA7C11]/30 hover:border-[#D4AF37] transition-all duration-700 ease-out overflow-hidden rounded-[2px] shadow-[0_10px_30px_rgba(0,0,0,0.5)] cursor-pointer block"
            >
              {/* Premium Background Image with Hover Zoom */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-w-768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />

              {/* Dynamic Luxury Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/90 group-hover:from-black/40 group-hover:via-black/20 group-hover:to-black/80 transition-colors duration-700 ease-out" />

              {/* Inner Corner Fine Accents */}
              <div className="absolute top-3 left-3 w-2 h-2 border-t border-l border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
              <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
              <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
              <div className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />

              {/* Bottom-Left Aligned Content Block */}
              <div className="absolute inset-0 flex flex-col justify-end items-start p-6 sm:p-8 md:p-10 text-left z-10">
                
                {/* Collection Title */}
                <h3 className="font-serif text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#C4B5A3] font-light tracking-wide mb-1 select-none transition-transform duration-700 ease-out">
                  {item.title}
                </h3>

                {/* Luxury Short Description */}
                <p className="text-xs sm:text-sm text-[#C4B5A3] font-light tracking-wide mb-5 opacity-90">
                  {item.description}
                </p>

                {/* Luxury Text Link Style Button (Fades In / Slides Up) */}
                <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                  <span className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] font-medium tracking-[0.2em] uppercase relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] group-hover:after:w-full after:transition-all after:duration-500 ease-out">
                    Explore Collection <span className="text-sm font-sans select-none leading-none">&rarr;</span>
                  </span>
                </div>

              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}