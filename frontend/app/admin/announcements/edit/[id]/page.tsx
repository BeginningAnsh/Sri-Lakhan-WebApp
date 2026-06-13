'use client';

import { useEffect, useState, FormEvent, use } from 'react';
import { useRouter } from 'next/navigation';
import { apiGet, apiPut } from '@/lib/api';
import ImageUpload from '@/app/admin/imageUpload';

interface Announcement {
  _id: string;
  title: string;
  message: string;
  image: string;
  displayOrder: number;
  active: boolean;
}

interface AnnouncementsApiResponse {
  success: boolean;
  data: Announcement[];
}

interface UpdateApiResponse {
  success: boolean;
  message?: string;
}

interface EditAnnouncementPageProps {
  params: Promise<{ id: string }>;
}

export default function EditAnnouncementPage({ params }: EditAnnouncementPageProps) {
  const router = useRouter();
  const { id } = use(params);

  // Form Fields States aligned with up-to-date schema definitions
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [image, setImage] = useState('');
  const [displayOrder, setDisplayOrder] = useState<number>(0);
  const [active, setActive] = useState(true);

  // Operational Status Handlers States
  const [initialLoading, setInitialLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Fetch announcements on mount and pull the specific entity matching the id parameter
  useEffect(() => {
    const fetchAnnouncementData = async () => {
      try {
        setInitialLoading(true);
        setError('');
        const response = await apiGet<AnnouncementsApiResponse>('/announcements');

        if (response && response.success && Array.isArray(response.data)) {
          const matchedItem = response.data.find((item) => item._id === id);
          if (matchedItem) {
            setTitle(matchedItem.title || '');
            setMessage(matchedItem.message || '');
            setImage(matchedItem.image || '');
            setDisplayOrder(matchedItem.displayOrder ?? 0);
            setActive(matchedItem.active ?? true);
          } else {
            setError('Announcement campaign records could not be found inside showroom logs.');
          }
        } else {
          setError('Failed to fetch showroom campaign manager index.');
        }
      } catch (err) {
        setError('Failed to fetch showroom campaign manager index.');
      } finally {
        setInitialLoading(false);
      }
    };

    if (id) {
      fetchAnnouncementData();
    }
  }, [id]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !message.trim()) {
      setError('Please fill in all required text fields.');
      return;
    }

    if (!image) {
      setError('Please select and upload a dynamic campaign banner image.');
      return;
    }

    setSubmitLoading(true);
    setSuccess(false);
    setError('');

    const payload = {
      title: title.trim(),
      message: message.trim(),
      image,
      displayOrder,
      active,
    };

    try {
      const response = await apiPut<UpdateApiResponse>(`/announcements/${id}`, payload);

      if (response && response.success) {
        setSuccess(true);
        setTimeout(() => {
          router.push('/admin/announcements');
        }, 1500);
      } else {
        setError(response?.message || 'Failed to update announcement modifications.');
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to update announcement modifications.');
    } finally {
      setSubmitLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="min-h-[60vh] w-full flex items-center justify-center bg-[#0B0A08]">
        <p className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] animate-pulse">
          Loading announcement records...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto font-serif text-stone-100 relative">
      {/* Decorative Ambient Fine Subtle Glow */}
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-[#D4AF37] opacity-[0.015] blur-[100px] pointer-events-none rounded-full" />

      {/* Main Panel Content Header Action Triggers */}
      <div className="border-b border-[#D4AF37]/10 pb-6 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-1">
            Showroom Campaign Modifiers
          </p>
          <h1 className="text-3xl font-normal tracking-wide text-stone-100">
            Edit Announcement
          </h1>
        </div>
        <button
          onClick={() => router.push('/admin/announcements')}
          className="sm:self-end text-xs font-sans uppercase tracking-widest text-stone-400 hover:text-[#D4AF37] transition-colors py-2 cursor-pointer"
        >
          ← Cancel Changes
        </button>
      </div>

      {/* Verification Alert Dashboard Hub */}
      {success && (
        <div className="mb-6 p-4 bg-emerald-950/30 border border-emerald-800/40 text-emerald-300 text-sm rounded-sm font-sans tracking-wide text-center">
          Announcement updated successfully. Redirecting to summary listing...
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-950/30 border border-red-800/40 text-red-300 text-sm rounded-sm font-sans tracking-wide text-center">
          {error}
        </div>
      )}

      {/* Luxury Settings Configuration Form Card */}
      <div className="bg-[#11100D] border border-[#D4AF37]/10 p-6 md:p-8 rounded-sm shadow-xl relative z-10">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Announcement Title Entry */}
          <div className="space-y-2">
            <label htmlFor="title" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
              Campaign Header Title
            </label>
            <input
              id="title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Shubh Muhurat Seasonal Jewellery Dhanteras Offer"
              className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-stone-700"
            />
          </div>

          {/* Campaign Content Message Description Area */}
          <div className="space-y-2">
            <label htmlFor="message" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
              Announcement Details / Message
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Provide complete campaign details regarding this premium showroom update, promotional discount thresholds, or heritage exhibition schedules..."
              className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-stone-700 resize-none leading-relaxed"
            />
          </div>

          {/* Dynamic Unified Media Asset Framework Layer integration */}
          <div className="space-y-2">
            <label className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
              Campaign Banner Upload
            </label>
            {image ? (
              <div className="relative w-full h-44 border border-[#D4AF37]/30 bg-[#0B0A08] flex items-center justify-center group overflow-hidden rounded-sm">
                <img src={image} alt="Banner Preview" className="w-full h-full object-cover opacity-80" />
                <button
                  type="button"
                  onClick={() => setImage('')}
                  className="absolute inset-0 bg-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs uppercase text-[#D4AF37] tracking-widest font-sans font-medium cursor-pointer"
                >
                  Remove Asset &times;
                </button>
              </div>
            ) : (
              <div className="border border-dashed border-[#AA7C11]/30 p-4 bg-[#0B0A08] rounded-sm">
                <ImageUpload onUploadSuccess={(url) => setImage(url)} />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Display Order Priority */}
            <div className="space-y-2">
              <label htmlFor="displayOrder" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                Display Order Priority
              </label>
              <input
                id="displayOrder"
                type="number"
                min={0}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(parseInt(e.target.value) || 0)}
                className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
            </div>

            {/* Visibility Checkbox Toggle Row */}
            <div className="flex items-center space-x-3 md:pt-6">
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

          {/* Action Trigger Row Buttons Container */}
          <div className="pt-6 border-t border-stone-900/60 flex flex-col sm:flex-row justify-end items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={() => router.push('/admin/announcements')}
              className="bg-transparent border border-stone-800 hover:border-stone-700 text-stone-400 hover:text-stone-300 font-sans text-xs uppercase tracking-widest px-6 py-3.5 transition-all duration-300 rounded-sm text-center cursor-pointer"
            >
              Cancel
            </button>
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
    </div>
  );
}