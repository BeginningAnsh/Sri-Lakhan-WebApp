'use client';

import { useEffect, useState } from 'react';
import { apiGet, apiDelete } from '@/lib/api';
import { useRouter } from 'next/navigation';

interface Announcement {
  _id: string;
  title: string;
  description: string;
  active: boolean;
}

interface ApiResponse {
  success: boolean;
  data: Announcement[];
}

export default function AdminAnnouncementsPage() {
  const router = useRouter();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await apiGet<ApiResponse>('/announcements');
      if (response && response.success && Array.isArray(response.data)) {
        setAnnouncements(response.data);
      } else {
        setError('Failed to load announcements');
      }
    } catch {
      setError('Failed to load announcements');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm('Are you sure you want to delete this announcement?');
    if (!confirmed) return;

    try {
      setLoading(true);
      setError('');
      await apiDelete(`/announcements/${id}`);
      await fetchAnnouncements();
    } catch {
      setError('Failed to delete announcement');
      setLoading(false);
    }
  };

  if (loading && announcements.length === 0) {
    return (
      <div className="min-h-[60vh] w-full flex items-center justify-center bg-[#0B0A08]">
        <p className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] animate-pulse">
          Loading announcements...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto font-serif text-stone-100 relative">
      {/* Ambient Decorative Luxury Glow */}
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-[#D4AF37] opacity-[0.015] blur-[100px] pointer-events-none rounded-full" />

      {/* Header Panel Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-[#D4AF37]/10 pb-6 mb-8 gap-4">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-1">
            Showroom Campaign Manager
          </p>
          <h1 className="text-3xl font-normal tracking-wide text-stone-100">
            Manage Announcements
          </h1>
        </div>
        <button 
          onClick={() => router.push('/admin/announcements/create')}
          className="sm:self-end bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0A08] font-sans text-xs uppercase tracking-widest px-5 py-3 transition-all duration-300 rounded-sm cursor-pointer whitespace-nowrap"
        >
          Create Announcement
        </button>
      </div>

      {/* Error State or Operational Failure Overlay Banner */}
      {error && (
        <div className="max-w-7xl mx-auto mb-6 text-center font-sans">
          <p className="text-red-400 bg-red-950/20 border border-red-900/50 p-4 rounded-sm tracking-wide">
            {error}
          </p>
        </div>
      )}

      {/* Deleting active loader indicator marquee to prevent user race conditions */}
      {loading && announcements.length > 0 && (
        <div className="mb-6 p-4 bg-[#11100D] border border-[#D4AF37]/20 text-[#D4AF37] text-center font-sans text-xs uppercase tracking-widest animate-pulse rounded-sm">
          Processing campaign updates...
        </div>
      )}

      {/* Main Content Layout Card Stack */}
      {announcements.length === 0 ? (
        <div className="bg-[#11100D] border border-stone-900 rounded-sm p-16 text-center shadow-xl">
          <p className="text-stone-500 font-sans text-sm tracking-wide">
            No announcements found
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {announcements.map((item) => (
            <div
              key={item._id}
              className="group bg-[#11100D] border border-[#D4AF37]/10 p-6 md:p-8 rounded-sm shadow-xl flex flex-col justify-between transition-all duration-300 hover:border-[#D4AF37]/30"
            >
              <div className="space-y-4">
                {/* Header Row: Title & Luxury Status Badge */}
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl font-normal tracking-wide text-stone-100 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {item.title}
                  </h2>
                  
                  {/* Status Badges */}
                  {item.active ? (
                    <span className="flex-shrink-0 inline-block text-[9px] uppercase font-sans tracking-widest bg-emerald-950/40 text-emerald-400 border border-emerald-800/40 px-2.5 py-1 rounded-sm">
                      Active
                    </span>
                  ) : (
                    <span className="flex-shrink-0 inline-block text-[9px] uppercase font-sans tracking-widest bg-stone-900 text-stone-500 border border-stone-800 px-2.5 py-1 rounded-sm">
                      Inactive
                    </span>
                  )}
                </div>

                {/* Description Body */}
                <p className="text-sm text-stone-400 font-sans tracking-wide leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Operational Action Panel */}
              <div className="mt-8 pt-4 border-t border-stone-900/60 flex items-center justify-end space-x-4 font-sans text-xs">
                <button 
                  onClick={() => router.push(`/admin/announcements/edit/${item._id}`)}
                  className="uppercase tracking-widest text-[#D4AF37]/80 hover:text-[#D4AF37] hover:underline transition-all font-medium cursor-pointer"
                >
                  Edit
                </button>
                <span className="text-stone-800">|</span>
                <button 
                  disabled={loading}
                  onClick={() => handleDelete(item._id)}
                  className="uppercase tracking-widest text-stone-500 hover:text-red-400 hover:underline transition-all font-medium cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}