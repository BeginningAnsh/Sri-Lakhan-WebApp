"use client";

import React, { useState, FormEvent } from 'react';
import { apiPost } from '@/lib/api';

// Interfaces for type safety and easy data management
interface ContactInfoItem {
  id: string;
  label: string;
  value: string;
  actionText?: string;
  link: string;
}

interface FormData {
  name: string;
  phone: string;
  message: string;
}

export default function ContactSection() {
  // Production-ready contact information data array
  const contactDetails: ContactInfoItem[] = [
    {
      id: 'phone',
      label: 'Call Us',
      value: '+91 8709630098',
      actionText: 'Call Now',
      link: 'tel:+918709630098',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp Chat',
      value: '+91 9798706903',
      actionText: 'Message Now',
      link: 'https://wa.me/919798706903',
    },
    {
      id: 'email',
      label: 'Email Address',
      value: 'srilakhan31@gmail.com',
      actionText: 'Send Email',
      link: 'mailto:srilakhan31@gmail.com',
    },
    {
      id: 'address',
      label: 'Our Showroom',
      value: 'Jhanda Chowk, Sakchi, Jamshedpur, Jharkhand, India',
      actionText: 'Get Directions',
      link: 'https://maps.app.goo.gl/ZiNbU1RkbhLouACu7',
    },
    {
      id: 'hours',
      label: 'Business Hours',
      value: 'Mon - Sun: 10:30 AM - 8:30 PM',
      link: '#',
    },
  ];

  // State management for the premium contact form
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    message: '',
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  interface ApiResponse {
    success: boolean;
    message?: string;
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMessage('');
    setErrorMessage('');
    setLoading(true);

    try {
      const response = await apiPost<ApiResponse>('/inquiries', {
        name: formData.name,
        phone: formData.phone,
        message: formData.message
      });

      if (response && response.success) {
        setSuccessMessage('Inquiry submitted successfully.');
        setFormData({ name: '', phone: '', message: '' });
      } else {
        setErrorMessage('Failed to submit inquiry. Please try again.');
      }
    } catch {
      setErrorMessage('Failed to submit inquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative w-full bg-[#0B0A08] py-16 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/10 selection:bg-[#D4AF37] selection:text-black">
      {/* Premium Luxury Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.04),transparent_65%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto z-10 flex flex-col items-center">
        
        {/* Luxury Section Header matching showroom guidelines */}
        <div className="text-center mb-12">
          <h2 className="text-xs sm:text-sm tracking-[0.3em] uppercase text-[#D4AF37] font-semibold mb-2">
            Contact Us
          </h2>
          <div className="flex items-center justify-center gap-3 opacity-50">
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <div className="w-1 h-1 rotate-45 bg-[#D4AF37]" />
            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </div>

        {/* Master Layout: Two-column grid on desktop, single column stack on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 w-full items-start">
          
          {/* Left Column: Contact Information Cards (5 Columns width on Desktop) */}
          <div className="lg:col-span-5 flex flex-col gap-4 w-full">
            {contactDetails.map((info) => (
              <div
                key={info.id}
                className="group relative bg-[#11100D] border border-[#AA7C11]/20 hover:border-[#D4AF37]/50 hover:shadow-[0_4px_20px_rgba(212,175,55,0.03)] transition-all duration-500 rounded-[2px] p-5 text-left"
              >
                {/* Inner Luxury Corner Accents */}
                <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-[#D4AF37]/10 group-hover:border-[#D4AF37]/50 transition-colors duration-500" />
                <div className="absolute top-2 right-2 w-1.5 h-1.5 border-t border-r border-[#D4AF37]/10 group-hover:border-[#D4AF37]/50 transition-colors duration-500" />
                <div className="absolute bottom-2 left-2 w-1.5 h-1.5 border-b border-l border-[#D4AF37]/10 group-hover:border-[#D4AF37]/50 transition-colors duration-500" />
                <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-[#D4AF37]/10 group-hover:border-[#D4AF37]/50 transition-colors duration-500" />

                <span className="block text-[10px] tracking-[0.2em] text-[#A69076] uppercase font-medium mb-1.5">
                  {info.label}
                </span>
                
                <p className="font-serif text-base sm:text-lg text-[#E6C687] font-light tracking-wide mb-3">
                  {info.value}
                </p>

                {info.actionText && (
                  <a
                    href={info.link}
                    target={info.id === 'address' ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#D4AF37] text-[11px] font-medium tracking-[0.15em] uppercase relative pb-0.5 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] group-hover:after:w-full after:transition-all after:duration-500 ease-out"
                  >
                    {info.actionText} <span className="text-xs font-sans select-none">→</span>
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Right Column: Luxury Contact Form Container (7 Columns width on Desktop) */}
          <div className="lg:col-span-7 w-full bg-[#11100D] border border-[#AA7C11]/20 rounded-[2px] p-6 sm:p-8 md:p-10 shadow-[0_10px_30px_rgba(0,0,0,0.4)] relative">
            {/* Form Box Decorative Borders */}
            <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#D4AF37]/30" />
            <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#D4AF37]/30" />
            <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-[#D4AF37]/30" />
            <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-[#D4AF37]/30" />

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              {/* Feedback Messages */}
              {successMessage && (
                <div className="text-emerald-400 border border-emerald-900/50 bg-emerald-950/20 px-4 py-2.5 rounded-[1px] text-xs tracking-wide font-light">
                  {successMessage}
                </div>
              )}
              {errorMessage && (
                <div className="text-red-400 border border-red-900/50 bg-red-950/20 px-4 py-2.5 rounded-[1px] text-xs tracking-wide font-light">
                  {errorMessage}
                </div>
              )}

              {/* Name Field */}
              <div className="flex flex-col items-start gap-1.5">
                <label htmlFor="name" className="text-[10px] tracking-[0.2em] text-[#A69076] uppercase font-medium pl-0.5">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full bg-[#0B0A08] border border-[#AA7C11]/30 text-[#FFFDF9] text-sm font-light px-4 py-3.5 rounded-[1px] focus:outline-none focus:border-[#D4AF37] transition-colors duration-300 placeholder:text-[#A69076]/40"
                />
              </div>

              {/* Phone Number Field */}
              <div className="flex flex-col items-start gap-1.5">
                <label htmlFor="phone" className="text-[10px] tracking-[0.2em] text-[#A69076] uppercase font-medium pl-0.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="Enter your contact number"
                  className="w-full bg-[#0B0A08] border border-[#AA7C11]/30 text-[#FFFDF9] text-sm font-light px-4 py-3.5 rounded-[1px] focus:outline-none focus:border-[#D4AF37] transition-colors duration-300 placeholder:text-[#A69076]/40"
                />
              </div>

              {/* Message Field */}
              <div className="flex flex-col items-start gap-1.5">
                <label htmlFor="message" className="text-[10px] tracking-[0.2em] text-[#A69076] uppercase font-medium pl-0.5">
                  Your Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your design choices or requested requirements..."
                  className="w-full bg-[#0B0A08] border border-[#AA7C11]/30 text-[#FFFDF9] text-sm font-light px-4 py-3.5 rounded-[1px] resize-none focus:outline-none focus:border-[#D4AF37] transition-colors duration-300 placeholder:text-[#A69076]/40"
                />
              </div>

              {/* Luxury CTA Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full h-13 px-8 bg-gradient-to-r from-[#AA7C11] via-[#D4AF37] to-[#AA7C11] text-black font-semibold tracking-[0.15em] uppercase text-xs transition-all duration-500 ease-out hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] overflow-hidden rounded-[2px] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-[#FFFDF9] to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {loading ? 'Submitting...' : 'Send Inquiry'}
                  </span>
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}