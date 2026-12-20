"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X } from "lucide-react";

interface ImageLightboxProps {
  src: string;
  alt: string;
  caption?: string;
  onClose: () => void;
}

export function ImageLightbox({
  src,
  alt,
  caption,
  onClose,
}: ImageLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#08102B]/90 p-4 sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0C173B] shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup tampilan gambar"
          className="absolute top-3 right-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0A1436]/90 text-white transition-colors hover:bg-[#152963]"
        >
          <X className="h-5 w-5" strokeWidth={1.75} />
        </button>

        <div className="relative flex-1">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 95vw, 672px"
            className="object-contain p-2"
          />
        </div>

        {caption ? (
          <div className="border-t border-white/10 bg-[#08102B]/90 px-4 py-3 text-center text-xs font-medium text-blue-100">
            {caption}
          </div>
        ) : null}
      </div>
    </div>
  );
}
