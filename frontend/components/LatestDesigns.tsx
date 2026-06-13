'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { apiGet } from '@/lib/api';

interface Design {
  _id: string;
  name: string;
  slug: string;
  description: string;
  images: string[];
  collectionId: {
    title: string;
  };
}

interface ApiResponse {
  success: boolean;
  data: Design[];
}

export default function LatestDesigns() {
  const [designs, setDesigns] = useState<Design[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const fetchFeaturedDesigns = async () => {
      try {
        setLoading(true);
        const response = await apiGet<ApiResponse>('/designs/featured');
        if (response && response.success && Array.isArray(response.data)) {
          setDesigns(response.data);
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

    fetchFeaturedDesigns();
  }, []);

  // Separating the first item as the large featured design card
  const featuredDesign = designs[0];
  const gridDesigns = designs.slice(1);

  return (
    <section className="relative w-full bg-[#0B0A08] py-16 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/10 selection:bg-[#D4AF37] selection:text-black">
      {/* Premium Luxury Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.05),transparent_50%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto z-10 flex flex-col items-center">

        {/* Luxury Section Header matching existing showroom styles */}
        <div className="text-center mb-12">
          <h2 className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-2">
            Latest Designs
          </h2>
          <div className="flex items-center justify-center gap-3 opacity-50">
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="w-1 h-1 rotate-45 bg-[#D4AF37]" />
            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center h-[400px]">
            <p className="text-[#D4AF37] animate-pulse tracking-wide text-sm font-light">
              Loading designs...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="flex justify-center items-center h-[400px]">
            <p className="text-red-400 tracking-wide text-sm font-light border border-red-900/50 bg-red-950/20 px-6 py-3 rounded">
              Unable to load designs
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && designs.length === 0 && (
          <div className="flex justify-center items-center h-[400px]">
            <p className="text-gray-400 tracking-wide text-sm font-light">
              No featured designs available
            </p>
          </div>
        )}

        {/* Master Layout: 1 Large Left / 2x2 Right Grid on Desktop, Single Column Stack on Mobile */}
        {!loading && !error && designs.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full lg:gap-8">

            {/* Left Column: One Large Featured Design Card */}
            {featuredDesign && (
              <Link
                href={`/designs/${featuredDesign.slug}`}
                className="block"
              >
                <div className="group relative w-full h-[400px] sm:h-[500px] lg:h-full min-h-[400px] lg:min-h-[550px] bg-[#11100D] border border-[#AA7C11]/30 hover:border-[#D4AF37] transition-all duration-700 ease-out overflow-hidden rounded-[2px] shadow-[0_10px_30px_rgba(0,0,0,0.5)] cursor-pointer">
                  {featuredDesign.images?.[0] && (
                    <Image
                      src={featuredDesign.images[0]}
                      alt={featuredDesign.name}
                      fill
                      sizes="(max-w-1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      priority
                    />
                  )}
                  {/* Dark Luxury Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/90 group-hover:from-black/30 group-hover:via-black/20 group-hover:to-black/80 transition-colors duration-700 ease-out" />

                  {/* Inner Luxury Corner Accents */}
                  <div className="absolute top-3 left-3 w-2 h-2 border-t border-l border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
                  <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
                  <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
                  <div className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />

                  {/* Bottom-Left Content */}
                  <div className="absolute inset-0 flex flex-col justify-end items-start p-6 sm:p-8 md:p-10 text-left z-10">
                    <span className="text-[10px] sm:text-xs tracking-[0.25em] text-[#D4AF37] uppercase font-medium mb-1.5 opacity-90">
                      {featuredDesign.collectionId?.title}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#C4B5A3] font-light tracking-wide mb-5 select-none">
                      {featuredDesign.name}
                    </h3>
                    <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                      <span className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] font-medium tracking-[0.2em] uppercase relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] group-hover:after:w-full after:transition-all after:duration-500 ease-out">
                        View Design <span className="text-sm font-sans select-none leading-none">&rarr;</span>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* Right Column: Four Smaller Design Cards in a 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-6">
              {gridDesigns.map((item) => (
                <Link
                  href={`/designs/${item.slug}`}
                  key={item._id}
                  className="block"
                >
                  <div
                    className="group relative w-full h-[320px] sm:h-[240px] lg:h-[263px] bg-[#11100D] border border-[#AA7C11]/30 hover:border-[#D4AF37] transition-all duration-700 ease-out overflow-hidden rounded-[2px] shadow-[0_10px_30px_rgba(0,0,0,0.5)] cursor-pointer"
                  >
                    {item.images?.[0] && (
                      <Image
                        src={item.images[0]}
                        alt={item.name}
                        fill
                        sizes="(max-w-640px) 100vw, (max-w-1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      />
                    )}
                    {/* Dark Luxury Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/90 group-hover:from-black/40 group-hover:via-black/20 group-hover:to-black/80 transition-colors duration-700 ease-out" />

                    {/* Inner Luxury Corner Accents */}
                    <div className="absolute top-3 left-3 w-2 h-2 border-t border-l border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
                    <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
                    <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
                    <div className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />

                    {/* Bottom-Left Content */}
                    <div className="absolute inset-0 flex flex-col justify-end items-start p-5 text-left z-10">
                      <span className="text-[9px] sm:text-[10px] tracking-[0.25em] text-[#D4AF37] uppercase font-medium mb-1 opacity-90">
                        {item.collectionId?.title}
                      </span>
                      <h3 className="font-serif text-lg sm:text-xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#C4B5A3] font-light tracking-wide mb-3 select-none">
                        {item.name}
                      </h3>
                      <div className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                        <span className="inline-flex items-center gap-2 text-[#D4AF37] text-[10px] font-medium tracking-[0.2em] uppercase relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] group-hover:after:w-full after:transition-all after:duration-500 ease-out">
                          View Design <span className="text-xs font-sans select-none leading-none">&rarr;</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

          </div>
        )}

      </div>
    </section>
  );
}