"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { apiGet } from "@/lib/api";

interface CollectionItem {
  _id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  displayOrder: number;
  active: boolean;
}

interface CollectionsApiResponse {
  success: boolean;
  data: CollectionItem[];
}

export default function CollectionsPage() {
  const [collections, setCollections] = useState<CollectionItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        setLoading(true);
        setError(false);
        // Fetches active collections sorted by displayOrder via your API framework
        const response = (await apiGet("/collections")) as CollectionsApiResponse;
        
        if (response && response.success && Array.isArray(response.data)) {
          setCollections(response.data);
        } else {
          setError(true);
        }
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchCollections();
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#0B0A08] text-[#C4B5A3] selection:bg-[#D4AF37] selection:text-black overflow-hidden">
      
      {/* Shared Navbar Component */}
      <Navbar />

      {/* ==================== HERO SECTION ==================== */}
      <header className="relative w-full h-[60vh] sm:h-[65vh] bg-[#0B0A08] flex items-center justify-center pt-20 border-b border-[#D4AF37]/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.06),transparent_60%)] pointer-events-none" />
        
        <div className="relative max-w-4xl mx-auto text-center px-4 z-10 flex flex-col items-center">
          <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#A69076] mb-3">
            A Heritage of Trust Since 1985
          </span>
          
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#AA7C11] tracking-[0.25em] font-extralight uppercase pl-[0.25em] mb-4">
            Our Collections
          </h1>

          <div className="flex items-center justify-center gap-3 opacity-60 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37] bg-[#0B0A08]" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>

          <p className="text-sm sm:text-base text-[#C4B5A3] font-light tracking-wide max-w-xl leading-relaxed text-balance">
            Explore timeless jewellery crafted for generations.
          </p>
        </div>

        {/* Decorative Framing Accent Lines */}
        <div className="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-[#D4AF37]/10 hidden md:block" />
        <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-[#D4AF37]/10 hidden md:block" />
      </header>

      {/* ==================== COLLECTIONS SHOWCASE (ALTERNATING LAYOUT) ==================== */}
      <main className="w-full py-12">
        {loading ? (
          <div className="w-full py-24 flex justify-center items-center">
            <p className="font-serif tracking-[0.25em] text-sm animate-pulse text-[#D4AF37]">
              LOADING SIGNATURE COLLECTIONS...
            </p>
          </div>
        ) : error ? (
          <div className="w-full py-24 flex justify-center items-center px-4">
            <div className="border border-red-900/40 bg-[#11100D] p-8 max-w-md text-center rounded-[2px]">
              <p className="font-light text-sm tracking-wide text-red-400">
                Unable to retrieve master showroom listings. Please check back shortly.
              </p>
            </div>
          </div>
        ) : collections.length === 0 ? (
          <div className="w-full py-24 flex justify-center items-center px-4">
            <div className="border border-[#AA7C11]/20 bg-[#11100D] p-8 max-w-md text-center rounded-[2px]">
              <p className="font-light text-sm tracking-wide">
                No active collections found in our showroom repository.
              </p>
            </div>
          </div>
        ) : (
          collections.map((collection, index) => {
            const isImageLeft = index % 2 === 0;

            return (
              <section 
                key={collection._id} 
                className="w-full py-16 md:py-24 border-b border-[#D4AF37]/5 last:border-0 px-4 sm:px-6 lg:px-8"
              >
                <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  
                  {/* Image Grid Box Block */}
                  <div className={`w-full lg:col-span-7 ${isImageLeft ? "lg:order-1" : "lg:order-2"}`}>
                    <div className="group relative w-full h-[320px] sm:h-[420px] md:h-[460px] bg-[#11100D] border border-[#AA7C11]/20 hover:border-[#D4AF37] transition-colors duration-700 rounded-[2px] overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.6)] cursor-pointer">
                      
                      <Image
                        src={collection.image}
                        alt={collection.title}
                        fill
                        sizes="(max-w-1024px) 100vw, 60vw"
                        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                        priority={index < 2}
                      />
                      
                      {/* Shadow Layer Cover Overlay */}
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-700" />
                      
                      {/* Inner Accent Box Border Details */}
                      <div className="absolute top-3 left-3 w-2 h-2 border-t border-l border-[#D4AF37]/20 group-hover:border-[#D4AF37]/50 transition-colors duration-500" />
                      <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/50 transition-colors duration-500" />
                      <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-[#D4AF37]/20 group-hover:border-[#D4AF37]/50 transition-colors duration-500" />
                      <div className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/50 transition-colors duration-500" />
                    </div>
                  </div>

                  {/* Content Details Block */}
                  <div className={`w-full lg:col-span-5 flex flex-col items-start text-left ${isImageLeft ? "lg:order-2" : "lg:order-1"}`}>
                    
                    {/* Category Accent Indicator */}
                    <span className="text-[10px] tracking-[0.25em] text-[#A69076] uppercase font-medium mb-2 block">
                      Exclusive Showcase
                    </span>

                    {/* Title */}
                    <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#C4B5A3] font-light tracking-wide mb-5 uppercase select-none">
                      {collection.title}
                    </h2>

                    {/* Tiny Section Line Divider */}
                    <div className="w-12 h-[1px] bg-[#D4AF37]/40 mb-6" />

                    {/* Short Description */}
                    <p className="text-sm sm:text-base text-[#C4B5A3] font-light leading-relaxed tracking-wide mb-8 text-balance">
                      {collection.description}
                    </p>

                    {/* Dynamic Navigation matching routing constraints */}
                    <a
                      href={`/designs?collection=${collection.slug}`}
                      className="group/link inline-flex items-center gap-2 text-[#D4AF37] text-[11px] font-medium tracking-[0.2em] uppercase relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] group-hover/link:after:w-full after:transition-all after:duration-500 ease-out"
                    >
                      Explore Designs <span className="text-sm font-sans select-none leading-none transition-transform duration-300 group-hover/link:translate-x-1">&rarr;</span>
                    </a>

                  </div>
                </div>
              </section>
            );
          })
        )}
      </main>

      {/* Shared Footer Component */}
      <Footer />

    </div>
  );
}