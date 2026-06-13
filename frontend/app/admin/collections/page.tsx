"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiGet, apiDelete } from "@/lib/api";

interface CollectionRow {
  _id: string;
  title?: string;
  name?: string;
  slug: string;
  description: string;
  image: string;
}

interface ApiResponse {
  success: boolean;
  data: CollectionRow[];
}

export default function AdminCollectionsPage() {
  const router = useRouter();
  const [collections, setCollections] = useState<CollectionRow[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const PERMANENT_SLUGS = [
    "bridal-collection",
    "gold-jewellery",
    "diamond-collection",
    "silver-collection"
  ];

  const fetchCollectionsData = async () => {
    try {
      setLoading(true);
      setError("");
      const response = (await apiGet("/collections")) as ApiResponse;
      if (response && response.success) {
        setCollections(response.data);
      } else {
        setError("Failed to load collections repository from showroom server logs.");
      }
    } catch (err) {
      setError("An operational malfunction occurred while fetching collections indices.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollectionsData();
  }, []);

  const handleDeleteClick = async (id: string, slug: string) => {
    if (PERMANENT_SLUGS.includes(slug)) return;
    
    if (confirm("Are you absolutely sure you want to permanently purge this custom collection configuration?")) {
      try {
        const response = await apiDelete(`/collections/${id}`);
        if (response && (response as any).success) {
          fetchCollectionsData();
        } else {
          alert((response as any)?.message || "Failed to finalize structural record deletion request.");
        }
      } catch (err: any) {
        alert(err?.message || "Internal network mismatch encountered during transaction process flow.");
      }
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#0B0A08] p-6 text-[#C4B5A3]">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Top Operational Breadcrumb Action Alignment Context Hub */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-[#D4AF37]/10 pb-6 gap-4">
          <div>
            <span className="text-[10px] tracking-[0.25em] text-[#D4AF37] uppercase font-mono block mb-1">
              Showroom Control Matrix
            </span>
            <h1 className="font-serif text-3xl font-light tracking-wide text-white">
              Manage Collections
            </h1>
          </div>
          <button
            onClick={() => router.push("/admin/collections/create")}
            className="bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-black text-xs font-semibold tracking-widest uppercase px-5 py-3 transition-all duration-500 rounded-[2px]"
          >
            Create New Collection
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-950/30 border border-red-800/40 text-red-400 text-xs tracking-wider rounded-[2px]">
            {error}
          </div>
        )}

        {/* Core Multi-Platform Layout Block Wrapper Grid Framework */}
        {loading ? (
          <div className="py-24 text-center font-mono text-xs uppercase tracking-widest text-[#D4AF37] animate-pulse">
            Syncing collection index repositories...
          </div>
        ) : collections.length === 0 ? (
          <div className="border border-dashed border-[#AA7C11]/20 p-12 text-center text-sm font-light">
            No system or custom storefront collections registered inside standard storage clusters.
          </div>
        ) : (
          <>
            {/* Desktop View Table Interface layout */}
            <div className="hidden md:block bg-[#11100D] border border-[#AA7C11]/20 rounded-[2px] overflow-hidden shadow-2xl">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#AA7C11]/20 bg-[#161512] font-mono text-xs tracking-widest uppercase text-[#A69076]">
                    <th className="p-4 w-24">Image</th>
                    <th className="p-4">Title / Name</th>
                    <th className="p-4">Slug Tracker</th>
                    <th className="p-4 max-w-xs">Description Context</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#AA7C11]/10 font-sans font-light text-stone-200">
                  {collections.map((item) => {
                    const isPermanent = PERMANENT_SLUGS.includes(item.slug);
                    const parsedTitle = item.title || item.name || "Untitled";

                    return (
                      <tr key={item._id} className="hover:bg-[#141310] transition-colors duration-300">
                        <td className="p-4">
                          <div className="relative w-16 h-16 border border-[#AA7C11]/10 bg-[#0B0A08]">
                            <img src={item.image} alt={parsedTitle} className="w-full h-full object-cover" />
                          </div>
                        </td>
                        <td className="p-4 font-serif text-base tracking-wide text-white font-medium">
                          {parsedTitle}
                        </td>
                        <td className="p-4 font-mono text-xs text-[#A69076]">{item.slug}</td>
                        <td className="p-4 max-w-xs text-xs text-stone-400 line-clamp-2 mt-4 ml-4">
                          {item.description}
                        </td>
                        <td className="p-4 text-right">
                          <div className="inline-flex items-center gap-3">
                            <button
                              onClick={() => router.push(`/admin/collections/edit/${item._id}`)}
                              className="text-xs uppercase font-semibold tracking-widest text-[#D4AF37] hover:text-white transition-colors"
                            >
                              Edit
                            </button>
                            
                            {isPermanent ? (
                              <span className="text-[10px] uppercase font-mono tracking-wider px-2.5 py-1.5 bg-stone-900 border border-stone-800 text-stone-500 rounded-[2px] cursor-not-allowed select-none">
                                System Collection
                              </span>
                            ) : (
                              <button
                                onClick={() => handleDeleteClick(item._id, item.slug)}
                                className="text-xs uppercase font-semibold tracking-widest text-red-400 hover:text-red-300 transition-colors"
                              >
                                Delete
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile View Card Stack Interface layout */}
            <div className="md:hidden space-y-4">
              {collections.map((item) => {
                const isPermanent = PERMANENT_SLUGS.includes(item.slug);
                const parsedTitle = item.title || item.name || "Untitled";

                return (
                  <div key={item._id} className="bg-[#11100D] border border-[#AA7C11]/20 p-4 rounded-[2px] space-y-4 shadow-xl">
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-16 border border-[#AA7C11]/10 bg-[#0B0A08] flex-shrink-0">
                        <img src={item.image} alt={parsedTitle} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h2 className="font-serif text-lg text-white font-light tracking-wide">{parsedTitle}</h2>
                        <span className="block font-mono text-[11px] text-[#A69076]">{item.slug}</span>
                      </div>
                    </div>
                    <p className="text-xs text-stone-400 font-light leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                    <div className="pt-2 border-t border-[#AA7C11]/10 flex items-center justify-between">
                      <button
                        onClick={() => router.push(`/admin/collections/edit/${item._id}`)}
                        className="text-xs uppercase font-semibold tracking-widest text-[#D4AF37] py-1"
                      >
                        Edit Collection
                      </button>

                      {isPermanent ? (
                        <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-1 bg-stone-900 border border-stone-800 text-stone-500 rounded-[2px]">
                          System Collection
                        </span>
                      ) : (
                        <button
                          onClick={() => handleDeleteClick(item._id, item.slug)}
                          className="text-xs uppercase font-semibold tracking-widest text-red-400 py-1"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}