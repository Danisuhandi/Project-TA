"use client";

import { useEffect } from "react";
import Image from "next/image";
import {
  Building2,
  CalendarDays,
  ExternalLink,
  MapPin,
  UserRound,
  X,
} from "lucide-react";
import {
  getRankBadgeClass,
  type AchievementItem,
} from "./data/achievements-data";
import { MEDIA_ASSETS } from "@/lib/media-assets";

interface AchievementDetailModalProps {
  achievement: AchievementItem;
  onClose: () => void;
}

export function AchievementDetailModal({
  achievement,
  onClose,
}: AchievementDetailModalProps) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={achievement.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="relative border-b border-slate-200/80 bg-slate-100 p-3 sm:p-4">
          {achievement.imageUrl ? (
            <Image
              src={achievement.imageUrl}
              alt={achievement.title}
              width={1000}
              height={1250}
              unoptimized
              className="max-h-[60vh] w-full rounded-xl bg-slate-100 object-contain"
            />
          ) : (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#0D1A4B] via-[#1A2D78] to-[#11215B]">
              <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 p-2.5 shadow-md">
                  <Image
                    src={MEDIA_ASSETS.brand.logo}
                    alt="Logo SD My Dolphin Christian School"
                    width={48}
                    height={48}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="mt-3 text-xs font-extrabold tracking-widest text-amber-300 uppercase">
                  {achievement.rank}, {achievement.year}
                </p>
                <p className="mt-1 text-xs text-blue-100/80">
                  SD Swasta My Dolphin Christian School
                </p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail prestasi"
            className="absolute top-5 right-5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-white transition hover:bg-slate-900"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          <div className="mb-3 flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded-md px-2.5 py-1 text-xs font-extrabold ${getRankBadgeClass(
                achievement.rank
              )}`}
            >
              {achievement.rank}
            </span>
            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 tabular-nums">
              {achievement.year}
            </span>
            <span className="rounded-md border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#003696]">
              {achievement.category}
            </span>
          </div>

          <h3 className="text-base leading-snug font-extrabold text-slate-900 sm:text-lg">
            {achievement.title}
          </h3>

          <dl className="mt-4 divide-y divide-slate-100 text-xs sm:text-[13px]">
            <div className="flex items-start justify-between gap-4 py-2.5">
              <dt className="inline-flex shrink-0 items-center gap-2 text-slate-500">
                <UserRound className="h-4 w-4 text-[#003696]" strokeWidth={1.75} />
                <span>Peraih Prestasi</span>
              </dt>
              <dd className="text-right font-bold text-slate-900">
                {achievement.studentName}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 py-2.5">
              <dt className="inline-flex shrink-0 items-center gap-2 text-slate-500">
                <Building2 className="h-4 w-4 text-slate-400" strokeWidth={1.75} />
                <span>Penyelenggara</span>
              </dt>
              <dd className="text-right font-semibold text-slate-800">
                {achievement.organizer}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 py-2.5">
              <dt className="inline-flex shrink-0 items-center gap-2 text-slate-500">
                <MapPin className="h-4 w-4 text-emerald-600" strokeWidth={1.75} />
                <span>Tingkat</span>
              </dt>
              <dd className="text-right font-bold text-emerald-700">
                {achievement.level}
              </dd>
            </div>

            <div className="flex items-start justify-between gap-4 py-2.5">
              <dt className="inline-flex shrink-0 items-center gap-2 text-slate-500">
                <CalendarDays className="h-4 w-4 text-[#003696]" strokeWidth={1.75} />
                <span>Tahun &amp; Kategori</span>
              </dt>
              <dd className="text-right font-semibold text-zinc-900 tabular-nums">
                {achievement.year}, {achievement.category}
              </dd>
            </div>
          </dl>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <a
              href="https://www.instagram.com/mydolphinchristianschool_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#003696] hover:underline"
            >
              <span>Lihat Dokumentasi di Instagram</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-xl bg-[#003696] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#13204F]"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
