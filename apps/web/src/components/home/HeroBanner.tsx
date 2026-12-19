"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MapPin, Phone, ShieldCheck } from "lucide-react";
import { InstagramIcon } from "@/components/shared/InstagramIcon";
import { HERO_SLIDES } from "./data/hero-slides";
import { HeroVisualStage } from "./HeroVisualStage";
import { HeroContentPanel } from "./HeroContentPanel";

export function HeroBanner() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const touchStartXRef = useRef<number | null>(null);

  const slideCount = HERO_SLIDES.length;
  const activeDot = trackIndex % slideCount;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIsTransitionEnabled(true);
      setTrackIndex((prev) => (prev >= slideCount ? 1 : prev + 1));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [slideCount]);

  const handleTransitionEnd = useCallback(() => {
    if (trackIndex === slideCount) {
      setIsTransitionEnabled(false);
      setTrackIndex(0);
    }
  }, [trackIndex, slideCount]);

  const handleSelectDot = useCallback((index: number) => {
    setIsTransitionEnabled(true);
    setTrackIndex(index);
  }, []);

  const handleTouchStart = useCallback(
    (event: React.TouchEvent<HTMLDivElement>) => {
      touchStartXRef.current = event.touches[0]?.clientX ?? null;
    },
    []
  );

  const handleTouchEnd = useCallback(
    (event: React.TouchEvent<HTMLDivElement>) => {
      const startX = touchStartXRef.current;
      const endX = event.changedTouches[0]?.clientX ?? null;
      touchStartXRef.current = null;
      if (startX === null || endX === null) return;

      const delta = startX - endX;
      if (Math.abs(delta) > 40) {
        setIsTransitionEnabled(true);
        if (delta > 0) {
          setTrackIndex((prev) => (prev >= slideCount ? 1 : prev + 1));
        } else {
          setTrackIndex((prev) => (prev <= 0 ? slideCount - 1 : prev - 1));
        }
      }
    },
    [slideCount]
  );

  return (
    <section id="beranda" className="relative w-full">
      {/* Kanvas Utama Hero: Flat Royal Blue (#003696) Menyatu Rata dengan Foto Gedung */}
      <div className="relative w-full overflow-hidden bg-[#003696]">
        {/* Grid Utama: Kiri Visual Siswa SD & TK + Gedung, Kanan Tipografi & CTA */}
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center pt-16 sm:pt-20 lg:grid-cols-12 lg:pt-0">
          <HeroVisualStage
            trackIndex={trackIndex}
            activeDot={activeDot}
            isTransitionEnabled={isTransitionEnabled}
            onTransitionEnd={handleTransitionEnd}
            onSelectDot={handleSelectDot}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          />

          <HeroContentPanel />
        </div>
      </div>

      {/* Bar Info Ringkas di Bawah Hero (Rapi Bertumpuk di Mobile, Sejajar di Desktop) */}
      <div className="relative z-30 mx-auto -mt-3 max-w-[1320px] px-4 sm:-mt-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2.5 rounded-2xl bg-white px-4 py-3.5 text-xs text-slate-700 shadow-[0_14px_34px_-14px_rgba(0,54,150,0.16)] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-x-6 sm:px-6">
          <div className="flex items-center gap-2 font-semibold text-[#003696]">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-[#003696]"
              strokeWidth={2}
            />
            <span>Sekolah Ramah Anak • Kurikulum Merdeka</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-2.5 sm:gap-x-6 sm:border-0 sm:pt-0">
            <a
              href="https://www.instagram.com/mydolphinchristianschool_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-[#003696]"
            >
              <InstagramIcon className="h-3.5 w-3.5 shrink-0 text-[#003696]" />
              <span>@mydolphinchristianschool_</span>
            </a>
            <a
              href="tel:08127249733"
              className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition-colors hover:text-[#003696]"
            >
              <Phone
                className="h-3.5 w-3.5 shrink-0 text-[#003696]"
                strokeWidth={1.85}
              />
              <span>0812-7249-733 (Ms Dea)</span>
            </a>
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-[#003696]"
                strokeWidth={1.85}
              />
              <span>Bandar Lampung</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
