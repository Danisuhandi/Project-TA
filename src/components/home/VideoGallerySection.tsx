"use client";

import Image from "next/image";
import { Clock, ExternalLink, Film, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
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
  YouTube: "border-red-200 bg-red-50 text-red-700",
  Instagram: "border-pink-200 bg-pink-50 text-pink-700",
  Facebook: "border-sky-200 bg-sky-50 text-sky-700",
  TikTok: "border-zinc-200 bg-zinc-100 text-zinc-800",
};

export function VideoGallerySection() {
  return (
    <section
      id="galeri-video"
      className="w-full scroll-mt-24 bg-[#FAFAFB] pb-14 sm:pb-16"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <ScrollReveal variant="fade-up" delay={0}>
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h2 className="text-xl font-extrabold tracking-tight text-zinc-950 sm:text-2xl">
              Galeri Video Sekolah
            </h2>
            <p className="text-xs font-medium text-zinc-500 sm:text-sm">
              YouTube, Instagram, TikTok, dan Facebook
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
              <Card
                variant="interactive"
                className="group flex h-full flex-col overflow-hidden"
              >
                {/* Area Cover / Thumbnail Atas */}
                <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#0F1E4A] via-[#152963] to-[#1C357C]">
                  {video.thumbnailUrl ? (
                    <>
                      <Image
                        src={video.thumbnailUrl}
                        alt={video.title}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[#0B173B]/30" />
                    </>
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0F1E4A] via-[#152963] to-[#1C357C]" />
                  )}

                  {/* Badge Kategori (Kiri Atas) */}
                  <span className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#0B173B]/85 px-2.5 py-1 text-[11px] font-medium text-blue-50">
                    <Film className="h-3 w-3" strokeWidth={1.75} />
                    <span>{video.category}</span>
                  </span>

                  {/* Badge Durasi (Kanan Atas) */}
                  <span className="pointer-events-none absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#0B173B]/85 px-2.5 py-1 text-[11px] font-medium text-blue-50 tabular-nums">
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
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white shadow-sm transition-[transform,background-color,color] duration-200 ease-out group-hover:scale-110 group-hover:bg-white group-hover:text-[#14275E]">
                      <Play
                        className="h-5 w-5 fill-current pl-0.5"
                        strokeWidth={1.75}
                      />
                    </div>
                    {!video.thumbnailUrl ? (
                      <span className="text-xs font-medium text-blue-100/80">
                        Video {video.platform}
                      </span>
                    ) : null}
                  </a>
                </div>

                {/* Area Judul Tengah */}
                <div className="flex flex-1 flex-col justify-between bg-white p-5">
                  <h3 className="line-clamp-2 text-sm leading-snug font-bold text-zinc-950 transition-colors group-hover:text-zinc-700 sm:text-[15px]">
                    {video.title}
                  </h3>
                </div>

                {/* Bar Footer Bawah Kartu */}
                <div className="flex items-center justify-between gap-2 border-t border-zinc-100 bg-zinc-50/50 px-5 py-3.5">
                  <Badge
                    variant="outline"
                    className={PLATFORM_BADGE_CLASS[video.platform]}
                  >
                    {video.platform}
                  </Badge>

                  <a
                    href={video.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-600 transition-colors hover:text-zinc-950"
                  >
                    <span>Buka di {video.platform}</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
