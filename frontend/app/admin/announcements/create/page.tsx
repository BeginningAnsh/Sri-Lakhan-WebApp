"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { apiPost } from "@/lib/api";
import ImageUpload from "@/app/admin/imageUpload";
   
interface AdminFormPostResponse {
  success: boolean;
  message?: string;
  data?: any;
}

export default function CreateAnnouncementPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [image, setImage] = useState("");
  const [displayOrder, setDisplayOrder] = useState<number>(0);
  const [active, setActive] = useState<boolean>(true);
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    if (!image) {
      setError("Please select and upload a dynamic campaign banner image.");
      setLoading(false);
      return;
    }

    try {
      const payload = {
        title: title.trim(),
        message: message.trim(),
        image,
        displayOrder,
        active,
      };

      const response = (await apiPost("/announcements", payload)) as AdminFormPostResponse;

      if (response && response.success) {
        setSuccess(true);
        // Reset states
        setTitle("");
        setMessage("");
        setImage("");
        setDisplayOrder(0);
        setActive(true);
        
        // Soft redirect to announcements control table view
        router.push("/admin/announcements");
      } else {
        setError(response?.message || "Failed to finalize announcement configuration payload.");
      }
    } catch (err: any) {
      setError(err?.message || "An unexpected error occurred during campaign creation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#0B0A08] p-6 text-[#C4B5A3] flex items-center justify-center">
      <div className="w-full max-w-2xl bg-[#11100D] border border-[#AA7C11]/30 p-8 rounded-[2px] shadow-2xl">
        <h1 className="font-serif text-2xl tracking-wider text-[#D4AF37] uppercase mb-6 pb-2 border-b border-[#D4AF37]/10">
          Create Announcement Campaign
        </h1>

        {success && (
          <div className="mb-4 text-xs text-green-400 bg-green-950/30 border border-green-800 p-3 tracking-wide">
            Campaign compiled and synced successfully!
          </div>
        )}

        {error && (
          <div className="mb-4 text-xs text-red-400 bg-red-950/30 border border-red-800 p-3 tracking-wide">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#A69076] mb-2 font-medium">Campaign Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full bg-[#0B0A08] border border-[#AA7C11]/20 focus:border-[#D4AF37] px-4 py-3 text-sm text-white outline-none transition-colors"
              placeholder="e.g., Wedding Season Collection"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest text-[#A69076] mb-2 font-medium">Campaign Description / Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows={4}
              className="w-full bg-[#0B0A08] border border-[#AA7C11]/20 focus:border-[#D4AF37] px-4 py-3 text-sm text-white outline-none transition-colors resize-none"
              placeholder="Provide a description of this seasonal highlight..."
            />
          </div>

          {/* Dynamic Unified Media Asset Framework Layer integration */}
          <div>
            <label className="block text-xs uppercase tracking-widest text-[#A69076] mb-2 font-medium">Banner Upload</label>
            {image ? (
              <div className="relative w-full h-40 border border-[#D4AF37]/40 bg-[#0B0A08] mb-3 flex items-center justify-center group overflow-hidden">
                <img src={image} alt="Preview" className="w-full h-full object-cover opacity-80" />
                <button
                  type="button"
                  onClick={() => setImage("")}
                  className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs uppercase text-[#D4AF37] tracking-widest font-medium"
                >
                  Remove Asset &times;
                </button>
              </div>
            ) : (
              <div className="border border-dashed border-[#AA7C11]/30 p-4 bg-[#0B0A08] rounded-[2px]">
                <ImageUpload onUploadSuccess={(url) => setImage(url)} />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-[#A69076] mb-2 font-medium">Display Order Priority</label>
              <input
                type="number"
                value={displayOrder}
                onChange={(e) => setDisplayOrder(parseInt(e.target.value) || 0)}
                min={0}
                className="w-full bg-[#0B0A08] border border-[#AA7C11]/20 focus:border-[#D4AF37] px-4 py-3 text-sm text-white outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-[#A69076] mb-2 font-medium">Visibility Toggle</label>
              <div className="flex items-center h-12">
                <input
                  type="checkbox"
                  id="active"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="w-4 h-4 accent-[#D4AF37] cursor-pointer"
                />
                <label htmlFor="active" className="ml-3 text-xs tracking-wider uppercase text-white select-none cursor-pointer">
                  Mark Campaign as Active
                </label>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-transparent border border-[#D4AF37] text-[#D4AF37] py-3 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#D4AF37] hover:text-black hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] disabled:border-stone-700 disabled:text-stone-600 disabled:hover:bg-transparent transition-all duration-500 rounded-[2px]"
          >
            {loading ? "SAVING CONFIGURATION..." : "CREATE ANNOUNCEMENT"}
          </button>
        </form>
      </div>
    </div>
  );
}