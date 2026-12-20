"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { MEDIA_ASSETS } from "@/lib/media-assets";
import type { AnnouncementItem } from "./data/announcements-data";

interface AnnouncementCardProps {
  item: AnnouncementItem;
  index: number;
  onSelect: (item: AnnouncementItem) => void;
}

export function AnnouncementCard({
  item,
  index,
  onSelect,
}: AnnouncementCardProps) {
  return (
    <ScrollReveal variant="fade-up" delay={index * 90} className="h-full">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(item)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(item);
          }
        }}
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_28px_-14px_rgba(0,54,150,0.14)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#003696]/30 focus-visible:outline-none"
      >
        <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#EEF3FC] p-4">
          {item.posterUrl ? (
            <>
              <Image
                src={item.posterUrl}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="scale-110 object-cover opacity-20 blur-md"
              />
              <div className="relative z-10 aspect-[3/4] h-full overflow-hidden rounded-lg bg-white shadow-md">
                <Image
                  src={item.posterUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 60vw, 200px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </>
          ) : (
            <div className="relative z-10 flex aspect-[3/4] h-full flex-col justify-between overflow-hidden rounded-lg bg-white p-3 shadow-sm transition-transform duration-500 group-hover:scale-105">
              <div className="flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
                <Image
                  src={MEDIA_ASSETS.brand.logo}
                  alt="Logo SD My Dolphin"
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0 object-contain"
                />
                <span className="truncate text-[8px] font-bold tracking-wide text-slate-900 uppercase">
                  SD My Dolphin
                </span>
              </div>

              <div className="my-auto px-0.5 py-1.5 text-center">
                <p className="text-[8px] font-bold tracking-wider text-[#003696] uppercase">
                  {item.category}
                </p>
                <p className="mt-1 line-clamp-3 text-[9px] leading-snug font-bold text-slate-900">
                  {item.title}
                </p>
              </div>

              <div className="space-y-1">
                <div className="h-1 w-full rounded-full bg-[#003696]" />
                <p className="text-center text-[7px] font-medium text-slate-400 tabular-nums">
                  {item.date}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <p className="text-xs font-semibold text-[#003696] tabular-nums">
              {item.category} • {item.date}
            </p>

            <h3 className="mt-2 line-clamp-2 text-sm leading-snug font-bold text-slate-900 transition-colors group-hover:text-[#003696] sm:text-[15px]">
              {item.title}
            </h3>
          </div>

          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#003696]">
            <span>Baca Selengkapnya</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </span>
        </div>
      </div>
    </ScrollReveal>
  );
}
