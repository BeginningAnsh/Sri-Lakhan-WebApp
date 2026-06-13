'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
  if (pathname === '/admin/login') {
    setAuthorized(true);
    return;
  }

  const token = localStorage.getItem('token');

  if (!token) {
    router.push('/admin/login');
  } else {
    setAuthorized(true);
  }
}, [router, pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/admin/login');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard' },
    { name: 'Rates', path: '/admin/rates' },
    { name: 'Collections', path: '/admin/collections' },
    { name: 'Designs', path: '/admin/designs' },
    { name: 'Gallery', path: '/admin/gallery' },
    { name: 'Announcements', path: '/admin/announcements' },
    { name: 'Inquiries', path: '/admin/inquiries' },
  ];

  if (!authorized && pathname !== '/admin/login') {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#0B0A08]">
        <p className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] animate-pulse">
          Authenticating Session...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0A08] text-stone-100 font-serif flex flex-col md:flex-row relative">
      
      {/* Mobile Header Bar */}
      <div className="md:hidden w-full bg-[#11100D] border-b border-[#D4AF37]/20 px-6 py-4 flex justify-between items-center z-50 sticky top-0">
        <div>
          <h2 className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-sans uppercase">
            Sri Lakhan
          </h2>
          <h1 className="text-sm font-normal tracking-wide text-stone-200">
            Management
          </h1>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-[#D4AF37] focus:outline-none p-2"
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? (
            <span className="text-xl font-sans">✕</span>
          ) : (
            <span className="text-xl font-sans">☰</span>
          )}
        </button>
      </div>

      {/* Sidebar - Fixed on desktop, overlay on mobile */}
      <aside
        className={`
          w-64 bg-[#11100D] border-r border-[#D4AF37]/10 flex flex-col justify-between 
          fixed md:sticky top-0 h-[calc(100vh-61px)] md:h-screen z-40 transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          w-full md:w-64 left-0
        `}
      >
        <div>
          {/* Sidebar Luxury Branding Header */}
          <div className="p-8 border-b border-stone-900 hidden md:block">
            <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-1">
              Sri Lakhan
            </p>
            <h2 className="text-lg font-normal tracking-widest text-stone-200">
              Control Panel
            </h2>
            <div className="w-8 h-[1px] bg-[#D4AF37]/40 mt-3" />
          </div>

          {/* Navigation Links */}
          <nav className="p-6 space-y-2">
            {menuItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`
                    block w-full text-left px-4 py-3 font-sans text-xs uppercase tracking-widest rounded-sm transition-all duration-300
                    ${isActive 
                      ? 'bg-[#0B0A08] text-[#D4AF37] border-l-2 border-[#D4AF37] font-medium' 
                      : 'text-stone-400 hover:text-[#D4AF37] hover:bg-[#0B0A08]/50 border-l-2 border-transparent'
                    }
                  `}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Logout Panel */}
        <div className="p-6 border-t border-stone-900 bg-[#0B0A08]/30">
          <button
            onClick={handleLogout}
            className="w-full bg-transparent border border-stone-800 hover:border-red-900/60 text-stone-500 hover:text-red-400 font-sans text-xs uppercase tracking-widest py-3 transition-all duration-300 rounded-sm cursor-pointer"
          >
            Logout System
          </button>
          <p className="text-[9px] text-stone-700 tracking-wider font-sans text-center mt-4">
            Security Session Active
          </p>
        </div>
      </aside>

      {/* Mobile menu backdrop shadow layout */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content Render Interface */}
      <main className="flex-1 min-w-0 min-h-[calc(100vh-61px)] md:min-h-screen relative overflow-y-auto">
        <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-[#D4AF37] opacity-[0.015] blur-[100px] pointer-events-none rounded-full" />
        <div className="p-6 md:p-12 max-w-7xl mx-auto">
          {children}
        </div>
      </main>

    </div>
  );
}