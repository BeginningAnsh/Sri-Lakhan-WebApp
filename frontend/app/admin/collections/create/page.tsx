'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { apiPost } from '@/lib/api';
import ImageUpload from '@/app/admin/imageUpload';

interface CreateCollectionPayload {
  title: string;
  slug: string;
  description: string;
  image: string;
  displayOrder: number;
  active: boolean;
}

interface ApiResponse {
  success: boolean;
  message?: string;
}

export default function CreateCollectionPage() {
  const router = useRouter();
  
  // Form fields states
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [displayOrder, setDisplayOrder] = useState('0');
  const [active, setActive] = useState(true);

  // Status handler states
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Automatically generate slug from title for administrative convenience
  const handleTitleChange = (val: string) => {
    setTitle(val);
    const generatedSlug = val
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    setSlug(generatedSlug);
  };

  const handleImageUploadSuccess = (url: string) => {
    setImage(url);
    setError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!image) {
      setError('Please upload a collection cover image asset.');
      return;
    }

    setLoading(true);
    setSuccess(false);
    setError('');

    const payload: CreateCollectionPayload = {
      title: title.trim(),
      slug: slug.trim(),
      description: description.trim(),
      image,
      displayOrder: Number(displayOrder) || 0,
      active,
    };

    try {
      const response = await apiPost<ApiResponse>('/collections', payload);
      
      if (response && response.success) {
        setSuccess(true);
        // Clear form fields on successful addition
        setTitle('');
        setSlug('');
        setDescription('');
        setImage('');
        setDisplayOrder('0');
        setActive(true);
        
        // Redirect to main listing with structural delay
        setTimeout(() => {
          router.push('/admin/collections');
        }, 2000);
      } else {
        setError('Failed to create collection');
      }
    } catch {
      setError('Failed to create collection');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto font-serif text-stone-100 relative">
      {/* Decorative Blur Background Element */}
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-[#D4AF37] opacity-[0.015] blur-[100px] pointer-events-none rounded-full" />

      {/* Title Header Section */}
      <div className="border-b border-[#D4AF37]/10 pb-6 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-1">
            Showroom Curations
          </p>
          <h1 className="text-3xl font-normal tracking-wide text-stone-100">
            Create New Collection
          </h1>
        </div>
        <button
          onClick={() => router.push('/admin/collections')}
          className="sm:self-end text-xs font-sans uppercase tracking-widest text-stone-400 hover:text-[#D4AF37] transition-colors py-2"
        >
          ← Back to Collections
        </button>
      </div>

      {/* Notifications Alert Hub */}
      {success && (
        <div className="mb-6 p-4 bg-emerald-950/30 border border-emerald-800/40 text-emerald-300 text-sm rounded-sm font-sans tracking-wide text-center">
          Collection created successfully. Redirecting...
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-950/30 border border-red-800/40 text-red-300 text-sm rounded-sm font-sans tracking-wide text-center">
          {error}
        </div>
      )}

      {/* Main Luxury Configuration Board */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side Inputs Form */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmit} className="bg-[#11100D] border border-[#D4AF37]/10 p-6 md:p-8 rounded-sm shadow-xl space-y-6">
            
            {/* Title Entry */}
            <div className="space-y-2">
              <label htmlFor="title" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                Collection Title
              </label>
              <input
                id="title"
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g., Bridal Heritage Collection"
                className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-stone-700"
              />
            </div>

            {/* URL Slug Path Descriptor */}
            <div className="space-y-2">
              <label htmlFor="slug" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                URL Slug Line
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-600 font-sans text-xs select-none">
                  /collections/
                </span>
                <input
                  id="slug"
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                  placeholder="bridal-heritage-collection"
                  className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm pl-24 pr-4 py-3 text-stone-200 font-mono text-xs focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-stone-700"
                />
              </div>
            </div>

            {/* Description Textarea Area */}
            <div className="space-y-2">
              <label htmlFor="description" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                Showroom Editorial Description
              </label>
              <textarea
                id="description"
                required
                rows={5}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the aesthetic, layout guidelines, and artisanal craftsmanship heritage behind this curation..."
                className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-stone-700 resize-none leading-relaxed"
              />
            </div>

            {/* Display Order Sequence & Active Status */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              
              <div className="space-y-2">
                <label htmlFor="displayOrder" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                  Display Sequence Order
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
                  Publish Active to Web
                </label>
              </div>

            </div>

            {/* Form submission dispatch layout */}
            <div className="pt-6 border-t border-stone-900/60 flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="bg-[#D4AF37] text-[#0B0A08] hover:bg-transparent border border-[#D4AF37] hover:text-[#D4AF37] disabled:opacity-40 disabled:hover:bg-[#D4AF37] disabled:hover:text-[#0B0A08] font-sans text-xs uppercase tracking-[0.2em] font-medium px-8 py-3.5 transition-all duration-300 rounded-sm cursor-pointer disabled:cursor-not-allowed min-w-[180px] text-center shadow-md"
              >
                {loading ? 'Creating...' : 'Create Collection'}
              </button>
            </div>

          </form>
        </div>

        {/* Right Side Asset Attachment Board */}
        <div className="space-y-6">
          <div className="bg-[#11100D] border border-[#D4AF37]/10 p-6 rounded-sm shadow-xl space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-stone-300 font-sans font-medium border-b border-stone-900 pb-2">
              Collection Cover Image
            </h3>
            
            {/* Image Preview Dynamic Board Panel */}
            <div className="w-full aspect-[4/3] bg-[#0B0A08] border border-stone-900 rounded-sm overflow-hidden flex items-center justify-center relative group">
              {image ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={image}
                    alt="Uploaded preview container"
                    className="w-full h-full object-cover"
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
                    No cover image attached yet
                  </p>
                </div>
              )}
            </div>

            {/* Cloudinary Integration File Uploader Module */}
            <div className="pt-2">
              <ImageUpload onUploadSuccess={handleImageUploadSuccess} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}