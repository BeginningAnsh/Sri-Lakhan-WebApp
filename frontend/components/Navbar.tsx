'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface NavLink {
  label: string;
  href: string;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Collections', href: '/collections' },
  { label: 'Designs', href: '/designs' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Offers', href: '/offers' },
  { label: 'Contact', href: '/contact' },
];

  return (
    <nav className="w-full bg-[#0B0A08]/90 backdrop-blur-md border-b border-[#D4AF37]/10 fixed top-0 left-0 z-50 selection:bg-[#D4AF37] selection:text-black transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Identity (Left) */}
        <Link href="/" className="flex flex-col group focus:outline-none">
          <span className="font-serif text-lg sm:text-xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#AA7C11] tracking-[0.2em] uppercase font-light transition-opacity duration-300 group-hover:opacity-90">
            Sri Lakhan
          </span>
          <span className="text-[8px] tracking-[0.15em] text-[#A69076] uppercase font-medium leading-tight mt-0.5">
            Under the Proprietorship of L. P. & Son&apos;s Jewellers
          </span>
        </Link>
        
        {/* Desktop Navigation Links (Right) */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              className="text-xs tracking-[0.2em] uppercase text-[#A69076] hover:text-[#D4AF37] transition-colors duration-300 relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-300 ease-out"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger Menu Button (Right) */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="w-8 h-8 border border-[#D4AF37]/30 flex flex-col justify-center items-center gap-1.5 p-1.5 rounded-[1px] focus:outline-none hover:border-[#D4AF37]/60 transition-colors duration-300"
            aria-label="Toggle Navigation Menu"
          >
            <span className={`h-[1px] w-5 bg-[#D4AF37] transition-transform duration-300 ease-out ${isOpen ? 'rotate-45 translate-y-1' : ''}`} />
            <span className={`h-[1px] w-5 bg-[#D4AF37] transition-opacity duration-300 ease-out ${isOpen ? 'opacity-0' : ''}`} />
            <span className={`h-[1px] w-5 bg-[#D4AF37] transition-transform duration-300 ease-out ${isOpen ? '-rotate-45 -translate-y-1' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Panel Overlay */}
      <div
        className={`md:hidden absolute top-20 left-0 w-full bg-[#0B0A08]/95 backdrop-blur-lg border-b border-[#D4AF37]/10 transition-all duration-300 ease-in-out origin-top ${
          isOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-0 pointer-events-none'
        }`}
      >
        <div className="px-4 pt-4 pb-8 space-y-4 flex flex-col items-center text-center">
          {navItems.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="w-full text-xs tracking-[0.25em] uppercase text-[#A69076] hover:text-[#D4AF37] py-2 transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}