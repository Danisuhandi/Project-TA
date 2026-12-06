"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bot,
  CalendarDays,
  Camera,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  MapPin,
  MessageSquareText,
  School,
} from "lucide-react";

const TOTAL_SLIDES = 3;

export function HeroBanner() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % TOTAL_SLIDES);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % TOTAL_SLIDES);
  };

  return (
    <section
      id="beranda"
      className="mx-auto max-w-[1140px] px-4 pt-7 pb-5 sm:px-6"
    >
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-md"
      >
        {/* Area Konten Slide */}
        <div className="relative min-h-[370px] overflow-hidden bg-white sm:min-h-[350px]">
          {/* Aksen Lengkung Biru & Kuning Emas Sisi Kiri */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 400"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 left-0 h-full w-24 sm:w-40"
          >
            <path
              d="M0,0 L120,0 C45,120 45,280 120,400 L0,400 Z"
              fill="#1B3180"
              opacity="0.12"
            />
            <path
              d="M0,0 L65,0 C15,130 15,270 65,400 L0,400 Z"
              fill="#F59E0B"
              opacity="0.22"
            />
          </svg>

          {/* Aksen Lengkung Biru & Kuning Emas Sisi Kanan */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 400"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 right-0 h-full w-24 sm:w-40"
          >
            <path
              d="M220,0 L100,0 C175,120 175,280 100,400 L220,400 Z"
              fill="#1B3180"
              opacity="0.12"
            />
            <path
              d="M220,0 L155,0 C205,130 205,270 155,400 L220,400 Z"
              fill="#F59E0B"
              opacity="0.2"
            />
          </svg>

          {/* Slide 1: Utama — SPMB 2027 */}
          {activeSlide === 0 ? (
            <div className="relative z-10 flex min-h-[370px] flex-col items-center justify-center gap-7 px-12 py-10 sm:min-h-[350px] sm:flex-row sm:gap-10 sm:px-16">
              {/* Sisi Kiri: Emblem & Tahun */}
              <div className="flex shrink-0 flex-col items-center text-center">
                <div className="rounded-full bg-gradient-to-br from-[#1B3180] via-blue-600 to-amber-400 p-1 shadow-sm">
                  <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-white p-2 sm:h-28 sm:w-28">
                    <Image
                      src="/images/P1RB.png"
                      alt="Logo SD My Dolphin Christian School"
                      width={96}
                      height={96}
                      unoptimized
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
                <p className="mt-3 text-[11px] font-bold tracking-widest text-[#1B3180] uppercase">
                  PENERIMAAN MURID BARU
                </p>
                <p className="mt-0.5 text-4xl font-extrabold tracking-tight text-[#16286B] tabular-nums sm:text-5xl">
                  SPMB 2027
                </p>
              </div>

              {/* Sisi Tengah-Kanan: Sambutan & CTA */}
              <div className="max-w-xl text-center sm:text-left">
                <p className="text-xl font-semibold text-red-700 italic sm:text-2xl">
                  Selamat Datang
                </p>
                <h1 className="mt-1 text-2xl leading-tight font-extrabold text-[#16286B] sm:text-4xl">
                  PENERIMAAN PESERTA DIDIK BARU
                </h1>
                <p className="mt-1.5 text-xs font-bold tracking-wider text-slate-700 tabular-nums sm:text-sm">
                  TAHUN AJARAN 2027/2028
                </p>
                <p className="mt-2 text-sm font-medium text-slate-600 italic">
                  &ldquo;Let&apos;s Open Your Mind With Us&rdquo;
                </p>

                <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
                  <Link
                    href="#daftar-spmb"
                    className="rounded-full bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 sm:text-sm"
                  >
                    Daftar Sekarang
                  </Link>
                  <Link
                    href="#cek-status"
                    className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:text-sm"
                  >
                    Cek Status Berkas
                  </Link>
                </div>
              </div>
            </div>
          ) : null}

          {/* Slide 2: Jadwal & Persyaratan SPMB */}
          {activeSlide === 1 ? (
            <div className="relative z-10 flex min-h-[370px] flex-col justify-center px-12 py-9 sm:min-h-[350px] sm:px-16">
              <div className="mx-auto w-full max-w-4xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-semibold tracking-wide text-blue-800 uppercase">
                  <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Jadwal & Persyaratan Resmi</span>
                </span>

                <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#16286B] sm:text-3xl">
                  Pembukaan Gelombang I & II Tahun Ajaran 2027/2028
                </h2>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-bold text-[#1B3180] uppercase">
                      Jadwal Gelombang Pendaftaran
                    </p>
                    <ul className="mt-2 space-y-1 text-xs text-slate-700 tabular-nums sm:text-sm">
                      <li>
                        <strong className="text-slate-900">Gelombang 1:</strong>{" "}
                        Oktober – Desember 2026
                      </li>
                      <li>
                        <strong className="text-slate-900">Gelombang 2:</strong>{" "}
                        Januari – Maret 2027
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1B3180] uppercase">
                      <FileCheck2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Ringkasan Berkas Wajib</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      Akta Kelahiran, Kartu Keluarga (KK), KTP Orang Tua/Wali,
                      serta Pas Foto berwarna 3x4 (JPG/PNG/PDF).
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="#alur-syarat"
                    className="rounded-full bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 sm:text-sm"
                  >
                    Lihat Alur & Syarat
                  </Link>
                  <Link
                    href="#daftar-spmb"
                    className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:text-sm"
                  >
                    Mulai Daftar SPMB
                  </Link>
                </div>
              </div>
            </div>
          ) : null}

          {/* Slide 3: Layanan Chatbot AI & Notifikasi WhatsApp */}
          {activeSlide === 2 ? (
            <div className="relative z-10 flex min-h-[370px] flex-col justify-center px-12 py-9 sm:min-h-[350px] sm:px-16">
              <div className="mx-auto w-full max-w-4xl">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-semibold tracking-wide text-blue-800 uppercase">
                  <Bot className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Layanan Informasi Terpadu</span>
                </span>

                <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#16286B] sm:text-3xl">
                  Asisten Chatbot AI 24 Jam & Notifikasi WhatsApp
                </h2>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1B3180] uppercase">
                      <Bot className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Konsultasi SPMB 24 Jam</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      Orang tua dapat menanyakan syarat pendaftaran, jadwal
                      observasi, dan ketentuan sekolah kapan saja melalui
                      layanan informasi AI resmi sekolah.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1B3180] uppercase">
                      <MessageSquareText
                        className="h-3.5 w-3.5"
                        strokeWidth={1.75}
                      />
                      <span>Notifikasi Status Otomatis</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      Kode pendaftaran, PIN akses, pemberitahuan revisi berkas,
                      dan pengumuman kelulusan dikirim langsung ke WhatsApp
                      orang tua.
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="#cek-status"
                    className="rounded-full bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 sm:text-sm"
                  >
                    Cek Status Berkas
                  </Link>
                  <Link
                    href="#daftar-spmb"
                    className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:text-sm"
                  >
                    Daftar Sekarang
                  </Link>
                </div>
              </div>
            </div>
          ) : null}

          {/* Tombol Navigasi Panah Kiri & Kanan */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Slide sebelumnya"
            className="absolute top-1/2 left-3 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg bg-slate-900/35 text-white backdrop-blur-xs transition-colors hover:bg-slate-900/55"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Slide berikutnya"
            className="absolute top-1/2 right-3 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg bg-slate-900/35 text-white backdrop-blur-xs transition-colors hover:bg-slate-900/55"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>

        {/* Bar Informasi Bawah di Dalam Kartu Banner */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 bg-[#14235C] px-6 py-3 text-xs text-white">
          <span className="inline-flex items-center gap-1.5 text-blue-100">
            <Camera className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>@sd.mydolphin</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-blue-100">
            <School className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>SD My Dolphin Christian School</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-blue-100">
            <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Bandar Lampung, Lampung</span>
          </span>

          {/* Indikator Pagination Slide */}
          <div
            className="flex items-center gap-1.5 pl-1"
            role="tablist"
            aria-label="Pilih slide banner"
          >
            {[0, 1, 2].map((index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={activeSlide === index}
                aria-label={`Slide ${index + 1}`}
                onClick={() => setActiveSlide(index)}
                className={
                  activeSlide === index
                    ? "h-2 w-6 rounded-full bg-white transition-all"
                    : "h-2 w-2 rounded-full bg-white/40 transition-all hover:bg-white/70"
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
