'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiGet, apiDelete } from '@/lib/api';

interface GalleryItem {
  _id: string;
  title: string;
  image: string;
}

interface ApiResponse {
  success: boolean;
  data: GalleryItem[];
}

export default function AdminGalleryPage() {
  const router = useRouter();
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const fetchGallery = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await apiGet<ApiResponse>('/gallery');
      if (response && response.success && Array.isArray(response.data)) {
        setGalleryItems(response.data);
      } else {
        setError('Failed to load gallery');
      }
    } catch {
      setError('Failed to load gallery');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm('Are you sure you want to delete this gallery item?');
    if (!confirmed) return;

    try {
      setLoading(true);
      setError('');
      await apiDelete(`/gallery/${id}`);
      await fetchGallery();
    } catch {
      setError('Failed to delete gallery item');
      setLoading(false);
    }
  };

  if (loading && galleryItems.length === 0) {
    return (
      <div className="min-h-[60vh] w-full flex items-center justify-center bg-[#0B0A08]">
        <p className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] animate-pulse">
          Loading gallery...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto font-serif text-stone-100 relative">
      {/* Subtle Background Glow */}
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-[#D4AF37] opacity-[0.015] blur-[100px] pointer-events-none rounded-full" />

      {/* Control Top Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-[#D4AF37]/10 pb-6 mb-8 gap-4">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-1">
            Visual Showroom Media
          </p>
          <h1 className="text-3xl font-normal tracking-wide text-stone-100">
            Manage Gallery
          </h1>
        </div>
        <button 
          onClick={() => router.push('/admin/gallery/create')}
          className="sm:self-end bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0A08] font-sans text-xs uppercase tracking-widest px-5 py-3 transition-all duration-300 rounded-sm cursor-pointer whitespace-nowrap"
        >
          Create Gallery Item
        </button>
      </div>

      {/* Error State or Delete Failure Alert */}
      {error && (
        <div className="max-w-7xl mx-auto mb-6 text-center font-sans">
          <p className="text-red-400 bg-red-950/20 border border-red-900/50 p-4 rounded-sm tracking-wide">
            {error}
          </p>
        </div>
      )}

      {/* Deleting state indicator while processing background network updates */}
      {loading && galleryItems.length > 0 && (
        <div className="mb-6 p-4 bg-[#11100D] border border-[#D4AF37]/20 text-[#D4AF37] text-center font-sans text-xs uppercase tracking-widest animate-pulse rounded-sm">
          Processing operational update...
        </div>
      )}

      {/* Media Grid Render Interface */}
      {galleryItems.length === 0 ? (
        <div className="bg-[#11100D] border border-stone-900 rounded-sm p-16 text-center shadow-xl">
          <p className="text-stone-500 font-sans text-sm tracking-wide">
            No gallery items found
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryItems.map((item) => (
            <div
              key={item._id}
              className="group bg-[#11100D] border border-[#D4AF37]/10 rounded-sm overflow-hidden shadow-xl flex flex-col justify-between hover:border-[#D4AF37]/30 transition-all duration-300"
            >
              {/* Image Frame Container */}
              <div className="w-full aspect-square bg-stone-950 border-b border-stone-900/60 relative overflow-hidden flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image || '/placeholder.jpg'}
                  alt={item.title || 'Gallery item'}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%230b0a08"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="10" fill="%232c2a24">LPJ Media</text></svg>';
                  }}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>

              {/* Title & Action Board Info */}
              <div className="p-5 flex flex-col justify-between flex-1 space-y-4">
                <h3 className="text-base font-normal tracking-wide text-stone-200 font-serif line-clamp-1 group-hover:text-[#D4AF37] transition-colors duration-300">
                  {item.title || 'Untitled Masterpiece'}
                </h3>
                
                <div className="pt-3 border-t border-stone-900/60 flex items-center justify-end space-x-3 font-sans text-xs">
                  <button 
                    onClick={() => router.push(`/admin/gallery/edit/${item._id}`)}
                    className="uppercase tracking-widest text-[#D4AF37]/80 hover:text-[#D4AF37] font-medium transition-colors cursor-pointer"
                  >
                    Edit
                  </button>
                  <span className="text-stone-800">|</span>
                  <button 
                    disabled={loading}
                    onClick={() => handleDelete(item._id)}
                    className="uppercase tracking-widest text-stone-500 hover:text-red-400 font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}