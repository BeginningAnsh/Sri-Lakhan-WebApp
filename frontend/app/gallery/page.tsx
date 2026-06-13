'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { apiGet } from '@/lib/api';

interface GalleryItem {
  _id: string;
  title: string;
  image: string;
}

interface ApiResponse {
  success: boolean;
  data: GalleryItem[];
}

export default function GalleryPage() {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setLoading(true);
        const response = await apiGet<ApiResponse>('/gallery');
        if (response && response.success && Array.isArray(response.data)) {
          setGalleryItems(response.data);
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

    fetchGallery();
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#0B0A08] text-[#C4B5A3] selection:bg-[#D4AF37] selection:text-black overflow-hidden">
      
      {/* Global Shared Header Navbar */}
      <Navbar />

      {/* ==================== HERO SECTION ==================== */}
      <header className="relative w-full h-[50vh] sm:h-[55vh] bg-[#0B0A08] flex items-center justify-center pt-20 border-b border-[#D4AF37]/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.06),transparent_60%)] pointer-events-none" />
        
        <div className="relative max-w-4xl mx-auto text-center px-4 z-10 flex flex-col items-center">
          <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#A69076] mb-3">
            Exquisite Masterpieces
          </span>
          
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#AA7C11] tracking-[0.25em] font-extralight uppercase pl-[0.25em] mb-4">
            Gallery
          </h1>

          <div className="flex items-center justify-center gap-3 opacity-60 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37] bg-[#0B0A08]" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>

          <p className="text-sm sm:text-base text-[#C4B5A3] font-light tracking-wide max-w-xl leading-relaxed text-balance">
            A showcase of timeless craftsmanship.
          </p>
        </div>

        {/* Framing Layout Corners */}
        <div className="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-[#D4AF37]/10 hidden md:block" />
        <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-[#D4AF37]/10 hidden md:block" />
      </header>

      {/* ==================== MASONRY-STYLE SHOWROOM GALLERY GRID ==================== */}
      <main className="w-full py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center h-[400px]">
            <p className="text-[#D4AF37] animate-pulse tracking-wide text-sm font-light">
              Loading gallery...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="flex justify-center items-center h-[400px]">
            <p className="text-red-400 tracking-wide text-sm font-light border border-red-900/50 bg-red-950/20 px-6 py-3 rounded">
              Unable to load gallery
            </p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && galleryItems.length === 0 && (
          <div className="flex justify-center items-center h-[400px]">
            <p className="text-gray-400 tracking-wide text-sm font-light">
              No gallery images available
            </p>
          </div>
        )}

        {/* Responsive dynamic column tracking layout (4 columns desktop, 3 tablet, 2 mobile) */}
        {!loading && !error && galleryItems.length > 0 && (
          <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
            {galleryItems.map((item, index) => {
              // Alternating deliberate structural heights to simulate a flawless pure-CSS masonry aesthetic
              const heights = ['h-[240px]', 'h-[360px]', 'h-[280px]', 'h-[400px]', 'h-[320px]'];
              const assignedHeight = heights[index % heights.length];

              return (
                <div
                  key={item._id}
                  className={`break-inside-avoid relative w-full ${assignedHeight} bg-[#11100D] border border-[#AA7C11]/20 hover:border-[#D4AF37] hover:shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-all duration-700 ease-out overflow-hidden rounded-[2px] cursor-pointer group`}
                >
                  {/* Premium Image Handler with Zoom Transform */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-w-640px) 50vw, (max-w-1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                  />

                  {/* Dark Luxury Overlay Layer */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />

                  {/* Fine Micro Corner Line Accents on Hover */}
                  <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-[#D4AF37]/0 group-hover:border-[#D4AF37]/60 transition-all duration-500" />
                  <div className="absolute top-2 right-2 w-1.5 h-1.5 border-t border-r border-[#D4AF37]/0 group-hover:border-[#D4AF37]/60 transition-all duration-500" />
                  <div className="absolute bottom-2 left-2 w-1.5 h-1.5 border-b border-l border-[#D4AF37]/0 group-hover:border-[#D4AF37]/60 transition-all duration-500" />
                  <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-[#D4AF37]/0 group-hover:border-[#D4AF37]/60 transition-all duration-500" />
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* ==================== CONCLUDING SECTION ==================== */}
      <section className="relative w-full py-20 px-4 text-center border-t border-[#D4AF37]/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.03),transparent_60%)] pointer-events-none" />
        
        <div className="relative max-w-2xl mx-auto z-10 flex flex-col items-center">
          <div className="w-12 h-[1px] bg-[#D4AF37]/20 mb-6" />
          
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#AA7C11] tracking-[0.25em] font-light uppercase mb-4">
            Every Piece Tells A Story
          </h2>
          
          <p className="text-[10px] sm:text-xs tracking-[0.2em] text-[#A69076] uppercase font-light">
            Sri Lakhan Jewellers &bull; Established 1985
          </p>
          
          <div className="w-12 h-[1px] bg-[#D4AF37]/20 mt-6" />
        </div>
      </section>

      {/* Global Shared Footer */}
      <Footer />

    </div>
  );
}