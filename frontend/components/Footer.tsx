import React from 'react';
import Link from 'next/link';

// Interfaces for type-safe navigation and footer link arrays
interface FooterLink {
  label: string;
  href: string;
}

export default function Footer() {
  // Navigation lists structured for elegant iteration and easy modifications
  const quickLinks: FooterLink[] = [
    { label: 'Home', href: '/' },
    { label: 'Collections', href: '/collections' },
    { label: 'Latest Designs', href: '/gallery' },
    { label: 'Visit Store', href: '/contact' },
    { label: 'Contact', href: '/contact' },
  ];

  const collectionsLinks: FooterLink[] = [
    { label: 'Bridal Collection', href: '/collections/bridal' },
    { label: 'Gold Jewellery', href: '/collections/gold' },
    { label: 'Diamond Collection', href: '/collections/diamond' },
    { label: 'Silver Collection', href: '/collections/silver' },
  ];

  const socialLinks: FooterLink[] = [
    { label: 'Instagram', href: 'https://www.instagram.com/sri.lakhan.jeweller' },
    { label: 'Facebook', href: 'https://www.facebook.com/srilakhanjewellers' },
    { label: 'WhatsApp', href: 'https://wa.me/919798706903' },
  ];

  return (
    <footer className="w-full bg-[#0B0A08] text-[#C4B5A3] font-light border-t border-[#D4AF37]/20 selection:bg-[#D4AF37] selection:text-black">
      {/* 4-Column Responsive Layout Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 lg:gap-12">
          
          {/* Column 1: Brand Profile */}
          <div className="flex flex-col items-start space-y-4">
            <div className="flex flex-col">
              <h2 className="font-serif text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#E6C687] to-[#AA7C11] tracking-[0.15em] font-light uppercase">
                Sri Lakhan
              </h2>
              <span className="text-[9px] tracking-[0.2em] text-[#A69076] uppercase font-medium mt-1 leading-tight">
                Under the Proprietorship of <br /> L. P. & Son&apos;s Jewellers
              </span>
            </div>
            <p className="text-xs text-[#A69076] leading-relaxed tracking-wide pt-2">
              A Heritage of Trust Since 1985. Crafting timeless gold, silver, and diamond masterpieces for generations in Jamshedpur.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col items-start space-y-4">
            <h3 className="text-xs tracking-[0.25em] uppercase text-[#D4AF37] font-semibold relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-6 after:h-[1px] after:bg-[#D4AF37]/40">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs tracking-wide">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="hover:text-[#D4AF37] transition-colors duration-300 block relative group"
                    >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Collections */}
          <div className="flex flex-col items-start space-y-4">
            <h3 className="text-xs tracking-[0.25em] uppercase text-[#D4AF37] font-semibold relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-6 after:h-[1px] after:bg-[#D4AF37]/40">
              Collections
            </h3>
            <ul className="space-y-2.5 text-xs tracking-wide">
              {collectionsLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                  href={link.href}
                  className="hover:text-[#D4AF37] transition-colors duration-300 block"
                >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Store Contact Info */}
          <div className="flex flex-col items-start space-y-4">
            <h3 className="text-xs tracking-[0.25em] uppercase text-[#D4AF37] font-semibold relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-6 after:h-[1px] after:bg-[#D4AF37]/40">
              Contact Store
            </h3>
            <ul className="space-y-3 text-xs tracking-wide text-[#A69076]">
              <li className="flex flex-col gap-0.5">
                <span className="text-[10px] uppercase tracking-wider text-[#D4AF37]/70 font-medium">Phone</span>
                <span className="text-[#C4B5A3] font-light">+91 87096 30098</span>
              </li>
              <li className="flex flex-col gap-0.5">
                <span className="text-[10px] uppercase tracking-wider text-[#D4AF37]/70 font-medium">Email</span>
                <span className="text-[#C4B5A3] font-light">srilakhan31@gmail.com</span>
              </li>
              <li className="flex flex-col gap-0.5">
                <span className="text-[10px] uppercase tracking-wider text-[#D4AF37]/70 font-medium">Location</span>
                <span className="text-[#C4B5A3] font-light text-balance">Jhanda Chowk, Sakchi, Jamshedpur, Jharkhand, India</span>
              </li>
              <li className="flex flex-col gap-0.5">
                <span className="text-[10px] uppercase tracking-wider text-[#D4AF37]/70 font-medium">Business Hours</span>
                <span className="text-[#C4B5A3] font-light">Mon - Sun: 10:30 AM - 8:30 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Mid-Divider Line */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent my-10" />

        {/* Premium Social Links Row */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mb-6">
          {socialLinks.map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              className="text-xs tracking-[0.2em] uppercase text-[#A69076] hover:text-[#D4AF37] transition-colors duration-300 relative pb-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-500 ease-out"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="w-full bg-[#080705] border-t border-[#D4AF37]/5 py-5 text-center px-4">
        <p className="text-[10px] sm:text-xs tracking-[0.15em] text-[#A69076]/70 uppercase font-light">
          &copy; 2026 Sri Lakhan. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}