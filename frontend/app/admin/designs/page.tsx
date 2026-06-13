'use client';

import { useEffect, useState } from 'react';
import { apiGet, apiDelete } from '@/lib/api';
import { useRouter } from 'next/navigation';

interface Design {
  _id: string;
  name: string;
  slug: string;
  description: string;
  images: string[];
  featured: boolean;
  collectionId?: {
    title: string;
  };
}

interface ApiResponse {
  success: boolean;
  data: Design[];
}

export default function AdminDesignsPage() {
  const [designs, setDesigns] = useState<Design[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const router = useRouter();

  const fetchDesigns = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await apiGet<ApiResponse>('/designs');
      if (response && response.success && Array.isArray(response.data)) {
        setDesigns(response.data);
      } else {
        setError('Failed to load designs');
      }
    } catch {
      setError('Failed to load designs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDesigns();
  }, []);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm('Are you sure you want to delete this design?');
    if (!confirmed) return;

    try {
      setLoading(true);
      setError('');
      await apiDelete(`/designs/${id}`);
      await fetchDesigns();
    } catch {
      setError('Failed to delete design');
      setLoading(false);
    }
  };

  if (loading && designs.length === 0) {
    return (
      <div className="min-h-[60vh] w-full flex items-center justify-center bg-[#0B0A08]">
        <p className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] animate-pulse">
          Loading designs...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto font-serif text-stone-100 relative">
      {/* Ambient Luxury Accent Glow */}
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-[#D4AF37] opacity-[0.015] blur-[100px] pointer-events-none rounded-full" />

      {/* Heading Control Actions Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-[#D4AF37]/10 pb-6 mb-8 gap-4">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-1">
            Artisanal Masterpieces
          </p>
          <h1 className="text-3xl font-normal tracking-wide text-stone-100">
            Manage Designs
          </h1>
        </div>
        <button
          onClick={() => router.push('/admin/designs/create')}
          className="sm:self-end bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0A08] font-sans text-xs uppercase tracking-widest px-5 py-3 transition-all duration-300 rounded-sm cursor-pointer whitespace-nowrap"
        >
          Create Design
        </button>
      </div>

      {/* Error State Panel */}
      {error && (
        <div className="max-w-7xl mx-auto mb-6 text-center font-sans">
          <p className="text-red-400 bg-red-950/20 border border-red-900/50 p-4 rounded-sm tracking-wide">
            {error}
          </p>
        </div>
      )}

      {/* Operational Progress Status Ticker */}
      {loading && designs.length > 0 && (
        <div className="mb-6 p-4 bg-[#11100D] border border-[#D4AF37]/20 text-[#D4AF37] text-center font-sans text-xs uppercase tracking-widest animate-pulse rounded-sm">
          Processing vault update...
        </div>
      )}

      {/* Main Grid/Table Layout Container */}
      {designs.length === 0 ? (
        <div className="bg-[#11100D] border border-stone-900 rounded-sm p-16 text-center shadow-xl">
          <p className="text-stone-500 font-sans text-sm tracking-wide">
            No designs found
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table Presentation View */}
          <div className="hidden lg:block bg-[#11100D] border border-[#D4AF37]/10 rounded-sm shadow-2xl overflow-hidden">
            <table className="w-full text-left border-collapse font-sans text-sm">
              <thead>
                <tr className="border-b border-[#D4AF37]/10 bg-[#0B0A08]/50 text-xs uppercase tracking-widest text-[#D4AF37]/90">
                  <th className="py-4 px-6 font-medium w-24">Image</th>
                  <th className="py-4 px-6 font-medium">Name</th>
                  <th className="py-4 px-6 font-medium">Collection</th>
                  <th className="py-4 px-6 font-medium">Slug</th>
                  <th className="py-4 px-6 font-medium">Status</th>
                  <th className="py-4 px-6 font-medium text-right w-48">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-900/60 text-stone-300">
                {designs.map((item) => (
                  <tr 
                    key={item._id} 
                    className="hover:bg-[#0B0A08]/30 transition-colors duration-150 group"
                  >
                    <td className="py-4 px-6">
                      <div className="w-14 h-14 relative bg-stone-950 border border-stone-800 rounded-sm overflow-hidden flex items-center justify-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={item.images?.[0] || '/placeholder.jpg'} 
                          alt={item.name} 
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%230b0a08"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="10" fill="%232c2a24">LPJ</text></svg>';
                          }}
                        />
                      </div>
                    </td>
                    <td className="py-4 px-6 font-serif text-stone-100 tracking-wide text-base">
                      {item.name}
                    </td>
                    <td className="py-4 px-6 text-stone-400 font-sans text-xs">
                      {item.collectionId?.title || <span className="text-stone-600">Unassigned</span>}
                    </td>
                    <td className="py-4 px-6 text-stone-500 font-mono text-xs">
                      {item.slug}
                    </td>
                    <td className="py-4 px-6">
                      {item.featured ? (
                        <span className="inline-block text-[10px] uppercase font-sans tracking-widest bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 px-2 py-0.5 rounded-sm">
                          Featured
                        </span>
                      ) : (
                        <span className="inline-block text-[10px] uppercase font-sans tracking-widest text-stone-600 border border-stone-800 px-2 py-0.5 rounded-sm">
                          Standard
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-right space-x-3">
                      <button 
                        onClick={() => router.push(`/admin/designs/edit/${item._id}`)}
                        className="text-xs uppercase tracking-widest text-[#D4AF37]/80 hover:text-[#D4AF37] hover:underline transition-all font-medium cursor-pointer"
                      >
                        Edit
                      </button>
                      <span className="text-stone-800">|</span>
                      <button 
                        onClick={() => handleDelete(item._id)}
                        className="text-xs uppercase tracking-widest text-stone-500 hover:text-red-400 hover:underline transition-all font-medium cursor-pointer"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Layout Cards View */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-6">
            {designs.map((item) => (
              <div 
                key={item._id}
                className="bg-[#11100D] border border-[#D4AF37]/10 p-6 rounded-sm shadow-xl flex flex-col justify-between space-y-6"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-20 h-20 bg-stone-950 border border-stone-800 rounded-sm overflow-hidden flex-shrink-0 flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={item.images?.[0] || '/placeholder.jpg'} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><rect width="100" height="100" fill="%230b0a08"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="10" fill="%232c2a24">LPJ</text></svg>';
                      }}
                    />
                  </div>
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-lg font-normal font-serif text-stone-100 truncate tracking-wide">
                        {item.name}
                      </h2>
                      {item.featured && (
                        <span className="flex-shrink-0 w-1.5 h-1.5 bg-[#D4AF37] rounded-full" title="Featured Item" />
                      )}
                    </div>
                    <p className="text-xs text-[#D4AF37]/80 font-sans tracking-wide">
                      {item.collectionId?.title || 'Unassigned'}
                    </p>
                    <p className="text-[11px] text-stone-500 font-mono truncate pt-0.5">
                      /{item.slug}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-stone-900/60 font-sans">
                  <button 
                    onClick={() => router.push(`/admin/designs/edit/${item._id}`)}
                    className="w-full text-center py-2.5 text-xs uppercase tracking-widest text-[#D4AF37] border border-[#D4AF37]/20 hover:border-[#D4AF37] rounded-sm transition-colors cursor-pointer bg-[#0B0A08]/40"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(item._id)}
                    className="w-full text-center py-2.5 text-xs uppercase tracking-widest text-stone-500 border border-stone-900 hover:text-red-400 hover:border-red-950/40 rounded-sm transition-colors cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}