'use client';

import { useEffect, useState, FormEvent, use } from 'react';
import { useRouter } from 'next/navigation';
import { apiGet, apiPut } from '@/lib/api';
import ImageUpload from '@/app/admin/imageUpload';

interface GalleryItem {
  _id: string;
  title: string;
  image: string;
  category?: string;
  displayOrder?: number;
  active?: boolean;
}

interface GalleryApiResponse {
  success: boolean;
  data: GalleryItem[];
}

interface UpdateApiResponse {
  success: boolean;
  message?: string;
}

interface EditGalleryPageProps {
  params: Promise<{ id: string }>;
}

export default function EditGalleryPage({ params }: EditGalleryPageProps) {
  const router = useRouter();
  const { id } = use(params);

  // Form Fields States
  const [title, setTitle] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('General');
  const [displayOrder, setDisplayOrder] = useState('0');
  const [active, setActive] = useState(true);

  // Operational Status Handlers States
  const [initialLoading, setInitialLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Fetch gallery records on mount and discover the specific entity matching the id parameter
  useEffect(() => {
    const fetchGalleryItemData = async () => {
      try {
        setInitialLoading(true);
        setError('');
        const response = await apiGet<GalleryApiResponse>('/gallery');

        if (response && response.success && Array.isArray(response.data)) {
          const matchedItem = response.data.find((item) => item._id === id);
          if (matchedItem) {
            setTitle(matchedItem.title || '');
            setImage(matchedItem.image || '');
            setCategory(matchedItem.category || 'General');
            setDisplayOrder(String(matchedItem.displayOrder ?? 0));
            setActive(matchedItem.active ?? true);
          } else {
            setError('Gallery record could not be found inside showroom logs.');
          }
        } else {
          setError('Failed to fetch showroom portfolio media index.');
        }
      } catch (err) {
        setError('Failed to fetch showroom portfolio media index.');
      } finally {
        setInitialLoading(false);
      }
    };

    if (id) {
      fetchGalleryItemData();
    }
  }, [id]);

  const handleImageUploadSuccess = (url: string) => {
    setImage(url);
    setError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!image) {
      setError('Please upload or attach a valid showroom artwork asset image.');
      return;
    }

    setSubmitLoading(true);
    setSuccess(false);
    setError('');

    const payload = {
      title: title.trim(),
      image,
      category: category.trim(),
      displayOrder: Number(displayOrder) || 0,
      active,
    };

    try {
      const response = await apiPut<UpdateApiResponse>(`/gallery/${id}`, payload);

      if (response && response.success) {
        setSuccess(true);
        setTimeout(() => {
          router.push('/admin/gallery');
        }, 1500);
      } else {
        setError('Failed to update gallery item modifications.');
      }
    } catch (err) {
      setError('Failed to update gallery item modifications.');
    } finally {
      setSubmitLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="min-h-[60vh] w-full flex items-center justify-center bg-[#0B0A08]">
        <p className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] animate-pulse">
          Loading gallery records...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto font-serif text-stone-100 relative">
      {/* Decorative Ambient Fine Subtle Glow */}
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-[#D4AF37] opacity-[0.015] blur-[100px] pointer-events-none rounded-full" />

      {/* Main Panel Content Header Action Triggers */}
      <div className="border-b border-[#D4AF37]/10 pb-6 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-1">
            Visual Showroom Media Modifiers
          </p>
          <h1 className="text-3xl font-normal tracking-wide text-stone-100">
            Edit Gallery Item
          </h1>
        </div>
        <button
          onClick={() => router.push('/admin/gallery')}
          className="sm:self-end text-xs font-sans uppercase tracking-widest text-stone-400 hover:text-[#D4AF37] transition-colors py-2 cursor-pointer"
        >
          ← Cancel Changes
        </button>
      </div>

      {/* Verification Alert Dashboard Hub */}
      {success && (
        <div className="mb-6 p-4 bg-emerald-950/30 border border-emerald-800/40 text-emerald-300 text-sm rounded-sm font-sans tracking-wide text-center">
          Gallery item updated successfully. Redirecting to showcase gallery...
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-950/30 border border-red-800/40 text-red-300 text-sm rounded-sm font-sans tracking-wide text-center">
          {error}
        </div>
      )}

      {/* Form Infrastructure Component Panels Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Core Description Entries Section Fields */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmit} className="bg-[#11100D] border border-[#D4AF37]/10 p-6 md:p-8 rounded-sm shadow-xl space-y-6">
            
            {/* Title entry input */}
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

            {/* Category text classification selection option */}
            <div className="space-y-2">
              <label htmlFor="category" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                Media Portfolio Category
              </label>
              <input
                id="category"
                type="text"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g., Bridal, Antique, Contemporary"
                className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-stone-700"
              />
            </div>

            {/* Layout parameters alignment block grids */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              
              <div className="space-y-2">
                <label htmlFor="displayOrder" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                  Showcase Display Sequence Order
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
                  Publish Modifications Live
                </label>
              </div>

            </div>

            {/* Actions triggers interaction row */}
            <div className="pt-6 border-t border-stone-900/60 flex justify-end">
              <button
                type="submit"
                disabled={submitLoading}
                className="bg-[#D4AF37] text-[#0B0A08] hover:bg-transparent border border-[#D4AF37] hover:text-[#D4AF37] disabled:opacity-40 disabled:hover:bg-[#D4AF37] disabled:hover:text-[#0B0A08] font-sans text-xs uppercase tracking-[0.2em] font-medium px-8 py-3.5 transition-all duration-300 rounded-sm cursor-pointer disabled:cursor-not-allowed min-w-[180px] text-center shadow-lg"
              >
                {submitLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>

          </form>
        </div>

        {/* Media elements uploads attachment framework */}
        <div className="space-y-6">
          <div className="bg-[#11100D] border border-[#D4AF37]/10 p-6 rounded-sm shadow-xl space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-stone-300 font-sans font-medium border-b border-stone-900 pb-2">
              Craftsmanship Masterpiece Preview
            </h3>
            
            {/* Asset viewing preview window box container */}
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
                      Clear Media Asset
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center p-4 space-y-2">
                  <span className="inline-block w-8 h-8 rounded-full bg-stone-900 border border-stone-800 text-stone-600 font-sans text-lg leading-7 select-none">
                    †
                  </span>
                  <p className="text-xs text-stone-600 font-sans tracking-wide">
                    No image linked yet
                  </p>
                </div>
              )}
            </div>

            {/* Fine custom file content processor upload module */}
            <div className="pt-2">
              <ImageUpload onUploadSuccess={handleImageUploadSuccess} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}