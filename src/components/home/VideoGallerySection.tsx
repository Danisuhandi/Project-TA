"use client";

import Image from "next/image";
import { Clock, ExternalLink, Film, Play } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export type VideoPlatform = "YouTube" | "Instagram" | "Facebook" | "TikTok";

export interface SchoolVideoItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  platform: VideoPlatform;
  videoUrl: string;
  thumbnailUrl?: string;
}

export const SCHOOL_VIDEOS: SchoolVideoItem[] = [
  {
    id: "video-1",
    title: "Profil & Lingkungan Belajar SD My Dolphin Christian School",
    category: "Profil Sekolah",
    duration: "4 Menit",
    platform: "YouTube",
    videoUrl: "https://www.youtube.com",
  },
  {
    id: "video-2",
    title: "Panduan Lengkap Alur Pendaftaran Online SPMB 2027",
    category: "Panduan SPMB",
    duration: "3 Menit",
    platform: "Instagram",
    videoUrl: "https://www.instagram.com",
  },
  {
    id: "video-3",
    title: "Dokumentasi Kegiatan Belajar, Seni & Ibadah Pagi Siswa",
    category: "Dokumentasi Kegiatan",
    duration: "4 Menit",
    platform: "Facebook",
    videoUrl: "https://www.facebook.com",
  },
];

const PLATFORM_BADGE_CLASS: Record<VideoPlatform, string> = {
  YouTube: "bg-red-600 text-white",
  Instagram: "bg-pink-600 text-white",
  Facebook: "bg-blue-600 text-white",
  TikTok: "bg-slate-900 text-white",
};

export function VideoGallerySection() {
  return (
    <section
      id="galeri-video"
      className="w-full scroll-mt-24 bg-[#F4F6F9] pb-14 sm:pb-16"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <ScrollReveal variant="fade-up" delay={0}>
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Galeri Video Sekolah
            </h2>
            <p className="text-xs font-medium text-slate-500 sm:text-sm">
              YouTube, Instagram, TikTok &amp; Facebook
            </p>
          </div>
        </ScrollReveal>

        {/* Grid Kartu Video 3 Kolom */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SCHOOL_VIDEOS.map((video, index) => (
            <ScrollReveal
              key={video.id}
              variant="fade-up"
              delay={index * 100}
              className="h-full"
            >
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:border-blue-200 hover:shadow-md">
              {/* Area Cover / Thumbnail Atas */}
              <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#0F1B4C] via-[#162768] to-[#0A1236]">
                {video.thumbnailUrl ? (
                  <>
                    <Image
                      src={video.thumbnailUrl}
                      alt={video.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-slate-950/25" />
                  </>
                ) : (
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-10"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <pattern
                        id={`video-grid-${video.id}`}
                        width="36"
                        height="36"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 36 0 L 0 0 0 36"
                          fill="none"
                          stroke="white"
                          strokeWidth="0.75"
                        />
                      </pattern>
                    </defs>
                    <rect
                      width="100%"
                      height="100%"
                      fill={`url(#video-grid-${video.id})`}
                    />
                  </svg>
                )}

                {/* Badge Kategori (Kiri Atas) */}
                <span className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-md bg-slate-950/65 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                  <Film className="h-3 w-3" strokeWidth={1.75} />
                  <span>{video.category}</span>
                </span>

                {/* Badge Durasi (Kanan Atas) */}
                <span className="pointer-events-none absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded-md bg-slate-950/65 px-2.5 py-1 text-[11px] font-medium text-white tabular-nums backdrop-blur-xs">
                  <Clock className="h-3 w-3" strokeWidth={1.75} />
                  <span>{video.duration}</span>
                </span>

                {/* Tombol Play Tengah */}
                <a
                  href={video.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Putar ${video.title} di ${video.platform}`}
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2"
                >
                  <div className="flex h-11 w-12 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-white shadow-sm backdrop-blur-xs transition-all duration-300 group-hover:scale-110 group-hover:border-blue-500 group-hover:bg-blue-600">
                    <Play className="h-5 w-5 fill-white" strokeWidth={1.75} />
                  </div>
                  {!video.thumbnailUrl ? (
                    <span className="text-xs font-medium text-blue-100/75">
                      Video {video.platform}
                    </span>
                  ) : null}
                </a>
              </div>

              {/* Area Judul Tengah */}
              <div className="flex flex-1 flex-col justify-between bg-white p-5">
                <h3 className="line-clamp-2 text-sm leading-snug font-bold text-slate-900 transition-colors group-hover:text-[#1B3180] sm:text-[15px]">
                  {video.title}
                </h3>
              </div>

              {/* Bar Footer Bawah Kartu */}
              <div className="flex items-center justify-between gap-2 border-t border-slate-100 bg-white px-5 py-3.5">
                <span
                  className={`inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-semibold ${PLATFORM_BADGE_CLASS[video.platform]}`}
                >
                  {video.platform}
                </span>

                <a
                  href={video.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition-colors hover:text-[#1B3180]"
                >
                  <span>Buka di {video.platform}</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
