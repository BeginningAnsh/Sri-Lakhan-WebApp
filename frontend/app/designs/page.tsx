'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { apiGet } from '@/lib/api';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface CollectionItem {
  _id: string;
  title: string;
  slug: string;
  active: boolean;
}

interface CollectionsApiResponse {
  success: boolean;
  data: CollectionItem[];
}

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

interface DesignsResponse {
  success: boolean;
  data: Design[];
}

function DesignsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [designs, setDesigns] = useState<Design[]>([]);
  const [collections, setCollections] = useState<CollectionItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  
  // Selected filter state relies strictly on collection slugs now ('all' for reset)
  const [selectedSlug, setSelectedSlug] = useState<string>('all');

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Concurrently run API requests to populate filtering layout structures
      const [designsRes, collectionsRes] = await Promise.all([
        apiGet<DesignsResponse>('/designs'),
        apiGet<CollectionsApiResponse>('/collections')
      ]);

      if (collectionsRes && collectionsRes.success && Array.isArray(collectionsRes.data)) {
        // Enforce active validation layer filter criteria matching backend setup rules
        const activeCollections = collectionsRes.data.filter(c => c.active);
        setCollections(activeCollections);
      } else {
        setError('Unable to load master category definitions.');
        return;
      }

      if (designsRes && designsRes.success && Array.isArray(designsRes.data)) {
        const activeDesigns = designsRes.data.filter((item) => item.active);
        setDesigns(activeDesigns);
      } else {
        setError('Unable to load master curation database.');
      }
    } catch {
      setError('A connection exception occurred while reaching out to vault index.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Synchronize runtime client slug parameters securely with browser location contexts
  useEffect(() => {
    const urlCollectionSlug = searchParams.get('collection');
    if (urlCollectionSlug) {
      setSelectedSlug(urlCollectionSlug.toLowerCase().trim());
    } else {
      setSelectedSlug('all');
    }
  }, [searchParams]);

  // Handle setting filter slugs securely via routing parameter updates
  const handleFilterSelection = (slug: string) => {
    if (slug === 'all') {
      router.push('/designs');
    } else {
      router.push(`/designs?collection=${slug}`);
    }
  };

  // Safe structural validation filtering matching against verified collectionId sub-slug records
  const filteredDesigns = designs.filter((design) => {
    if (selectedSlug === 'all') return true;
    return design.collectionId?.slug?.toLowerCase() === selectedSlug;
  });

  if (loading) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#0B0A08] space-y-4">
        <div className="w-12 h-12 border-2 border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full animate-spin" />
        <p className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.3em] animate-pulse">
          Revealing Vault Masterpieces...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#0B0A08] px-4 font-serif">
        <div className="w-full max-w-md bg-[#11100D] border border-red-950/40 p-8 md:p-10 rounded-sm text-center shadow-2xl">
          <h2 className="text-[#D4AF37] text-xs uppercase tracking-[0.2em] font-sans mb-3">
            System Synchronization Failure
          </h2>
          <p className="text-stone-400 text-sm leading-relaxed mb-6">
            {error}
          </p>
          <button
            onClick={fetchData}
            className="w-full bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0A08] font-sans text-xs uppercase tracking-widest py-3.5 transition-all duration-300 rounded-sm cursor-pointer"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0A08] font-serif text-stone-100 select-none relative overflow-hidden flex flex-col justify-between">
      {/* Brand Luxury Ambient Background Radial Accents */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#D4AF37] opacity-[0.015] blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-[#D4AF37] opacity-[0.01] blur-[120px] pointer-events-none rounded-full" />

      <div>
        <Navbar />

        {/* Page Redesigned Luxury Hero Board - Visual Alignment with Collections Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 text-center border-b border-[#D4AF37]/10 relative z-10">
          <p className="text-[10px] tracking-[0.4em] text-[#D4AF37] font-sans uppercase mb-3">
            SRI LAKHAN SHOWROOM
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-wide text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#C4B5A3] mb-5 uppercase select-none">
            JEWELLERY DESIGNS
          </h1>
  
          {/* Luxury Section Line Divider Matching Collections Page Architecture */}
          <div className="w-12 h-[1px] bg-[#D4AF37]/40 mx-auto mb-6" />
  
          <p className="text-[#C4B5A3] text-sm md:text-base max-w-2xl mx-auto font-light tracking-wide leading-relaxed font-sans text-balance">
            Discover handcrafted masterpieces curated for every occasion.
          </p>
        </div>

        {/* Dynamic Filter Pills Row rendering from dynamic MongoDB records */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex justify-center overflow-x-auto relative z-10 scrollbar-none">
          <div className="flex space-x-2 md:space-x-3 whitespace-nowrap bg-[#11100D]/60 p-1.5 border border-stone-900 rounded-full shadow-inner">
            {/* Hardcoded 'All' master pillar block */}
            <button
              onClick={() => handleFilterSelection('all')}
              className={`
                px-5 py-2.5 rounded-full font-sans text-xs uppercase tracking-widest font-medium transition-all duration-300 cursor-pointer
                ${selectedSlug === 'all'
                  ? 'bg-[#D4AF37] text-[#0B0A08] shadow-md'
                  : 'text-stone-400 hover:text-[#D4AF37] bg-transparent'
                }
              `}
            >
              All
            </button>

            {/* Iterating out dynamic collection metadata pills */}
            {collections.map((collection) => {
              const currentSlug = collection.slug.toLowerCase().trim();
              const isSelected = selectedSlug === currentSlug;
              return (
                <button
                  key={collection._id}
                  onClick={() => handleFilterSelection(currentSlug)}
                  className={`
                    px-5 py-2.5 rounded-full font-sans text-xs uppercase tracking-widest font-medium transition-all duration-300 cursor-pointer
                    ${isSelected
                      ? 'bg-[#D4AF37] text-[#0B0A08] shadow-md'
                      : 'text-stone-400 hover:text-[#D4AF37] bg-transparent'
                    }
                  `}
                >
                  {collection.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Designs Render Layout Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-6 pb-24">
          {filteredDesigns.length === 0 ? (
            <div className="w-full text-center py-24 bg-[#11100D]/40 border border-stone-900/60 rounded-sm shadow-xl">
              <span className="inline-block w-8 h-8 rounded-full bg-stone-900 border border-stone-800 text-stone-600 mb-3 text-lg leading-7 select-none">
                †
              </span>
              <p className="text-stone-500 font-sans text-sm tracking-widest uppercase">
                No designs found
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {filteredDesigns.map((design) => (
                <div
                  key={design._id}
                  onClick={() => router.push(`/designs/${design.slug}`)}
                  className="group bg-[#11100D] border border-stone-900 rounded-sm overflow-hidden shadow-2xl flex flex-col justify-between cursor-pointer transition-all duration-300 hover:border-[#D4AF37]/50"
                >
                  {/* Image Display Frame */}
                  <div className="w-full aspect-square bg-stone-950 overflow-hidden relative border-b border-stone-900/60">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={design.images?.[0] || '/placeholder.jpg'}
                      alt={design.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%230b0a08"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="10" fill="%232c2a24">LPJ Vault</text></svg>';
                      }}
                    />
                    
                    {/* Luxury Collection Badge Overlay */}
                    {design.collectionId?.title && (
                      <div className="absolute top-4 left-4">
                        <span className="inline-block text-[9px] uppercase font-sans tracking-widest font-semibold bg-[#0B0A08]/80 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/30 px-2.5 py-1 rounded-sm shadow-md">
                          {design.collectionId.title}
                        </span>
                      </div>
                    )}
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>

                  {/* Info Text Representation Area */}
                  <div className="p-5 md:p-6 flex flex-col justify-between flex-1 space-y-4">
                    <div>
                      <h2 className="text-lg md:text-xl font-normal text-stone-200 group-hover:text-[#D4AF37] transition-colors duration-300 tracking-wide line-clamp-1">
                        {design.name}
                      </h2>
                    </div>

                    {/* Curation Specifications Row */}
                    <div className="pt-3 border-t border-stone-900/60 flex items-center justify-between font-sans text-xs text-stone-400">
                      <div className="flex flex-col space-y-0.5">
                        <span className="text-[10px] text-stone-600 uppercase tracking-widest font-medium">
                          Purity
                        </span>
                        <span className="text-stone-300 tracking-wide font-medium">
                          {design.purity || '—'}
                        </span>
                      </div>
                      
                      <div className="w-[1px] h-6 bg-stone-900" />

                      <div className="flex flex-col space-y-0.5 text-right">
                        <span className="text-[10px] text-stone-600 uppercase tracking-widest font-medium">
                          Net Mass
                        </span>
                        <span className="text-stone-300 tracking-wide font-medium">
                          {design.weight ? `${design.weight} g` : '—'}
                        </span>
                      </div>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function JewelleryDesignsPage() {
  return (
    <Suspense 
      fallback={
        <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#0B0A08] space-y-4">
          <div className="w-12 h-12 border-2 border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full animate-spin" />
          <p className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.3em] animate-pulse">
            Loading...
          </p>
        </div>
      }
    >
      <DesignsPageContent />
    </Suspense>
  );
}