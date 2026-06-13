'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { apiGet } from '@/lib/api';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface Design {
  _id: string;
  name: string;
  slug: string;
  description: string;
  images: string[];
  weight: number;
  purity: string;
  featured: boolean;
  active: boolean;
  collectionId: {
    _id: string;
    title: string;
    slug: string;
  };
}

interface DesignResponse {
  success: boolean;
  data: Design;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function DesignDetailsPage({ params }: PageProps) {
  const router = useRouter();
  const { slug } = use(params);

  const [design, setDesign] = useState<Design | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const fetchDesignDetails = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await apiGet<DesignResponse>(`/designs/${slug}`);
      if (response && response.success && response.data) {
        if (!response.data.active) {
          setError('This masterpiece is currently not visible in our public vault.');
          return;
        }
        setDesign(response.data);
        if (response.data.images && response.data.images.length > 0) {
          setSelectedImage(response.data.images[0]);
          setCurrentImageIndex(0);
        }
      } else {
        setError('Masterpiece details could not be loaded.');
      }
    } catch {
      setError('A connection exception occurred while searching the design vault.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (slug) {
      fetchDesignDetails();
    }
  }, [slug]);

  const handleSelectThumbnail = (url: string, index: number) => {
    setSelectedImage(url);
    setCurrentImageIndex(index);
  };

  const handlePrevImage = () => {
    if (!design || !design.images.length) return;
    const newIndex = (currentImageIndex - 1 + design.images.length) % design.images.length;
    setCurrentImageIndex(newIndex);
    setSelectedImage(design.images[newIndex]);
  };

  const handleNextImage = () => {
    if (!design || !design.images.length) return;
    const newIndex = (currentImageIndex + 1) % design.images.length;
    setCurrentImageIndex(newIndex);
    setSelectedImage(design.images[newIndex]);
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#0B0A08] space-y-4">
        <div className="w-12 h-12 border-2 border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full animate-spin" />
        <p className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.3em] animate-pulse">
          Unveiling Masterpiece...
        </p>
      </div>
    );
  }

  if (error || !design) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#0B0A08] px-4 font-serif">
        <div className="w-full max-w-md bg-[#11100D] border border-stone-900 p-8 md:p-10 rounded-sm text-center shadow-2xl">
          <h2 className="text-[#D4AF37] text-xs uppercase tracking-[0.2em] font-sans mb-3">
            Vault Curation Error
          </h2>
          <p className="text-stone-400 text-sm leading-relaxed mb-6">
            {error || 'The requested item data is unreadable or missing.'}
          </p>
          <button
            onClick={() => router.push('/designs')}
            className="w-full bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0A08] font-sans text-xs uppercase tracking-widest py-3.5 transition-all duration-300 rounded-sm cursor-pointer"
          >
            Return to Gallery
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0A08] font-serif text-stone-100 select-none relative overflow-hidden flex flex-col justify-between">
      {/* Brand Luxury Ambient Background Radial Glow Accents */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#D4AF37] opacity-[0.015] blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#D4AF37] opacity-[0.01] blur-[120px] pointer-events-none rounded-full" />

      <div>
        <Navbar />

        {/* Luxury Hero Header Section with Premium Gold Gradient text treatment */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 text-center border-b border-[#D4AF37]/10 relative z-10">
          <p className="text-[10px] tracking-[0.4em] text-[#D4AF37] font-sans uppercase mb-3 animate-fade-in">
            SRI LAKHAN SHOWROOM
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-wide text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#C4B5A3] mb-5 uppercase select-none">
            DESIGN SHOWCASE
          </h1>
          
          {/* Tiny Luxury Section Line Divider matching design reference */}
          <div className="w-12 h-[1px] bg-[#D4AF37]/40 mx-auto mb-6" />
          
          <p className="text-[#C4B5A3] text-sm md:text-base max-w-2xl mx-auto font-light tracking-wide leading-relaxed font-sans text-balance">
            Explore the craftsmanship and heritage behind every masterpiece.
          </p>
        </div>

        {/* Design Detail Content Panel matching width and padding conventions */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-12 pb-24">
          
          {/* Navigation Breadcrumb Line */}
          <div className="mb-10 font-sans text-xs uppercase tracking-widest text-stone-500 flex items-center gap-2">
            <span className="hover:text-[#D4AF37] cursor-pointer transition-colors duration-200" onClick={() => router.push('/')}>Home</span>
            <span>•</span>
            <span className="hover:text-[#D4AF37] cursor-pointer transition-colors duration-200" onClick={() => router.push('/designs')}>Designs</span>
            <span>•</span>
            <span className="text-stone-400 truncate max-w-[200px]">{design.name}</span>
          </div>

          {/* Master Details Responsive Grid Structure */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
            
            {/* Left Column: Visual Presentation Media Suite */}
            <div className="grid grid-cols-1 lg:col-span-7 space-y-6">
              
              {/* Main Interactive Showcase Viewer */}
              <div className="w-full aspect-square bg-[#11100D] border border-stone-900 rounded-sm overflow-hidden relative shadow-2xl flex items-center justify-center group">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedImage || '/placeholder.jpg'}
                  alt={design.name}
                  className="w-full h-full object-cover transition-all duration-300"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%230b0a08"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="10" fill="%232c2a24">LPJ Vault</text></svg>';
                  }}
                />

                {/* Prev / Next Directional Controls Layer Overlay */}
                {design.images && design.images.length > 1 && (
                  <>
                    <button
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B0A08]/60 backdrop-blur-sm border border-stone-800/80 text-stone-300 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 flex items-center justify-center transition-all duration-300 cursor-pointer shadow-md opacity-0 group-hover:opacity-100"
                      aria-label="Previous image piece"
                    >
                      <span className="text-sm font-sans">←</span>
                    </button>
                    <button
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0B0A08]/60 backdrop-blur-sm border border-stone-800/80 text-stone-300 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 flex items-center justify-center transition-all duration-300 cursor-pointer shadow-md opacity-0 group-hover:opacity-100"
                      aria-label="Next image piece"
                    >
                      <span className="text-sm font-sans">→</span>
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Navigation Strip */}
              {design.images && design.images.length > 1 && (
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                  {design.images.map((url, index) => {
                    const isCurrent = currentImageIndex === index;
                    return (
                      <button
                        key={index}
                        onClick={() => handleSelectThumbnail(url, index)}
                        className={`
                          aspect-square bg-[#11100D] border rounded-sm overflow-hidden p-0.5 transition-all duration-300 shadow-md cursor-pointer
                          ${isCurrent ? 'border-[#D4AF37] scale-95 shadow-inner' : 'border-stone-900 hover:border-stone-700'}
                        `}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={url}
                          alt={`${design.name} portfolio frame element ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Column: Details Panel */}
            <div className="grid grid-cols-1 lg:col-span-5 space-y-8">
              <div className="space-y-4">
                {/* Collection Context Badge Row */}
                {design.collectionId?.title && (
                  <div>
                    <span className="inline-block text-[9px] uppercase font-sans tracking-[0.25em] font-semibold bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 px-3 py-1 rounded-sm shadow-sm">
                      {design.collectionId.title}
                    </span>
                  </div>
                )}

                {/* Title Identity Header */}
                <h1 className="text-3xl md:text-4xl font-normal tracking-wide text-stone-100 leading-tight uppercase">
                  {design.name}
                </h1>
                
                <div className="w-16 h-[1px] bg-[#D4AF37]/40 mt-2" />
              </div>

              {/* Material Technical Parameters Segment Layout */}
              <div className="bg-[#11100D] border border-stone-900 rounded-sm p-6 shadow-xl grid grid-cols-2 gap-4 divide-x divide-stone-900 font-sans">
                
                {/* Purity Specification Meta Column */}
                <div className="flex flex-col space-y-1">
                  <span className="text-[10px] text-stone-600 uppercase tracking-widest font-medium">
                    Material Purity
                  </span>
                  <span className="text-base font-serif text-stone-200 tracking-wide">
                    {design.purity || 'Unspecified Fine Alloy'}
                  </span>
                </div>

                {/* Weight Structural Mass Column */}
                <div className="flex flex-col space-y-1 pl-6">
                  <span className="text-[10px] text-stone-600 uppercase tracking-widest font-medium">
                    Net Mass Weight
                  </span>
                  <span className="text-base font-serif text-stone-200 tracking-wide">
                    {design.weight ? `${design.weight} grams` : 'Bespoke Weight Matrix'}
                  </span>
                </div>

              </div>

              {/* Descriptive Editorial Context */}
              <div className="space-y-3">
                <h3 className="text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                  Artisanal Description
                </h3>
                <p className="text-stone-400 text-sm md:text-base leading-relaxed tracking-wide font-sans whitespace-pre-wrap">
                  {design.description?.trim() || "Handcrafted jewellery masterpiece from Sri Lakhan."}
                </p>
              </div>

              {/* Inquiry Dispatch Hub Actions Area */}
              <div className="pt-6 border-t border-stone-900/60 space-y-4">
                <button
                  onClick={() => router.push('/contact')}
                  className="w-full bg-[#D4AF37] text-[#0B0A08] hover:bg-transparent border border-[#D4AF37] hover:text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] font-semibold py-4 transition-all duration-300 rounded-sm cursor-pointer shadow-lg hover:shadow-2xl text-center"
                >
                  Inquire About This Design
                </button>
                
                <p className="text-center text-[10px] text-stone-600 tracking-widest font-sans uppercase">
                  • Safe Vault Logistics Available Across All Jurisdictions •
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}