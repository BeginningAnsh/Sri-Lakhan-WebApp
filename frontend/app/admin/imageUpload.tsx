'use client';

import { useState, ChangeEvent, useRef } from 'react';
import { apiPost } from '@/lib/api';

interface ImageUploadProps {
  onUploadSuccess: (url: string) => void;
}

interface UploadResponse {
  success: boolean;
  data: {
    url: string;
  };
}

export default function ImageUpload({ onUploadSuccess }: ImageUploadProps) {
  const [uploading, setUploading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleButtonClick = () => {
    if (!uploading && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setError('');
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    setUploading(true);

    try {
      // Process all selected image files sequentially to accommodate multi-image workflows cleanly
      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        const formData = new FormData();
        formData.append('image', file);

        // Utilizing the configured fetch client service architecture
        const response = await apiPost<UploadResponse>('/upload', formData);

        if (response && response.success && response.data?.url) {
          onUploadSuccess(response.data.url);
        } else {
          setError('Upload failed');
          break; // Halt execution if an error occurs to maintain structural consistency
        }
      }
    } catch (err) {
      setError('Upload failed');
    } finally {
      setUploading(false);
      // Reset file input element explicitly to permit identical consecutive uploads if necessary
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="w-full bg-[#11100D] border border-[#D4AF37]/10 p-6 rounded-sm shadow-xl font-serif text-stone-100">
      <p className="text-[10px] tracking-[0.3em] text-[#D4AF37] font-sans uppercase mb-3">
        Media Asset Manager
      </p>
      
      <div className="space-y-4">
        {/* Hidden File Input Frame Triggered Imperatively via Ref Hook */}
        <input
          id="luxury-file-input"
          type="file"
          accept="image/*"
          multiple
          ref={fileInputRef}
          onChange={handleFileChange}
          disabled={uploading}
          className="hidden"
        />

        {/* Unified Luxury Operational Trigger Button */}
        <button
          type="button"
          onClick={handleButtonClick}
          disabled={uploading}
          className="w-full h-12 flex items-center justify-center bg-transparent border border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0A08] disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-[#D4AF37] font-sans text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 rounded-sm cursor-pointer disabled:cursor-not-allowed shadow-md hover:shadow-[#D4AF37]/10"
        >
          {uploading ? (
            <div className="flex items-center space-x-2">
              <svg className="animate-spin h-4 w-4 text-[#D4AF37] group-disabled:text-stone-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Uploading...</span>
            </div>
          ) : (
            'Add Images'
          )}
        </button>

        {/* Error Status Notification Message Panel */}
        {error && (
          <p className="text-xs text-red-400 font-sans tracking-wide pt-1">
            ✕ {error}
          </p>
        )}
      </div>
    </div>
  );
}