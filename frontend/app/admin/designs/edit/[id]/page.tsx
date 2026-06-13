'use client';

import { useEffect, useState, FormEvent, use } from 'react';
import { useRouter } from 'next/navigation';
import { apiGet, apiPut } from '@/lib/api';
import ImageUpload from '@/app/admin/imageUpload';

interface Collection {
  _id: string;
  title?: string;
  name?: string;
}

interface CollectionsApiResponse {
  success: boolean;
  data: Collection[];
}

interface Design {
  _id: string;
  name: string;
  slug: string;
  description: string;
  collectionId?: string | { _id: string; title: string };
  images: string[];
  weight: number;
  purity: string;
  featured: boolean;
  active: boolean;
}

interface DesignsApiResponse {
  success: boolean;
  data: Design[];
}

interface UpdateApiResponse {
  success: boolean;
  message?: string;
}

interface EditDesignPageProps {
  params: Promise<{ id: string }>;
}

export default function EditDesignPage({ params }: EditDesignPageProps) {
  const router = useRouter();
  const { id } = use(params);

  // Form Field States
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [collectionId, setCollectionId] = useState('');
  const [weight, setWeight] = useState('');
  const [purity, setPurity] = useState('22K Gold');
  const [featured, setFeatured] = useState(false);
  const [active, setActive] = useState(true);
  const [images, setImages] = useState<string[]>([]);

  // Collections Dropdown State
  const [collections, setCollections] = useState<Collection[]>([]);

  // Operational Status States
  const [initialLoading, setInitialLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  // Fetch collections and matching design data on component mount
  useEffect(() => {
    const initializeData = async () => {
      try {
        setInitialLoading(true);
        setError('');

        // Fetch available collections first
        const collectionsResponse = await apiGet<CollectionsApiResponse>('/collections');
        if (collectionsResponse && collectionsResponse.success && Array.isArray(collectionsResponse.data)) {
          setCollections(collectionsResponse.data);
        }

        // Fetch designs records to discover the specific entity matching route id
        const designsResponse = await apiGet<DesignsApiResponse>('/designs');
        if (designsResponse && designsResponse.success && Array.isArray(designsResponse.data)) {
          const matchedItem = designsResponse.data.find((item) => item._id === id);
          
          if (matchedItem) {
            setName(matchedItem.name || '');
            setSlug(matchedItem.slug || '');
            setDescription(matchedItem.description || '');
            setWeight(String(matchedItem.weight ?? ''));
            setPurity(matchedItem.purity || '22K Gold');
            setFeatured(matchedItem.featured ?? false);
            setActive(matchedItem.active ?? true);
            setImages(matchedItem.images || []);

            // Handle normalized populate or string type collection identifiers safely
            if (matchedItem.collectionId) {
              if (typeof matchedItem.collectionId === 'object') {
                setCollectionId(matchedItem.collectionId._id);
              } else {
                setCollectionId(matchedItem.collectionId);
              }
            }
          } else {
            setError('Design record could not be found inside showroom registers.');
          }
        } else {
          setError('Failed to fetch the requested master data logs.');
        }
      } catch {
        setError('Failed to load item configuration settings.');
      } finally {
        setInitialLoading(false);
      }
    };

    if (id) {
      initializeData();
    }
  }, [id]);

  // Auto-generate identity slug from name strings safely
  const handleNameChange = (val: string) => {
    setName(val);
    const generatedSlug = val
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    setSlug(generatedSlug);
  };

  const handleImageUploadSuccess = (url: string) => {
    setImages((prev) => [...prev, url]);
    setError('');
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setImages((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (images.length === 0) {
      setError('Please upload or preserve at least one primary showcase image asset.');
      return;
    }

    if (!collectionId) {
      setError('Please assign this item to a valid storefront curation group.');
      return;
    }

    setSubmitLoading(true);
    setSuccess(false);
    setError('');

    const payload = {
      name: name.trim(),
      slug: slug.trim(),
      description: description.trim(),
      collectionId,
      images,
      weight: Number(weight) || 0,
      purity,
      featured,
      active,
    };

    try {
      const response = await apiPut<UpdateApiResponse>(`/designs/${id}`, payload);

      if (response && response.success) {
        setSuccess(true);
        setTimeout(() => {
          router.push('/admin/designs');
        }, 1500);
      } else {
        setError('Failed to update design specifications.');
      }
    } catch {
      setError('Failed to update design specifications.');
    } finally {
      setSubmitLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="min-h-[60vh] w-full flex items-center justify-center bg-[#0B0A08]">
        <p className="text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] animate-pulse">
          Loading design records...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto font-serif text-stone-100 relative">
      {/* Decorative Fine Ambient Background Glow */}
      <div className="absolute top-0 right-1/4 w-[300px] h-[300px] bg-[#D4AF37] opacity-[0.015] blur-[100px] pointer-events-none rounded-full" />

      {/* Main Structural Control Header */}
      <div className="border-b border-[#D4AF37]/10 pb-6 mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-1">
            Artisanal Masterpieces Modifiers
          </p>
          <h1 className="text-3xl font-normal tracking-wide text-stone-100">
            Edit Vault Design
          </h1>
        </div>
        <button
          onClick={() => router.push('/admin/designs')}
          className="sm:self-end text-xs font-sans uppercase tracking-widest text-stone-400 hover:text-[#D4AF37] transition-colors py-2 cursor-pointer"
        >
          ← Cancel Changes
        </button>
      </div>

      {/* Status Hub Notifications Overlay */}
      {success && (
        <div className="mb-6 p-4 bg-emerald-950/30 border border-emerald-800/40 text-emerald-300 text-sm rounded-sm font-sans tracking-wide text-center">
          Design updated successfully. Redirecting to vault index...
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-950/30 border border-red-800/40 text-red-300 text-sm rounded-sm font-sans tracking-wide text-center">
          {error}
        </div>
      )}

      {/* Luxury Layout Panel Grid System */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Core Detail Settings Specifications Entry Panel */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSubmit} className="bg-[#11100D] border border-[#D4AF37]/10 p-6 md:p-8 rounded-sm shadow-xl space-y-6">
            
            {/* Design Name */}
            <div className="space-y-2">
              <label htmlFor="name" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                Design Masterpiece Name
              </label>
              <input
                id="name"
                type="text"
                required
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g., Nakshi Polki Choker Necklace"
                className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-stone-700"
              />
            </div>

            {/* URL String Identifier Route Slug */}
            <div className="space-y-2">
              <label htmlFor="slug" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                Vault Identity Slug Line
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-600 font-sans text-xs select-none">
                  /designs/
                </span>
                <input
                  id="slug"
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                  placeholder="nakshi-polki-choker-necklace"
                  className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm pl-20 pr-4 py-3 text-stone-200 font-mono text-xs focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-stone-700"
                />
              </div>
            </div>

            {/* Collection Assign Drops Selection Selector */}
            <div className="space-y-2">
              <label htmlFor="collectionId" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                Showroom Curation Group
              </label>
              <select
                id="collectionId"
                required
                value={collectionId}
                onChange={(e) => setCollectionId(e.target.value)}
                className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors cursor-pointer"
              >
                {collections.length === 0 ? (
                  <option value="">No collections registered inside system</option>
                ) : (
                  collections.map((col) => (
                    <option key={col._id} value={col._id} className="bg-[#11100D] text-stone-200">
                      {col.title || col.name}
                    </option>
                  ))
                )}
              </select>
            </div>

            {/* Editorial summary box layout frame content fields */}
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
                placeholder="Describe the aesthetic background, generational heritage details, and artisanal craftsmanship styles defining this jewellery piece..."
                className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-stone-700 resize-none leading-relaxed"
              />
            </div>

            {/* Weight and Purity Matrix Parameters Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Product Net Mass Weight */}
              <div className="space-y-2">
                <label htmlFor="weight" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                  Net Mass Weight <span className="text-stone-500 font-serif lowercase">(grams)</span>
                </label>
                <input
                  id="weight"
                  type="number"
                  step="any"
                  min="0"
                  required
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors placeholder-stone-700"
                />
              </div>

              {/* Metal Hallmarking Purity Specifications Drop */}
              <div className="space-y-2">
                <label htmlFor="purity" className="block text-xs uppercase tracking-widest text-[#D4AF37]/90 font-sans font-medium">
                  Hallmark Material Purity
                </label>
                <select
                  id="purity"
                  required
                  value={purity}
                  onChange={(e) => setPurity(e.target.value)}
                  className="w-full bg-[#0B0A08] border border-[#D4AF37]/20 rounded-sm px-4 py-3 text-stone-200 font-sans text-sm focus:outline-none focus:border-[#D4AF37] transition-colors cursor-pointer"
                >
                  <option value="24K Gold" className="bg-[#11100D]">24K Fine Gold (999)</option>
                  <option value="22K Gold" className="bg-[#11100D]">22K Standard Gold (916)</option>
                  <option value="18K Gold" className="bg-[#11100D]">18K Diamond Mounted Gold</option>
                  <option value="925 Silver" className="bg-[#11100D]">92.5% Sterling Silver</option>
                </select>
              </div>

            </div>

            {/* Publishing Metric Visibility Checkbox Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              
              <div className="flex items-center space-x-3">
                <input
                  id="featured"
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="w-4 h-4 rounded-sm bg-[#0B0A08] border border-[#D4AF37]/30 text-[#D4AF37] focus:ring-0 focus:ring-offset-0 cursor-pointer accent-[#D4AF37]"
                />
                <label htmlFor="featured" className="text-xs uppercase tracking-widest text-stone-300 font-sans cursor-pointer select-none">
                  Mark Featured Spotlight Item
                </label>
              </div>

              <div className="flex items-center space-x-3">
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

            {/* Execute Form Commit Submission */}
            <div className="pt-6 border-t border-stone-900/60 flex justify-end">
              <button
                type="submit"
                disabled={submitLoading}
                className="bg-[#D4AF37] text-[#0B0A08] hover:bg-transparent border border-[#D4AF37] hover:text-[#D4AF37] disabled:opacity-40 disabled:hover:bg-[#D4AF37] disabled:hover:text-[#0B0A08] font-sans text-xs uppercase tracking-[0.2em] font-medium px-8 py-3.5 transition-all duration-300 rounded-sm cursor-pointer disabled:cursor-not-allowed min-w-[180px] text-center shadow-lg"
              >
                {submitLoading ? 'Saving Changes...' : 'Save Changes'}
              </button>
            </div>

          </form>
        </div>

        {/* Media Asset Management Sidepanel */}
        <div className="space-y-6">
          <div className="bg-[#11100D] border border-[#D4AF37]/10 p-6 rounded-sm shadow-xl space-y-5">
            <h3 className="text-xs uppercase tracking-widest text-stone-300 font-sans font-medium border-b border-stone-900 pb-2">
              MEDIA ASSET MANAGER
            </h3>
            
            {/* Primary Product Representation Showcase Window */}
            <div className="w-full space-y-2">
              <span className="block text-[10px] uppercase tracking-widest text-stone-500 font-sans">
                Primary Product Representation View
              </span>
              <div className="w-full aspect-square bg-[#0B0A08] border border-stone-900 rounded-sm overflow-hidden flex items-center justify-center relative">
                {images.length > 0 ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={images[0]}
                    alt="Jewellery primary view canvas"
                    className="w-full h-full object-cover animate-fade-in"
                  />
                ) : (
                  <div className="text-center p-4 space-y-2">
                    <span className="inline-block w-8 h-8 rounded-full bg-stone-900 border border-stone-800 text-stone-600 font-sans text-lg leading-7 select-none">
                      †
                    </span>
                    <p className="text-xs text-stone-600 font-sans tracking-wide">
                      No active media files present
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Auto Upload Custom Activation Button Widget Container */}
            <div className="pt-2">
              <ImageUpload onUploadSuccess={handleImageUploadSuccess} />
            </div>

            {/* Uploaded Gallery Thumbnails Split Block Matrix Grid */}
            {images.length > 0 && (
              <div className="space-y-3 pt-2">
                <span className="block text-[10px] uppercase tracking-widest text-stone-400 font-sans border-t border-stone-900 pt-3">
                  Uploaded Images ({images.length})
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {images.map((url, index) => (
                    <div 
                      key={index} 
                      className="group bg-[#0B0A08] border border-stone-900 rounded-sm p-1.5 flex flex-col space-y-2 transition-colors hover:border-stone-800"
                    >
                      <div className="w-full aspect-square relative overflow-hidden rounded-sm bg-stone-950">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={url}
                          alt={`Curation master matrix segment thumbnail slot ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                        {index === 0 && (
                          <div className="absolute bottom-1 left-1 bg-[#D4AF37] text-[#0B0A08] text-[8px] uppercase tracking-widest font-sans font-semibold px-1 rounded-xs">
                            Primary
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="w-full py-1 text-center font-sans text-[10px] uppercase tracking-widest bg-stone-900 hover:bg-red-950/30 text-stone-400 hover:text-red-400 border border-stone-800 hover:border-red-900/40 rounded-sm transition-all cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}