"use client";

import type { ReactNode } from "react";
import { MEDIA_ASSETS } from "@/lib/media-assets";

interface AdminPageBannerProps {
  title: string;
  subtitle: string;
  actions?: ReactNode;
  stats?: ReactNode;
}

export function AdminPageBanner({
  title,
  subtitle,
  actions,
  stats,
}: AdminPageBannerProps) {
  const banner = (
    <section
      className={`relative isolate flex min-h-24 items-center justify-between gap-4 overflow-hidden rounded-2xl bg-[#003696] px-6 py-5 text-white shadow-xs max-sm:min-h-0 max-sm:flex-wrap max-sm:gap-3 max-sm:px-5 max-sm:py-4 ${
        stats ? "pb-14 sm:pb-16" : ""
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={MEDIA_ASSETS.hero.visualSiswaSpmb}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-25 select-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#002875]/95 via-[#003696]/85 to-[#003696]/65"
      />

      <div className="min-w-0">
        <h1 className="truncate text-lg leading-tight font-bold tracking-tight sm:text-xl">
          {title}
        </h1>
        <p className="mt-1 line-clamp-1 text-xs text-blue-100/90 sm:text-sm">
          {subtitle}
        </p>
      </div>

      {actions ? (
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      ) : null}
    </section>
  );

  if (!stats) return banner;

  return (
    <div className="relative">
      {banner}
      <div className="relative z-10 -mt-9 px-2 sm:-mt-10 sm:px-4">{stats}</div>
    </div>
  );
}
