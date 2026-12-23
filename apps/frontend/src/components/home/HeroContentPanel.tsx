"use client";

import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { useSiteSettings } from "@/lib/use-site-settings";

export function HeroContentPanel() {
  const { settings } = useSiteSettings();

  const isEffectivelyOpen = settings.registrationOpen && !settings.quotaFull;

  return (
    <div className="relative z-30 flex flex-col justify-center px-4 pt-3 pb-10 text-white sm:px-8 sm:pt-4 sm:pb-12 lg:col-span-5 lg:py-24 lg:pr-10 lg:pl-4 xl:pr-14">
      {/* Eyebrow Status */}
      <div className="inline-flex w-fit items-center gap-2 text-xs font-semibold tracking-wide text-sky-100 sm:text-sm">
        <span className="relative flex h-2 w-2">
          {isEffectivelyOpen ? (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-200 opacity-80" />
          ) : null}
          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${
              isEffectivelyOpen ? "bg-white" : "bg-amber-300"
            }`}
          />
        </span>
        <span>
          SPMB TA {settings.academicYear}{" "}
          {isEffectivelyOpen
            ? "Dibuka"
            : settings.quotaFull
              ? "Kuota Penuh"
              : "Ditutup"}
        </span>
      </div>

      {/* Headline Dua-Tone Biru-Putih */}
      <h1 className="mt-3 text-[1.85rem] leading-[1.1] font-extrabold tracking-tight sm:mt-4 sm:text-4xl lg:text-[2.85rem] xl:text-[3.2rem]">
        <span className="block text-white">Sistem Penerimaan</span>
        <span className="mt-1 block text-sky-200">Murid Baru.</span>
      </h1>

      {/* Subjudul Jenjang */}
      <p className="mt-3.5 flex items-center gap-2 text-sm font-bold text-white/95 sm:mt-4 sm:text-lg lg:text-xl">
        <GraduationCap
          className="h-4.5 w-4.5 shrink-0 text-sky-200 sm:h-5 sm:w-5"
          strokeWidth={2}
        />
        <span>Jenjang PG, TK, dan Sekolah Dasar</span>
      </p>

      {/* Deskripsi Singkat */}
      <p className="mt-2.5 max-w-md text-[13px] leading-relaxed text-blue-100/90 sm:mt-3 sm:text-[15px]">
        Membentuk generasi berkarakter Kristiani, cerdas, dan ceria di{" "}
        <strong className="font-semibold text-white">
          My Dolphin Christian School
        </strong>{" "}
        Bandar Lampung.
      </p>

      {/* Satu Tombol CTA Utama: Full-Width Tap Target di Mobile, Pill Lega di Desktop */}
      <div className="mt-6 flex items-center sm:mt-8">
        <Link
          href={
            isEffectivelyOpen ? "/spmb?tab=daftar" : "/spmb?tab=alur-syarat"
          }
          className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-bold whitespace-nowrap text-[#003696] shadow-[0_12px_30px_-8px_rgba(0,22,68,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-50 active:scale-[0.98] sm:w-auto sm:px-8"
        >
          <ArrowRight
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
            strokeWidth={2.25}
          />
          <span>
            {isEffectivelyOpen
              ? "Daftar SPMB Sekarang"
              : "Lihat Alur & Syarat"}
          </span>
        </Link>
      </div>
    </div>
  );
}
