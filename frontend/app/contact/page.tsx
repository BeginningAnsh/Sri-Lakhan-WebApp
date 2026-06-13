"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import { apiGet } from "@/lib/api";

interface AnnouncementDetails {
  _id: string;
  title: string;
}

interface AnnouncementsApiResponse {
  success: boolean;
  data: AnnouncementDetails[];
}


function ContactPageContent() {
  const searchParams = useSearchParams();
  const campaignId = searchParams.get("campaign");
  const [campaignTitle, setCampaignTitle] = useState<string>("");

  // Inside your component's useEffect logic block:
useEffect(() => {
  if (campaignId) {
    const fetchCampaignContext = async () => {
      try {
        // Cast response directly to prevent property evaluation failures
        const response = (await apiGet("/announcements")) as AnnouncementsApiResponse;
        if (response && response.success) {
          const found = response.data.find((item: AnnouncementDetails) => item._id === campaignId);
          if (found) {
            setCampaignTitle(found.title);
          }
        }
      } catch (err) {
        console.error("Error setting campaign parameters context", err);
      }
    };
    fetchCampaignContext();
  }
}, [campaignId]);
  return (
    <div className="w-full min-h-screen bg-[#0B0A08] text-[#C4B5A3] selection:bg-[#D4AF37] selection:text-black overflow-hidden">
      <Navbar />

      {/* ==================== HERO SECTION ==================== */}
      <header className="relative w-full h-[45vh] bg-[#0B0A08] flex items-center justify-center pt-20 border-b border-[#D4AF37]/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(212,175,55,0.06),transparent_60%)] pointer-events-none" />
        
        <div className="relative max-w-4xl mx-auto text-center px-4 z-10 flex flex-col items-center">
          <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#A69076] mb-3">
            Inquire & Connect
          </span>
          
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#AA7C11] tracking-[0.25em] font-extralight uppercase pl-[0.25em] mb-4">
            CONTACT US
          </h1>

          <div className="flex items-center justify-center gap-3 opacity-60 mb-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37] bg-[#0B0A08]" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>

          <p className="text-sm text-[#C4B5A3] font-light tracking-wide max-w-xl mx-auto leading-relaxed">
            We would be delighted to assist you.
          </p>

          {/* Luxury Promotional Tracker Campaign Box */}
          {campaignTitle && (
            <div className="mt-6 border border-[#D4AF37]/20 bg-[#11100D] px-4 py-2 rounded-[2px] animate-fade-in">
              <p className="text-[10px] tracking-[0.15em] uppercase text-[#A69076] font-light">
                Interested Campaign: <span className="text-[#D4AF37] font-normal">{campaignTitle}</span>
              </p>
            </div>
          )}
        </div>
      </header>

      {/* Dynamic Main Contact Component Injector */}
      <main className="w-full">
        <ContactSection />
      </main>

      {/* ==================== CONCLUDING SECTION ==================== */}
      <section className="relative w-full py-24 px-4 text-center border-t border-[#D4AF37]/5 bg-[#0D0C0A]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05),transparent_60%)] pointer-events-none" />
        
        <div className="relative max-w-2xl mx-auto z-10 flex flex-col items-center">
          <div className="w-12 h-[1px] bg-[#D4AF37]/20 mb-6" />
          <h2 className="font-serif text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#AA7C11] tracking-[0.15em] font-light uppercase mb-4">
            Visit Our Showroom
          </h2>
          <p className="text-sm text-[#C4B5A3] font-light tracking-wide mb-2">
            Jamshedpur, Jharkhand
          </p>
          <p className="text-[10px] sm:text-xs tracking-[0.2em] text-[#A69076] uppercase font-light">
            Serving generations since 1985
          </p>
          <div className="w-12 h-[1px] bg-[#D4AF37]/20 mt-6" />
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={
      <div className="w-full min-h-screen bg-[#0B0A08] flex items-center justify-center font-serif text-[#D4AF37] tracking-widest text-sm">
        LOADING SRI LAKHAN CONNECT...
      </div>
    }>
      <ContactPageContent />
    </Suspense>
  );
}