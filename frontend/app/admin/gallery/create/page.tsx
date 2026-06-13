'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { apiPost } from '@/lib/api';
import ImageUpload from '@/app/admin/imageUpload';

interface CreateGalleryItemPayload {
  title: string;
  image: string;
  displayOrder: number;
  active: boolean;
}

interface ApiResponse {
  success: boolean;
  message?: string;
}

export default function CreateGalleryItemPage() {
  const router = useRouter();

  // Form Field States [cite: 37]
  const [title, setTitle] = useState('');
  const [image, setImage] = useState('');
  const [displayOrder, setDisplayOrder] = useState('0');
  const [active, setActive] = useState(true);

  // Status Handler States [cite: 57]
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleImageUploadSuccess = (url: string) => {
    setImage(url);
    setError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!image) {
      setError('Please upload a craftsmanship image asset before submitting.');
      return;
    }

    setLoading(true);
    setSuccess(false);
    setError('');

    const payload: CreateGalleryItemPayload = {
      title: title.trim(),
      image,
      displayOrder: Number(displayOrder) || 0,
      active,
    };

    try {
      const response = await apiPost<ApiResponse>('/gallery', payload);

      if (response && response.success) {
        setSuccess(true);
        setTitle('');
        setImage('');
        setDisplayOrder('0');
        setActive(true);

        // Redirect back to gallery with a brief structural delay
        setTimeout(() => {
          router.push('/admin/gallery');
        }, 2000);
      } else {
        setError('Failed to create gallery item');
      }
    } catch {
      setError('Failed to create gallery item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto font-serif text-stone-100 relative">
      {/* Subtle Background Glow Accent [cite: 39] */}
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-[#D4AF37] opacity-[0.015] blur-[100px] pointer-events-none rounded-full" />

      {/* Action Header Panel */}
      <div className="border-b border-[#D4AF37]/10 pb-6 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-1">
            Visual Showroom Media [cite: 39]
          </p>
          <h1 className="text-3xl font-normal tracking-wide text-stone-100">
            Create Gallery Item
          </h1>
        </div>
        <button
          onClick={() => router.push('/admin/gallery')}
          className="sm:self-end text-xs font-sans uppercase tracking-widest text-stone-400 hover:text-[#D4AF37] transition-colors py-2"
        >
          ← Back to Gallery
        </button>
      </div>

      {/* Notification Alert Boards */}
      {success && (
        <div className="mb-6 p-4 bg-emerald-950/30 border border-emerald-800/40 text-emerald-300 text-sm rounded-sm font-sans tracking-wide text-center">
          Gallery item created successfully
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-950/30 border border-red-800/40 text-red-300 text-sm rounded-sm font-sans tracking-wide text-center">
          {error}
        </div>
      )}

      {/* Master Content Layout split board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Input Settings Configuration Form */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmit} className="bg-[#11100D] border border-[#D4AF37]/10 p-6 md:p-8 rounded-sm shadow-xl space-y-6">
            
            {/* Title Field Entry */}
            <div className="space-y-2">
              <label htmlFor="title" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                Artwork / Item Title
              </label>
              <input
                id="title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Antique Gold Filigree Jhumkas"
                className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-stone-700"
              />
            </div>

            {/* Display Sequence Order & Active Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="space-y-2">
                <label htmlFor="displayOrder" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                  Display Order Sequence
                </label>
                <input
                  id="displayOrder"
                  type="number"
                  min="0"
                  required
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(e.target.value)}
                  className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
              </div>

              <div className="flex items-center space-x-3 pt-6 sm:pt-8">
                <input
                  id="active"
                  type="checkbox"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="w-4 h-4 rounded-sm bg-[#0B0A08] border border-[#D4AF37]/30 text-[#D4AF37] focus:ring-0 focus:ring-offset-0 cursor-pointer accent-[#D4AF37]"
                />
                <label htmlFor="active" className="text-xs uppercase tracking-widest text-stone-300 font-sans cursor-pointer select-none">
                  Publish Active to Portfolio Grid
                </label>
              </div>

            </div>

            {/* Submit Action Interface Segment */}
            <div className="pt-6 border-t border-stone-900/60 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="bg-[#D4AF37] text-[#0B0A08] hover:bg-transparent border border-[#D4AF37] hover:text-[#D4AF37] disabled:opacity-40 disabled:hover:bg-[#D4AF37] disabled:hover:text-[#0B0A08] font-sans text-xs uppercase tracking-[0.2em] font-medium px-8 py-3.5 transition-all duration-300 rounded-sm cursor-pointer disabled:cursor-not-allowed min-w-[180px] text-center shadow-md"
              >
                {loading ? 'Creating...' : 'Create Gallery Item'}
              </button>
            </div>

          </form>
        </div>

        {/* Media Asset Preview & Uploader Sidepanel */}
        <div className="space-y-6">
          <div className="bg-[#11100D] border border-[#D4AF37]/10 p-6 rounded-sm shadow-xl space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-stone-300 font-sans font-medium border-b border-stone-900 pb-2">
              Craftsmanship Masterpiece Preview
            </h3>
            
            {/* Live Interactive Media Box Frame */}
            <div className="w-full aspect-square bg-[#0B0A08] border border-stone-900 rounded-sm overflow-hidden flex items-center justify-center relative group">
              {image ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt="Bespoke luxury asset preview"
                    className="w-full h-full object-cover animate-fade-in"
                  />
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setImage('')}
                      className="text-xs font-sans uppercase tracking-widest text-red-400 hover:underline cursor-pointer"
                    >
                      Remove Asset
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center p-4 space-y-2">
                  <span className="inline-block w-8 h-8 rounded-full bg-stone-900 border border-stone-800 text-stone-600 font-sans text-lg leading-7 select-none">
                    †
                  </span>
                  <p className="text-xs text-stone-600 font-sans tracking-wide">
                    No image attached yet [cite: 39]
                  </p>
                </div>
              )}
            </div>

            {/* Custom Image Upload Drop Interface */}
            <div className="pt-2">
              <ImageUpload onUploadSuccess={handleImageUploadSuccess} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}