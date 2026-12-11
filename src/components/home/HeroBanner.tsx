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
  ZoomIn,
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
    badge: "SPMB TA 2027/2028 • TELAH DIBUKA",
    title: "Sistem Penerimaan Murid Baru",
    subtitle: "PG – TK – Sekolah Dasar (SD) My Dolphin Christian School",
    highlights: [
      "Biaya Pendaftaran: Rp 75.000",
      "Dana Masuk SD: Rp 2.600.000 (Termasuk Seragam, SPP 1 Bulan & Asuransi 24 Jam)",
      "SPP SD: Rp 270.000/bulan • Ekskul: Pencak Silat, Renang, Gitar & Mandarin",
    ],
    primaryCta: { label: "Daftar SPMB Sekarang", href: "/daftar" },
    secondaryCta: { label: "Alur & Persyaratan", href: "/alur-syarat" },
  },
  {
    id: 2,
    image: "/images/P3.jpg",
    imageAlt: "Happy 20th Birthday SD My Dolphin Christian School",
    badge: "MILESTONE • JULY 17TH 2026",
    title: "Happy 20th Birthday My Dolphin",
    subtitle:
      "20 Tahun Berkarya, Membentuk Karakter Kristiani & Prestasi Siswa",
    highlights: [
      "Motto Pendidikan: Let's Open Your Mind With Us",
      "Lingkungan Belajar Ramah Anak & Berbasis Teknologi",
      "Terakreditasi B • Panjang, Kota Bandar Lampung",
    ],
    primaryCta: { label: "Profil Sekolah", href: "/profil" },
    secondaryCta: { label: "Cek Status Berkas", href: "/cek-status" },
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
      className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8"
    >
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative rounded-2xl overflow-hidden shadow-lg border border-blue-900/20 bg-gradient-to-br from-[#0B1742] via-[#13286E] to-[#1B388F]"
      >
        {/* Pola Grid Latar & Pendar Cahaya Lembut */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:36px_36px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky-400/15 blur-3xl"
        />

        {/* Tombol Panah Geser Kiri & Kanan */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Slide sebelumnya"
          className="hidden sm:flex items-center justify-center h-9 w-9 rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur-xs border border-white/20 transition-all cursor-pointer absolute top-1/2 left-3 -translate-y-1/2 z-20"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Slide berikutnya"
          className="hidden sm:flex items-center justify-center h-9 w-9 rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur-xs border border-white/20 transition-all cursor-pointer absolute top-1/2 right-3 -translate-y-1/2 z-20"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
        </button>

        {/* Grid Konten Utama 2 Kolom */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center p-6 sm:p-8 lg:px-14 xl:px-16 lg:py-9">
          {/* Kolom Kiri: Bingkai Poster Vertikal Utuh */}
          <div className="lg:col-span-5 flex justify-center">
            <button
              type="button"
              onClick={() => setLightboxImage(currentSlide)}
              aria-label={`Perbesar ${currentSlide.imageAlt}`}
              className="group relative w-full max-w-[280px] sm:max-w-[310px] aspect-[3/4] rounded-xl overflow-hidden bg-slate-900/40 p-1.5 border border-white/20 shadow-[0_18px_40px_rgba(0,0,0,0.45)] cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-lg">
                <Image
                  src={currentSlide.image}
                  alt={currentSlide.imageAlt}
                  fill
                  unoptimized
                  priority
                  className="object-contain rounded-lg"
                />
              </div>

              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-slate-950/80 backdrop-blur-xs border border-white/20 px-3 py-1.5 text-[11px] font-semibold text-white shadow-md group-hover:bg-blue-600 transition-colors">
                <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Perbesar Brosur</span>
              </span>
            </button>
          </div>

          {/* Kolom Kanan: Informasi Sorotan & Aksi */}
          <div className="lg:col-span-7 text-white text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 backdrop-blur-xs px-3.5 py-1 text-xs font-bold tracking-wider text-sky-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{currentSlide.badge}</span>
            </div>

            <h1 className="mt-3.5 text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-white leading-tight">
              {currentSlide.title}
            </h1>

            <p className="mt-1.5 text-sm sm:text-base font-medium text-blue-100/85">
              {currentSlide.subtitle}
            </p>

            {/* Kotak Ringkasan Poin */}
            <ul className="mt-5 rounded-xl bg-white/[0.07] border border-white/15 backdrop-blur-xs p-4 space-y-2.5 text-left">
              {currentSlide.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                    strokeWidth={1.75}
                  />
                  <span className="text-xs sm:text-[13.5px] text-blue-50/95 leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            {/* Baris Tombol Aksi */}
            <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link
                href={currentSlide.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-[#13286E] shadow-md hover:bg-blue-50 transition-all"
              >
                <span>{currentSlide.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </Link>

              <Link
                href={currentSlide.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/25 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-all"
              >
                <span>{currentSlide.secondaryCta.label}</span>
              </Link>

              <button
                type="button"
                onClick={() => setLightboxImage(currentSlide)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-300/30 bg-sky-400/10 px-4 py-2.5 text-xs sm:text-sm font-semibold text-sky-200 hover:bg-sky-400/20 transition-all cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" strokeWidth={1.75} />
                <span>Lihat Poster Penuh</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bar Info Bawah & Indikator Slide */}
        <div className="relative z-10 bg-[#091233] border-t border-white/10 px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-blue-100/85">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <a
              href="https://www.instagram.com/mydolphinchristianschool_"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5 text-sky-300 shrink-0"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@mydolphinchristianschool_</span>
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-sky-300" strokeWidth={1.75} />
              <span>0812-7249-733 (Ms Dea)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-sky-300" strokeWidth={1.75} />
              <span>Bandar Lampung, Lampung</span>
            </span>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Pilih slide banner"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isActive = activeSlide === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSlide(index)}
                  className={
                    isActive
                      ? "inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#091233] transition-all cursor-pointer"
                      : "inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-blue-100/80 hover:bg-white/20 hover:text-white transition-all cursor-pointer"
                  }
                >
                  <span
                    className={
                      isActive
                        ? "h-1.5 w-1.5 rounded-full bg-[#13286E]"
                        : "h-1.5 w-1.5 rounded-full bg-white/40"
                    }
                  />
                  <span>{`Slide ${index + 1}`}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal Layar Penuh */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.imageAlt}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-lg h-[82vh] rounded-2xl overflow-hidden bg-slate-900 border border-white/20 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Tutup tampilan poster"
              className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/80 text-white border border-white/20 hover:bg-slate-800 transition-colors cursor-pointer"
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
      )}
    </section>
  );
}
