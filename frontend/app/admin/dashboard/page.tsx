'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiGet, apiPut } from '@/lib/api';

interface DashboardStats {
  collections: number;
  designs: number;
  gallery: number;
  announcements: number;
  inquiries: number;
  newInquiries: number;
}

interface Inquiry {
  _id: string;
  name: string;
  phone: string;
  message: string;
  status?: 'new' | 'contacted';
  createdAt: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  
  // Dashboard V2 Dynamic States
  const [stats, setStats] = useState<DashboardStats>({
    collections: 0, 
    designs: 0, 
    gallery: 0, 
    announcements: 0, 
    inquiries: 0, 
    newInquiries: 0
  });
  const [recentInquiries, setRecentInquiries] = useState<Inquiry[]>([]);
  const [statsLoading, setStatsLoading] = useState<boolean>(true);
  
  // Modal View System State Mirroring Inquiry Management Phase
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [statusUpdatingId, setStatusUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/admin/login');
    } else {
      setAuthorized(true);
    }
  }, [router]);

  // Fetch Stats and Recent Customer Queries once authorized with active headers
  useEffect(() => {
    if (!authorized) return;

    const fetchDashboardV2Data = async () => {
      try {
        setStatsLoading(true);
        
        // Extract token to authorize the request on the private admin backend
        const token = localStorage.getItem('token');
        const headers = {
          Authorization: token ? `Bearer ${token}` : ''
        };

        // FIXED: Using single '/api' prefix which perfectly maps to your Express backend mounts
        const [statsRes, inquiriesRes] = await Promise.all([
          apiGet<any>('/dashboard/stats', { headers }),
          apiGet<any>('/inquiries', { headers })
        ]);

        // Defensive Extraction for statsRes
        if (statsRes) {
          if (statsRes.success && statsRes.data) {
            setStats(statsRes.data);
          } else if (statsRes.collections !== undefined) {
            setStats(statsRes);
          }
        }

        // Defensive Extraction for inquiriesRes
        if (inquiriesRes) {
          const rawList = inquiriesRes.data || (Array.isArray(inquiriesRes) ? inquiriesRes : null);
          if (Array.isArray(rawList)) {
            setRecentInquiries(rawList.slice(0, 5));
          }
        }
      } catch (err) {
        console.error("Authorization or network fetch failure in dashboard pipeline:", err);
      } finally {
        setStatsLoading(false);
      }
    };

    fetchDashboardV2Data();
  }, [authorized]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/admin/login');
  };

  const handleMarkContactedInline = async (id: string) => {
    try {
      setStatusUpdatingId(id);
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: token ? `Bearer ${token}` : '' }
      };

      const response = await apiPut(`/inquiries/${id}/status`, { status: 'contacted' }, config) as any;
      if (response && (response.success || response.data)) {
        setRecentInquiries((prev) =>
          prev.map((item) => (item._id === id ? { ...item, status: 'contacted' as const } : item))
        );
        setStats(prev => ({
          ...prev,
          newInquiries: Math.max(0, prev.newInquiries - 1)
        }));
        if (selectedInquiry && selectedInquiry._id === id) {
          setSelectedInquiry(prev => prev ? { ...prev, status: 'contacted' as const } : null);
        }
      }
    } catch (err) {
      console.error("Status modification system error:", err);
    } finally {
      setStatusUpdatingId(null);
    }
  };

  const openDetailsModal = (inquiry: Inquiry) => {
    setSelectedInquiry({
      ...inquiry,
      status: inquiry.status || 'new'
    });
    setIsModalOpen(true);
  };

  if (!authorized) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#0B0A08]">
        <p className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] animate-pulse">
          Verifying Credentials...
        </p>
      </div>
    );
  }

  const managementModules = [
    { title: 'Rates', description: "Manage today's live gold and silver rates", path: '/admin/rates' },
    { title: 'Collections', description: 'Curate high-end showroom collections', path: '/admin/collections' },
    { title: 'Designs', description: 'Update latest jewellery store items', path: '/admin/designs' },
    { title: 'Gallery', description: 'Organize fine craftsmanship imagery', path: '/admin/gallery' },
    { title: 'Announcements', description: 'Publish seasonal offers and updates', path: '/admin/announcements' },
    { title: 'Inquiries', description: 'Review bespoke customer requests', path: '/admin/inquiries' },
  ];

  const quickActions = [
    { label: 'Create Collection', target: '/admin/collections/create' },
    { label: 'Create Design', target: '/admin/designs/create' },
    { label: 'Create Announcement', target: '/admin/announcements/create' },
    { label: 'Upload Gallery', target: '/admin/gallery' },
  ];

  return (
    <div className="min-h-screen w-full bg-[#0B0A08] px-6 py-12 md:px-12 lg:px-24 font-serif text-stone-100 relative">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#D4AF37] opacity-[0.02] blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#D4AF37] opacity-[0.01] blur-[120px] pointer-events-none rounded-full" />

      {/* Header Panel */}
      <header className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center border-b border-[#D4AF37]/20 pb-8 mb-8 gap-6 relative z-10">
        <div>
          <p className="text-xs tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-1">
            Sri Lakhan Showroom
          </p>
          <h1 className="text-3xl font-normal tracking-wide text-stone-100">
            Admin Dashboard
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="bg-transparent border border-stone-700 hover:border-[#D4AF37] text-stone-400 hover:text-[#D4AF37] font-sans text-xs uppercase tracking-widest px-6 py-3 transition-all duration-300 rounded-sm cursor-pointer"
        >
          Logout
        </button>
      </header>

      {/* Quick Actions Shortcuts */}
      <div className="max-w-7xl mx-auto mb-10 relative z-10">
        <div className="bg-[#11100D] border border-[#D4AF37]/10 p-4 rounded-sm flex flex-wrap items-center gap-3 sm:gap-6">
          <span className="font-sans text-[10px] tracking-widest text-[#A69076] uppercase font-semibold">Quick Shortcuts:</span>
          <div className="flex flex-wrap gap-2.5">
            {quickActions.map((action) => (
              <button
                key={action.label}
                onClick={() => router.push(action.target)}
                className="bg-[#0B0A08] border border-stone-800 hover:border-[#D4AF37] text-stone-300 hover:text-[#D4AF37] font-sans text-[11px] uppercase tracking-wider px-3.5 py-1.5 transition-all duration-300 rounded-sm cursor-pointer"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live KPI Tally Strip */}
      <div className="max-w-7xl mx-auto mb-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10 font-sans">
        {[
          { label: 'Collections', count: stats.collections, highlight: false },
          { label: 'Designs', count: stats.designs, highlight: false },
          { label: 'Gallery', count: stats.gallery, highlight: false },
          { label: 'Campaigns', count: stats.announcements, highlight: false },
          { label: 'Inquiries', count: stats.inquiries, highlight: false },
          { label: 'New Leads', count: stats.newInquiries, highlight: stats.newInquiries > 0 },
        ].map((kpi, idx) => (
          <div 
            key={idx} 
            className={`p-4 rounded-sm border transition-all duration-300 bg-[#11100D] ${
              kpi.highlight ? 'border-[#D4AF37]/40 shadow-[0_0_15px_rgba(212,175,55,0.05)]' : 'border-stone-900'
            }`}
          >
            <span className="block text-[10px] uppercase tracking-widest text-stone-500 font-medium mb-1">{kpi.label}</span>
            <span className={`text-2xl font-mono font-medium ${
              statsLoading ? 'animate-pulse text-stone-600' : kpi.highlight ? 'text-[#D4AF37]' : 'text-stone-200'
            }`}>
              {statsLoading ? '—' : kpi.count}
            </span>
          </div>
        ))}
      </div>

      {/* Module Navigation Grid */}
      <main className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {managementModules.map((module) => (
            <div
              key={module.path}
              onClick={() => router.push(module.path)}
              className="group bg-[#11100D] border border-[#D4AF37]/10 p-8 rounded-sm shadow-xl cursor-pointer hover:border-[#D4AF37]/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-normal tracking-wide text-stone-200 group-hover:text-[#D4AF37] transition-colors duration-300">
                    {module.title}
                  </h2>
                  <span className="w-1.5 h-1.5 bg-[#D4AF37]/40 rounded-full group-hover:bg-[#D4AF37] transition-colors duration-300 mt-2" />
                </div>
                <p className="text-sm text-stone-500 font-sans tracking-wide leading-relaxed">
                  {module.description}
                </p>
              </div>
              
              <div className="mt-8 pt-4 border-t border-stone-900/40 flex items-center justify-between text-xs uppercase tracking-widest font-sans text-[#D4AF37]/60 group-hover:text-[#D4AF37] transition-colors duration-300">
                <span>Manage Module</span>
                <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Recent Activity Section */}
      <div className="max-w-7xl mx-auto mt-12 relative z-10">
        <div className="border-b border-[#D4AF37]/10 pb-4 mb-6">
          <span className="text-[10px] tracking-[0.25em] text-[#D4AF37] font-sans uppercase block mb-0.5">Real-time Activity</span>
          <h2 className="text-xl font-normal text-stone-100 tracking-wide">Recent Showroom Inquiries</h2>
        </div>

        {recentInquiries.length === 0 ? (
          <div className="bg-[#11100D] border border-[#D4AF37]/10 rounded-sm p-8 text-center text-xs font-sans tracking-wide text-stone-500">
            {statsLoading ? 'Loading latest customer requests...' : 'No customer interaction logs captured over current monitoring matrices.'}
          </div>
        ) : (
          <div className="bg-[#11100D] border border-[#D4AF37]/10 rounded-sm overflow-hidden shadow-xl">
            <div className="hidden md:block">
              <table className="w-full text-left border-collapse font-sans text-xs">
                <thead>
                  <tr className="border-b border-stone-900 bg-[#0B0A08]/50 uppercase tracking-widest text-[#D4AF37]/90 text-[10px] h-11">
                    <th className="px-6 font-semibold">Status</th>
                    <th className="px-6 font-semibold">Customer Name</th>
                    <th className="px-6 font-semibold">Contact Phone</th>
                    <th className="px-6 font-semibold">Date Registered</th>
                    <th className="px-6 font-semibold text-right w-36">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-900/40 text-stone-300">
                  {recentInquiries.map((inquiry) => {
                    const isNew = (inquiry.status || 'new') === 'new';
                    return (
                      <tr key={inquiry._id} className="hover:bg-[#0B0A08]/20 transition-all h-14">
                        <td className="px-6">
                          {isNew ? (
                            <span className="inline-block text-[8px] font-bold tracking-widest uppercase border border-[#D4AF37] text-[#D4AF37] px-2 py-0.5 rounded-[1px] bg-transparent animate-pulse">New</span>
                          ) : (
                            <span className="inline-block text-[8px] font-medium tracking-widest uppercase border border-emerald-800/40 text-emerald-400 px-2 py-0.5 rounded-[1px] bg-emerald-950/20">Contacted</span>
                          )}
                        </td>
                        <td className="px-6 font-serif text-sm tracking-wide text-stone-100">{inquiry.name}</td>
                        <td className="px-6 font-mono text-stone-400">{inquiry.phone}</td>
                        <td className="px-6 text-stone-500">{new Date(inquiry.createdAt).toLocaleDateString()}</td>
                        <td className="px-6 text-right">
                          <div className="flex items-center justify-end gap-3 font-semibold tracking-widest uppercase">
                            <button onClick={() => openDetailsModal(inquiry)} className="text-[#D4AF37] hover:text-white transition-colors cursor-pointer">View</button>
                            {isNew && (
                              <button 
                                disabled={statusUpdatingId === inquiry._id}
                                onClick={() => handleMarkContactedInline(inquiry._id)} 
                                className="text-emerald-400 hover:text-white transition-colors cursor-pointer disabled:opacity-30"
                              >
                                Done
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="md:hidden divide-y divide-stone-900/60">
              {recentInquiries.map((inquiry) => {
                const isNew = (inquiry.status || 'new') === 'new';
                return (
                  <div key={inquiry._id} className="p-4 flex flex-col gap-3 font-sans text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-serif text-sm text-stone-200 font-medium">{inquiry.name}</span>
                      {isNew ? (
                        <span className="text-[8px] border border-[#D4AF37] text-[#D4AF37] px-1.5 py-0.5 rounded-[1px]">New</span>
                      ) : (
                        <span className="text-[8px] border border-emerald-800/40 text-emerald-400 px-1.5 py-0.5 rounded-[1px]">Contacted</span>
                      )}
                    </div>
                    <div className="flex justify-between text-stone-500 font-mono text-[11px]">
                      <span>{inquiry.phone}</span>
                      <span>{new Date(inquiry.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-end gap-4 pt-1 border-t border-stone-900/30 text-[10px] tracking-wider uppercase font-semibold">
                      <button onClick={() => openDetailsModal(inquiry)} className="text-[#D4AF37]">View Details</button>
                      {isNew && (
                        <button 
                          disabled={statusUpdatingId === inquiry._id}
                          onClick={() => handleMarkContactedInline(inquiry._id)} 
                          className="text-emerald-400 disabled:opacity-30"
                        >
                          Mark Contacted
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <footer className="max-w-7xl mx-auto text-center text-[10px] text-stone-600 tracking-widest font-sans mt-20 relative z-10">
        Administrative Control Console • Protected Environment
      </footer>

      {/* Inquiry Detail Inspection Modal */}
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
                  onClick={() => handleMarkContactedInline(selectedInquiry._id)}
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