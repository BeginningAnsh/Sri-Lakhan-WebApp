'use client';

import { useEffect, useState } from 'react';
import { apiGet, apiDelete, apiPut } from '@/lib/api';

interface Inquiry {
  _id: string;
  name: string;
  phone: string;
  message: string;
  status?: 'new' | 'contacted'; // Explicitly marked optional for legacy safety
  createdAt: string;
}

interface ApiResponse {
  success: boolean;
  data: Inquiry[];
  counts?: {
    total: number;
    new: number;
    contacted: number;
  };
}

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [counts, setCounts] = useState({ total: 0, new: 0, contacted: 0 });
  const [loading, setLoading] = useState<boolean>(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [statusUpdatingId, setStatusUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string>('');
  
  // View Details Modal State System
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const fetchInquiries = async () => {
    try {
      setError('');
      // Standardized uniformly to '/inquiries' route channel matching operational queries
      const response = await apiGet<ApiResponse>('/inquiries');
      if (response && response.success && Array.isArray(response.data)) {
        setInquiries(response.data);
        
        if (response.counts) {
          setCounts(response.counts);
        } else {
          // Robust component fallback validation computations
          const total = response.data.length;
          const newCount = response.data.filter(item => (item.status || 'new') === 'new').length;
          const contactedCount = response.data.filter(item => item.status === 'contacted').length;
          setCounts({ total, new: newCount, contacted: contactedCount });
        }
      } else {
        setError('Failed to load inquiries from system registry logs.');
      }
    } catch {
      setError('Failed to communicate with master inquiry endpoint.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleMarkContacted = async (id: string) => {
    try {
      setStatusUpdatingId(id);
      setError('');
      
      const response = await apiPut(`/inquiries/${id}/status`, { status: 'contacted' }) as any;
      
      if (response && response.success) {
        setInquiries((prev) =>
          prev.map((item) => (item._id === id ? { ...item, status: 'contacted' as const } : item))
        );
        setCounts((prev) => ({
          ...prev,
          new: Math.max(0, prev.new - 1),
          contacted: prev.contacted + 1
        }));
        
        if (selectedInquiry && selectedInquiry._id === id) {
          setSelectedInquiry(prev => prev ? { ...prev, status: 'contacted' as const } : null);
        }
      } else {
        setError('Failed to update status parameters context');
      }
    } catch {
      setError('Failed to update inquiry status flags');
    } finally {
      setStatusUpdatingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this inquiry? This action cannot be undone.'
    );
    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError('');
      await apiDelete(`/inquiries/${id}`);
      setInquiries((prev) => prev.filter((item) => item._id !== id));
      await fetchInquiries();
      
      if (selectedInquiry && selectedInquiry._id === id) {
        setIsModalOpen(false);
        setSelectedInquiry(null);
      }
    } catch {
      setError('Failed to delete inquiry');
    } finally {
      setDeletingId(null);
    }
  };

  const openDetailsModal = (inquiry: Inquiry) => {
    setSelectedInquiry({
      ...inquiry,
      status: inquiry.status || 'new' // Inline normalizer conversion logic injection
    });
    setIsModalOpen(true);
  };

  if (loading && inquiries.length === 0) {
    return (
      <div className="min-h-[60vh] w-full flex items-center justify-center bg-[#0B0A08]">
        <p className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] animate-pulse">
          Loading inquiries...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto font-serif text-stone-100 relative min-h-[70vh]">
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-[#D4AF37] opacity-[0.015] blur-[100px] pointer-events-none rounded-full" />

      {/* Section Header */}
      <div className="border-b border-[#D4AF37]/10 pb-6 mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-1">
            Bespoke Consultations
          </p>
          <h1 className="text-3xl font-normal tracking-wide text-stone-100">
            Customer Inquiries
          </h1>
        </div>

        {/* Aggregate Counters Status Bar */}
        <div className="flex gap-3 font-sans text-xs uppercase tracking-wider">
          <div className="bg-[#11100D] border border-stone-900 px-4 py-2 text-center rounded-[2px]">
            <span className="block text-[#A69076] text-[9px] mb-0.5">Total</span>
            <span className="text-stone-200 font-mono font-medium">{counts.total}</span>
          </div>
          <div className="bg-[#11100D] border border-[#D4AF37]/20 px-4 py-2 text-center rounded-[2px]">
            <span className="block text-[#D4AF37] text-[9px] mb-0.5">New</span>
            <span className="text-[#D4AF37] font-mono font-medium">{counts.new}</span>
          </div>
          <div className="bg-[#11100D] border border-stone-900 px-4 py-2 text-center rounded-[2px]">
            <span className="block text-emerald-500 text-[9px] mb-0.5">Contacted</span>
            <span className="text-emerald-400 font-mono font-medium">{counts.contacted}</span>
          </div>
        </div>
      </div>

      {error && (
        <div className="max-w-7xl mx-auto mb-6 text-center font-sans">
          <p className="text-red-400 bg-red-950/20 border border-red-900/50 p-4 rounded-sm tracking-wide">
            {error}
          </p>
        </div>
      )}

      {inquiries.length === 0 ? (
        <div className="bg-[#11100D] border border-stone-900 rounded-sm p-16 text-center shadow-xl">
          <p className="text-stone-500 font-sans text-sm tracking-wide">
            No inquiries found
          </p>
        </div>
      ) : (
        <>
          {/* Desktop Table Presentation */}
          <div className="hidden md:block bg-[#11100D] border border-[#D4AF37]/10 rounded-sm shadow-2xl overflow-hidden">
            <table className="w-full text-left border-collapse font-sans text-sm">
              <thead>
                <tr className="border-b border-[#D4AF37]/10 bg-[#0B0A08]/50 text-xs uppercase tracking-widest text-[#D4AF37]/90">
                  <th className="py-4 px-6 font-medium">Status</th>
                  <th className="py-4 px-6 font-medium">Name</th>
                  <th className="py-4 px-6 font-medium">Phone</th>
                  <th className="py-4 px-6 font-medium max-w-xs">Message</th>
                  <th className="py-4 px-6 font-medium">Date</th>
                  <th className="py-4 px-6 font-medium text-right w-64">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-900/60 text-stone-300">
                {inquiries.map((item) => {
                  const currentStatus = item.status || 'new'; // Strict runtime schema layout protection
                  return (
                    <tr key={item._id} className="hover:bg-[#0B0A08]/30 transition-colors duration-150 group">
                      <td className="py-4 px-6 whitespace-nowrap">
                        {currentStatus === 'contacted' ? (
                          <span className="inline-block text-[9px] font-medium tracking-widest uppercase bg-emerald-950/40 border border-emerald-800/40 text-emerald-400 px-2 py-0.5 rounded-[2px]">
                            Contacted
                          </span>
                        ) : (
                          <span className="inline-block text-[9px] font-medium tracking-widest uppercase bg-transparent border border-[#D4AF37] text-[#D4AF37] px-2 py-0.5 rounded-[2px] animate-pulse">
                            New
                          </span>
                        )}
                      </td>
                      <td className="py-4 px-6 font-serif text-stone-100 tracking-wide text-base">
                        {item.name}
                      </td>
                      <td className="py-4 px-6 font-mono text-xs text-stone-400">
                        {item.phone}
                      </td>
                      <td className="py-4 px-6 text-stone-400 font-normal leading-relaxed text-xs max-w-xs truncate">
                        {item.message}
                      </td>
                      <td className="py-4 px-6 text-stone-500 text-xs whitespace-nowrap">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-3.5">
                          <button 
                            onClick={() => openDetailsModal(item)}
                            className="text-xs uppercase tracking-widest text-[#D4AF37] hover:text-white font-medium transition-all cursor-pointer"
                          >
                            View
                          </button>
                          
                          {currentStatus === 'new' && (
                            <button 
                              disabled={statusUpdatingId === item._id}
                              onClick={() => handleMarkContacted(item._id)}
                              className="text-xs uppercase tracking-widest text-emerald-400 hover:text-white font-medium transition-all cursor-pointer disabled:opacity-40"
                            >
                              {statusUpdatingId === item._id ? 'Saving...' : 'Contacted'}
                            </button>
                          )}

                          <button 
                            disabled={deletingId !== null}
                            onClick={() => handleDelete(item._id)}
                            className="text-xs uppercase tracking-widest text-stone-500 hover:text-red-400 font-medium transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            {deletingId === item._id ? '...' : 'Delete'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Display Cards View */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {inquiries.map((item) => {
              const currentStatus = item.status || 'new'; // Strict runtime structural protective fallback layer
              return (
                <div key={item._id} className="bg-[#11100D] border border-[#D4AF37]/10 p-5 rounded-sm shadow-xl flex flex-col justify-between space-y-4">
                  <div className="flex justify-between items-start border-b border-stone-900 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-normal font-serif text-stone-100 tracking-wide">
                          {item.name}
                        </h2>
                        {currentStatus === 'contacted' ? (
                          <span className="text-[8px] tracking-wider uppercase bg-emerald-950/40 border border-emerald-800/40 text-emerald-400 px-1.5 py-0.5 rounded-[1px]">
                            Contacted
                          </span>
                        ) : (
                          <span className="text-[8px] tracking-wider uppercase bg-transparent border border-[#D4AF37] text-[#D4AF37] px-1.5 py-0.5 rounded-[1px]">
                            New
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-mono text-[#D4AF37]/70 pt-0.5">
                        {item.phone}
                      </p>
                    </div>
                    <span className="text-[10px] text-stone-500 font-sans tracking-wider">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div className="text-xs text-stone-400 font-sans leading-relaxed line-clamp-3">
                    {item.message}
                  </div>

                  <div className="pt-3 border-t border-stone-900/60 flex items-center justify-end gap-4 font-sans">
                    <button 
                      onClick={() => openDetailsModal(item)}
                      className="text-xs uppercase tracking-widest text-[#D4AF37] font-medium transition-colors cursor-pointer"
                    >
                      View
                    </button>

                    {currentStatus === 'new' && (
                      <button 
                        disabled={statusUpdatingId === item._id}
                        onClick={() => handleMarkContacted(item._id)}
                        className="text-xs uppercase tracking-widest text-emerald-400 font-medium transition-colors cursor-pointer disabled:opacity-40"
                      >
                        Contacted
                      </button>
                    )}

                    <button 
                      disabled={deletingId !== null}
                      onClick={() => handleDelete(item._id)}
                      className="text-xs uppercase tracking-widest text-stone-500 hover:text-red-400 font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* ==================== DETAILS INSPECTION MODAL ==================== */}
      {isModalOpen && selectedInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-xl bg-[#11100D] border border-[#D4AF37]/30 rounded-sm p-6 md:p-8 shadow-2xl relative space-y-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start border-b border-[#D4AF37]/10 pb-4">
              <div>
                <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-[#D4AF37]">Consultation Request</span>
                <h3 className="font-serif text-xl text-white tracking-wide mt-0.5">Inquiry Specifications</h3>
              </div>
              <button onClick={() => { setIsModalOpen(false); setSelectedInquiry(null); }} className="text-stone-500 hover:text-[#D4AF37] text-xl font-sans leading-none cursor-pointer p-1 transition-colors">
                &times;
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs border-b border-stone-900/60 pb-4">
              <div>
                <span className="block text-stone-600 uppercase tracking-widest font-medium mb-1">Customer Name</span>
                <span className="text-base font-serif font-medium text-stone-100">{selectedInquiry.name}</span>
              </div>
              <div>
                <span className="block text-stone-600 uppercase tracking-widest font-medium mb-1">Contact Phone</span>
                <span className="text-sm font-mono text-stone-300 tracking-wide">{selectedInquiry.phone}</span>
              </div>
              <div>
                <span className="block text-stone-600 uppercase tracking-widest font-medium mb-1">Submission Date</span>
                <span className="text-stone-300 font-medium">{new Date(selectedInquiry.createdAt).toLocaleString()}</span>
              </div>
              <div>
                <span className="block text-stone-600 uppercase tracking-widest font-medium mb-1">Operational Status</span>
                <div className="mt-0.5">
                  {(selectedInquiry.status || 'new') === 'contacted' ? (
                    <span className="text-[9px] uppercase tracking-wider bg-emerald-950/40 border border-emerald-800/40 text-emerald-400 px-2 py-0.5 rounded-[2px]">Contacted</span>
                  ) : (
                    <span className="text-[9px] uppercase tracking-wider bg-transparent border border-[#D4AF37] text-[#D4AF37] px-2 py-0.5 rounded-[2px]">New</span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <span className="block font-sans text-xs text-stone-600 uppercase tracking-widest font-medium">Customer Message Statement</span>
              <div className="bg-[#0B0A08] border border-stone-900 p-4 rounded-sm text-stone-300 text-sm leading-relaxed font-sans max-h-48 overflow-y-auto whitespace-pre-wrap">
                {selectedInquiry.message}
              </div>
            </div>

            <div className="pt-4 flex items-center justify-end gap-3 border-t border-stone-900/60">
              {(selectedInquiry.status || 'new') === 'new' && (
                <button
                  onClick={() => handleMarkContacted(selectedInquiry._id)}
                  disabled={statusUpdatingId !== null}
                  className="bg-[#D4AF37] text-[#0B0A08] hover:bg-transparent border border-[#D4AF37] hover:text-[#D4AF37] font-sans text-[10px] uppercase tracking-widest font-semibold px-4 py-2.5 transition-all duration-300 rounded-sm disabled:opacity-40"
                >
                  Mark as Contacted
                </button>
              )}
              <button onClick={() => { setIsModalOpen(false); setSelectedInquiry(null); }} className="bg-transparent border border-stone-800 text-stone-400 hover:text-stone-200 font-sans text-[10px] uppercase tracking-widest px-4 py-2.5 transition-all duration-300 rounded-sm">
                Close View
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}