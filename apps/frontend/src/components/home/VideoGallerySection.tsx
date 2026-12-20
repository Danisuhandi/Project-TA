"use client";

import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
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
    title: "Profil & Lingkungan Belajar SD My Dolphin",
    category: "Profil Sekolah",
    duration: "4 Menit",
    platform: "YouTube",
    videoUrl: "https://www.youtube.com",
  },
  {
    id: "video-2",
    title: "Panduan Pendaftaran Online SPMB 2027",
    category: "Panduan SPMB",
    duration: "3 Menit",
    platform: "Instagram",
    videoUrl: "https://www.instagram.com/mydolphinchristianschool_",
  },
  {
    id: "video-3",
    title: "Kegiatan Belajar, Seni & Ibadah Pagi Siswa",
    category: "Kegiatan Siswa",
    duration: "4 Menit",
    platform: "Facebook",
    videoUrl: "https://www.facebook.com",
  },
];

export function VideoGallerySection() {
  return (
    <section
      id="galeri-video"
      className="w-full scroll-mt-24 bg-[#F5F7FB] pb-10 sm:pb-16"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up" delay={0}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#003696] uppercase">
                Dokumentasi
              </p>
              <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Galeri Video Sekolah
              </h2>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {SCHOOL_VIDEOS.map((video, index) => (
            <ScrollReveal
              key={video.id}
              variant="fade-up"
              delay={index * 90}
              className="h-full"
            >
              <a
                href={video.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_28px_-14px_rgba(0,54,150,0.14)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-[#003696] to-[#0B52C8]">
                  {video.thumbnailUrl ? (
                    <>
                      <Image
                        src={video.thumbnailUrl}
                        alt={video.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[#002875]/35" />
                    </>
                  ) : null}

                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#003696] shadow-md transition-transform duration-200 group-hover:scale-110">
                      <Play
                        className="h-5 w-5 fill-current pl-0.5"
                        strokeWidth={1.75}
                      />
                    </div>
                    <span className="text-xs font-medium text-sky-100">
                      {video.category} • {video.duration}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <h3 className="line-clamp-2 text-sm leading-snug font-bold text-slate-900 transition-colors group-hover:text-[#003696] sm:text-[15px]">
                    {video.title}
                  </h3>

                  <div className="mt-4 flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span>{video.platform}</span>
                    <span className="inline-flex items-center gap-1 text-[#003696]">
                      <span>Tonton</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                  </div>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
