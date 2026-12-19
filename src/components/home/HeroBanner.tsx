"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  Phone,
  X,
} from "lucide-react";

interface HeroSlide {
  id: number;
  image: string;
  imageAlt: string;
  badge: string;
  title: string;
  subtitle: string;
  highlights: readonly string[];
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 1,
    image: "/images/P2.jpeg",
    imageAlt: "Brosur SPMB SD My Dolphin Christian School TA 2027/2028",
    badge: "SPMB TA 2027/2028 Dibuka",
    title: "Sistem Penerimaan Murid Baru",
    subtitle: "Jenjang PG, TK, dan Sekolah Dasar My Dolphin Christian School",
    highlights: [
      "Biaya Pendaftaran Rp 75.000",
      "Dana Masuk SD Rp 2.600.000 (Termasuk Seragam, SPP 1 Bulan, dan Asuransi 24 Jam)",
      "SPP SD Rp 270.000 per bulan dengan ekskul Pencak Silat, Renang, Gitar, dan Mandarin",
    ],
    primaryCta: { label: "Daftar SPMB Sekarang", href: "/spmb?tab=daftar" },
    secondaryCta: { label: "Alur & Persyaratan", href: "/spmb?tab=alur-syarat" },
  },
  {
    id: 2,
    image: "/images/P3.jpg",
    imageAlt: "Happy 20th Birthday SD My Dolphin Christian School",
    badge: "Milestone 17 Juli 2026",
    title: "Happy 20th Birthday My Dolphin",
    subtitle:
      "20 Tahun Berkarya, Membentuk Karakter Kristiani dan Prestasi Siswa",
    highlights: [
      "Motto Pendidikan: Let's Open Your Mind With Us",
      "Lingkungan belajar ramah anak dan berbasis teknologi",
      "Terakreditasi B di Kecamatan Panjang, Kota Bandar Lampung",
    ],
    primaryCta: { label: "Profil Sekolah", href: "/profil" },
    secondaryCta: { label: "Cek Status Berkas", href: "/spmb?tab=cek-status" },
  },
];

export function HeroBanner() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<HeroSlide | null>(null);

  const currentSlide = HERO_SLIDES[activeSlide];

  useEffect(() => {
    if (isPaused || lightboxImage !== null) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused, lightboxImage]);

  useEffect(() => {
    if (!lightboxImage) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxImage(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxImage]);

  const handlePrev = () => {
    setActiveSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="beranda"
      className="mx-auto max-w-[1380px] px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8"
    >
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative overflow-hidden rounded-2xl border border-[#1E3A8A]/25 bg-gradient-to-br from-[#0F1E4A] via-[#152963] to-[#1C357C] shadow-[0_1px_3px_rgba(16,31,77,0.12),0_20px_48px_-24px_rgba(16,31,77,0.42)]"
      >
        {/* Tombol Panah Geser Kiri & Kanan */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Slide sebelumnya"
          className="absolute top-1/2 left-3 z-20 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0A1436]/75 text-white transition-[background-color,transform] duration-150 ease-out hover:scale-105 hover:bg-[#0A1436]/95 active:scale-95 sm:flex"
        >
          <ChevronLeft className="h-4.5 w-4.5" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Slide berikutnya"
          className="absolute top-1/2 right-3 z-20 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0A1436]/75 text-white transition-[background-color,transform] duration-150 ease-out hover:scale-105 hover:bg-[#0A1436]/95 active:scale-95 sm:flex"
        >
          <ChevronRight className="h-4.5 w-4.5" strokeWidth={1.75} />
        </button>

        {/* Grid Konten Utama 2 Kolom */}
        <div
          key={currentSlide.id}
          className="animate-fade-soft relative z-10 grid grid-cols-1 items-center gap-7 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-10 xl:px-16"
        >
          {/* Kolom Kiri: Bingkai Poster Vertikal Utuh */}
          <div className="flex justify-center lg:col-span-5">
            <button
              type="button"
              onClick={() => setLightboxImage(currentSlide)}
              aria-label={`Perbesar ${currentSlide.imageAlt}`}
              className="group relative aspect-[3/4] w-full max-w-[280px] cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-[#0A1436]/65 p-1.5 shadow-[0_14px_32px_-12px_rgba(6,12,34,0.5)] transition-transform duration-200 ease-out hover:scale-[1.015] active:scale-[0.99] sm:max-w-[310px]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-lg">
                <Image
                  src={currentSlide.image}
                  alt={currentSlide.imageAlt}
                  fill
                  unoptimized
                  priority
                  className="rounded-lg object-contain"
                />
              </div>

              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0A1436]/90 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm transition-colors duration-150 group-hover:bg-[#1B347A]">
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Perbesar Brosur</span>
              </span>
            </button>
          </div>

          {/* Kolom Kanan: Informasi Sorotan & Aksi */}
          <div className="text-center text-white lg:col-span-7 lg:text-left">
            <span className="inline-flex items-center rounded-md border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-blue-100">
              {currentSlide.badge}
            </span>

            <h1 className="mt-4 text-2xl leading-tight font-extrabold tracking-tight text-white sm:text-3xl lg:text-[36px]">
              {currentSlide.title}
            </h1>

            <p className="mt-2 text-sm font-medium text-blue-100/85 sm:text-base">
              {currentSlide.subtitle}
            </p>

            {/* Kotak Ringkasan Poin */}
            <ul className="mt-6 space-y-2.5 rounded-xl border border-white/12 bg-white/[0.06] p-4 text-left sm:p-5">
              {currentSlide.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-200"
                    strokeWidth={1.85}
                  />
                  <span className="text-xs leading-relaxed text-blue-50/95 sm:text-[13.5px]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            {/* Baris Tombol Aksi */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                href={currentSlide.primaryCta.href}
                className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-[#132559] shadow-[0_1px_2px_rgba(10,20,54,0.2)] transition-[background-color,transform] duration-150 ease-out hover:bg-blue-50 active:scale-[0.98]"
              >
                <span>{currentSlide.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>

              <Link
                href={currentSlide.secondaryCta.href}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-white/18 active:scale-[0.98]"
              >
                <span>{currentSlide.secondaryCta.label}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bar Info Bawah */}
        <div className="relative z-10 border-t border-white/10 bg-[#0B173B]/95 px-5 py-3.5 text-xs text-blue-100/85 sm:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center">
            <a
              href="https://www.instagram.com/mydolphinchristianschool_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-blue-100 transition-colors hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 shrink-0 text-blue-200"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@mydolphinchristianschool_</span>
            </a>
            <span className="inline-flex items-center gap-1.5 font-medium text-blue-100">
              <Phone
                className="h-3.5 w-3.5 text-blue-200"
                strokeWidth={1.75}
              />
              <span>0812-7249-733 (Ms Dea)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-blue-100">
              <MapPin
                className="h-3.5 w-3.5 text-blue-200"
                strokeWidth={1.75}
              />
              <span>Bandar Lampung, Lampung</span>
            </span>
          </div>
        </div>
      </div>

      {/* Lightbox Modal Layar Penuh */}
      {lightboxImage ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.imageAlt}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08102B]/90 p-4 sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative h-[82vh] w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#0C173B] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Tutup tampilan poster"
              className="absolute top-3 right-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0A1436]/90 text-white transition-colors hover:bg-[#152963]"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>

            <Image
              src={lightboxImage.image}
              alt={lightboxImage.imageAlt}
              fill
              unoptimized
              className="object-contain"
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
