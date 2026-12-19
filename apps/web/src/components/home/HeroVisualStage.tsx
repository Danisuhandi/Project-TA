"use client";

import type { TouchEvent } from "react";
import Image from "next/image";
import { HERO_SLIDES } from "./data/hero-slides";

const EXTENDED_SLIDES = [...HERO_SLIDES, HERO_SLIDES[0]];

interface HeroVisualStageProps {
  trackIndex: number;
  activeDot: number;
  isTransitionEnabled: boolean;
  onTransitionEnd: () => void;
  onSelectDot: (index: number) => void;
  onTouchStart: (event: TouchEvent<HTMLDivElement>) => void;
  onTouchEnd: (event: TouchEvent<HTMLDivElement>) => void;
}

export function HeroVisualStage({
  trackIndex,
  activeDot,
  isTransitionEnabled,
  onTransitionEnd,
  onSelectDot,
  onTouchStart,
  onTouchEnd,
}: HeroVisualStageProps) {
  return (
    <div
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative w-full lg:col-span-7"
    >
      {/* Stage Foto Siswa SD & TK + Gedung Sekolah — Bergeser Halus Seamless */}
      <div className="hero-visual-mask relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-auto lg:h-[600px] xl:h-[640px]">
        <div
          onTransitionEnd={onTransitionEnd}
          style={{ transform: `translate3d(-${trackIndex * 100}%, 0, 0)` }}
          className={`flex h-full w-full will-change-transform ${
            isTransitionEnabled
              ? "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              : "transition-none"
          }`}
        >
          {EXTENDED_SLIDES.map((slide, index) => (
            <div
              key={`${slide.id}-${index}`}
              className="relative h-full w-full shrink-0"
            >
              <Image
                src={slide.visualImage}
                alt={slide.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                unoptimized
                priority={index === 0}
                className="object-cover object-top lg:object-[36%_center]"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Indikator Titik Carousel (Tengah di Mobile, Kiri Bawah di Desktop) */}
      <div
        role="tablist"
        aria-label="Indikator posisi gambar"
        className="absolute bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 sm:bottom-5 lg:bottom-9 lg:left-10 lg:translate-x-0"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeDot;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Gambar ${index + 1}`}
              onClick={() => onSelectDot(index)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                isActive
                  ? "w-7 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.3)]"
                  : "w-2 bg-white/45 hover:bg-white/75"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
