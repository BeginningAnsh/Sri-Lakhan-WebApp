"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { apiGet } from "@/lib/api";

interface AnnouncementItem {
  _id: string;
  title: string;
  message: string;
  image: string;
  displayOrder: number;
  active: boolean;
}

interface ApiResponse {
  success: boolean;
  data: AnnouncementItem[];
}

export default function OffersAnnouncements() {
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const response: ApiResponse = await apiGet("/announcements");
        if (response && response.success) {
          setAnnouncements(response.data.slice(0, 3));
        } else {
          setError(true);
        }
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, []);

  if (loading) {
    return (
      <section className="w-full bg-[#0B0A08] py-16 flex items-center justify-center">
        <div className="text-center font-serif text-[#C4B5A3] tracking-widest text-sm animate-pulse">
          LOADING OFFERS...
        </div>
      </section>
    );
  }

  if (error || announcements.length === 0) {
    return null; // Gracefully hide section on error or empty collection layout
  }

  return (
    <section className="relative w-full bg-[#0B0A08] py-16 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/10 selection:bg-[#D4AF37] selection:text-black">
      {/* Premium Luxury Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,0.05),transparent_50%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto z-10 flex flex-col items-center">
        
        {/* Luxury Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-2">
            Offers & Announcements
          </h2>
          <div className="flex items-center justify-center gap-3 opacity-50">
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="w-1 h-1 rotate-45 bg-[#D4AF37]" />
            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </div>

        {/* Banners Container */}
        <div className="flex flex-col gap-6 w-full lg:gap-8">
          {announcements.map((item) => (
            <Link
              key={item._id}
              href={`/offers`}
              className="block"
            >
              <div
                className="group relative w-full h-[220px] md:h-[280px] bg-[#11100D] border border-[#AA7C11]/30 hover:border-[#D4AF37] hover:shadow-[0_0_25px_rgba(212,175,55,0.1)] transition-all duration-700 ease-out overflow-hidden rounded-[2px] cursor-pointer"
              >
                {/* Premium Background Image with Hover Zoom */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="100vw"
                  className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                />

                {/* Dynamic Luxury Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/90 md:from-black/80 md:via-black/50 md:to-transparent group-hover:from-black/70 group-hover:via-black/40 transition-colors duration-700 ease-out" />

                {/* Inner Luxury Corner Accents */}
                <div className="absolute top-3 left-3 w-2 h-2 border-t border-l border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
                <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
                <div className="absolute bottom-3 left-3 w-2 h-2 border-b border-l border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />
                <div className="absolute bottom-3 right-3 w-2 h-2 border-b border-r border-[#D4AF37]/20 group-hover:border-[#D4AF37]/60 transition-colors duration-500" />

                {/* Left-Aligned Banner Content Block */}
                <div className="absolute inset-0 flex flex-col justify-center items-start p-6 sm:p-10 md:p-12 max-w-2xl text-left z-10">
                  
                  {/* Title */}
                  <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#C4B5A3] font-light tracking-wide mb-2 select-none">
                    {item.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-[#C4B5A3] font-light leading-relaxed tracking-wide mb-5 max-w-lg opacity-90">
                    {item.message}
                  </p>

                  {/* Luxury Text Link Style Button */}
                  <div className="translate-y-1 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <span className="inline-flex items-center gap-2 text-[#D4AF37] text-[11px] font-medium tracking-[0.2em] uppercase relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] group-hover:after:w-full after:transition-all after:duration-500 ease-out">
                      Learn More <span className="text-sm font-sans select-none leading-none">&rarr;</span>
                    </span>
                  </div>

                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}