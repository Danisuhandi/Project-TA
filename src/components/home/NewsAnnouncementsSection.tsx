"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Calendar, ChevronRight, Newspaper, X } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export interface AnnouncementItem {
  id: string;
  title: string;
  category: string;
  date: string;
  isNew?: boolean;
  posterUrl?: string;
  summary: string;
  content: string;
}

export const SCHOOL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: "warta-1",
    category: "Info SPMB",
    date: "4 Desember 2026",
    isNew: true,
    title:
      "Pembukaan Pendaftaran Murid Baru (SPMB) SD My Dolphin Tahun Ajaran 2027/2028",
    summary:
      "Pendaftaran peserta didik baru SD My Dolphin Christian School telah dibuka secara daring melalui portal resmi SPMB.",
    content:
      "Orang tua/wali murid dapat mengisi formulir pendaftaran dan mengunggah berkas persyaratan (Akta Kelahiran, Kartu Keluarga, KTP Orang Tua, dan Pas Foto) langsung dari rumah. Status verifikasi berkas dapat dipantau secara mandiri menggunakan Kode Pendaftaran dan PIN.",
  },
  {
    id: "warta-2",
    category: "Pengumuman",
    date: "1 Desember 2026",
    title:
      "Jadwal Observasi Kesiapan Belajar & Kunjungan Sekolah Calon Siswa Baru",
    summary:
      "Informasi jadwal pengenalan lingkungan sekolah dan observasi kesiapan belajar bagi calon siswa kelas 1.",
    content:
      "SD My Dolphin Christian School mengundang calon peserta didik beserta orang tua untuk mengikuti sesi pengenalan lingkungan kelas dan konsultasi langsung bersama panitia SPMB di sekolah pada hari kerja pukul 08.00–14.00 WIB.",
  },
  {
    id: "warta-3",
    category: "Akademik",
    date: "28 November 2026",
    title:
      "Program Penguatan Karakter Kristiani, Literasi & Ekstrakurikuler Siswa",
    summary:
      "Pembelajaran holistik yang memadukan Kurikulum Merdeka, pembinaan karakter Kristiani, dan pengembangan bakat.",
    content:
      "Setiap peserta didik dibimbing untuk bertumbuh dalam karakter Kristiani, penguasaan literasi dan numerasi dasar, bahasa Inggris, serta kegiatan ekstrakurikuler seni, olahraga, dan sains.",
  },
];

export function NewsAnnouncementsSection() {
  const [selectedItem, setSelectedItem] = useState<AnnouncementItem | null>(
    null
  );
  const [showAllModal, setShowAllModal] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
        setShowAllModal(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="warta-pengumuman"
      className="w-full scroll-mt-24 bg-[#F4F6F9] pb-14 sm:pb-16"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <ScrollReveal variant="fade-up" delay={0}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Warta &amp; Pengumuman Sekolah
            </h2>

            <button
              type="button"
              onClick={() => setShowAllModal(true)}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-slate-700 transition-colors hover:text-[#1B3180] sm:text-sm"
            >
              <span>Lihat Semua Informasi</span>
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </ScrollReveal>

        {/* Grid Kartu Pengumuman 3 Kolom */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SCHOOL_ANNOUNCEMENTS.map((item, index) => (
            <ScrollReveal
              key={item.id}
              variant="fade-up"
              delay={index * 100}
              className="h-full"
            >
              <article
                role="button"
                tabIndex={0}
                onClick={() => setSelectedItem(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedItem(item);
                  }
                }}
                className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:border-blue-200 hover:shadow-md focus:ring-2 focus:ring-blue-700/20 focus:outline-none"
              >
              {/* Area Preview Poster / Pamflet Atas */}
              <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50/70 to-slate-200/70 p-3">
                {/* Badge Kiri Atas */}
                <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
                  <span className="rounded-md bg-[#16286B] px-2.5 py-1 text-[11px] font-semibold text-white shadow-2xs">
                    {item.category}
                  </span>
                  {item.isNew ? (
                    <span className="rounded-md bg-emerald-600 px-2 py-1 text-[10px] font-bold tracking-wider text-white uppercase shadow-2xs">
                      TERBARU
                    </span>
                  ) : null}
                </div>

                {/* Tampilan Pamflet / Poster di Tengah */}
                {item.posterUrl ? (
                  <>
                    <Image
                      src={item.posterUrl}
                      alt=""
                      fill
                      unoptimized
                      className="scale-110 object-cover opacity-25 blur-md"
                    />
                    <div className="relative z-10 aspect-[3/4] h-full overflow-hidden rounded-lg border border-white/80 bg-white shadow-md">
                      <Image
                        src={item.posterUrl}
                        alt={item.title}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </>
                ) : (
                  <div className="relative z-10 flex aspect-[3/4] h-full flex-col justify-between overflow-hidden rounded-lg border border-slate-200/90 bg-white p-2.5 shadow-sm transition-transform duration-500 group-hover:scale-105">
                    <div className="flex items-center gap-1.5 rounded bg-[#16286B] px-2 py-1 text-white">
                      <div className="flex h-4 w-4 shrink-0 items-center justify-center overflow-hidden rounded-xs bg-white p-0.5">
                        <Image
                          src="/images/P1RB.png"
                          alt="Logo SD My Dolphin"
                          width={14}
                          height={14}
                          unoptimized
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <span className="truncate text-[8px] font-bold tracking-wide uppercase">
                        SD My Dolphin
                      </span>
                    </div>

                    <div className="my-auto px-0.5 py-1.5 text-center">
                      <p className="text-[8px] font-semibold tracking-wider text-blue-700 uppercase">
                        {item.category}
                      </p>
                      <p className="mt-1 line-clamp-3 text-[9px] leading-snug font-bold text-slate-900">
                        {item.title}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-[#16286B] via-blue-600 to-amber-400" />
                      <p className="text-center text-[7px] font-medium text-slate-400 tabular-nums">
                        {item.date}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Area Isi & Tanggal Bawah */}
              <div className="flex flex-1 flex-col justify-between bg-white p-5">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 tabular-nums">
                    <Calendar
                      className="h-3.5 w-3.5 text-slate-400"
                      strokeWidth={1.75}
                    />
                    <span>{item.date}</span>
                  </div>

                  <h3 className="mt-2.5 line-clamp-2 text-sm leading-snug font-bold text-slate-900 transition-colors group-hover:text-[#1B3180] sm:text-[15px]">
                    {item.title}
                  </h3>
                </div>

                <div className="mt-5 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition-colors group-hover:text-[#1B3180]">
                    <span>Baca Selengkapnya</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={1.75}
                    />
                  </span>
                </div>
              </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Modal Daftar Lengkap Warta & Pengumuman */}
      {showAllModal ? (
        <div
          onClick={() => setShowAllModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="all-announcements-title"
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-700">
                  <Newspaper className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div>
                  <h3
                    id="all-announcements-title"
                    className="text-lg font-bold text-slate-900"
                  >
                    Semua Warta &amp; Pengumuman Sekolah
                  </h3>
                  <p className="text-xs text-slate-500">
                    Informasi terbaru SD My Dolphin Christian School
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                aria-label="Tutup daftar pengumuman"
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {SCHOOL_ANNOUNCEMENTS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-md bg-[#16286B] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        {item.category}
                      </span>
                      {item.isNew ? (
                        <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
                          TERBARU
                        </span>
                      ) : null}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 tabular-nums">
                      <Calendar
                        className="h-3.5 w-3.5 text-slate-400"
                        strokeWidth={1.75}
                      />
                      {item.date}
                    </span>
                  </div>

                  <h4 className="mt-2.5 text-sm font-bold text-slate-900">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.summary}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setShowAllModal(false);
                      setSelectedItem(item);
                    }}
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1B3180] hover:underline"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setShowAllModal(false)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Tutup</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Modal Detail Pengumuman */}
      {selectedItem ? (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="announcement-detail-title"
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[#16286B] px-2.5 py-1 text-[11px] font-semibold text-white">
                  {selectedItem.category}
                </span>
                {selectedItem.isNew ? (
                  <span className="rounded-md bg-emerald-600 px-2 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                    TERBARU
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 tabular-nums">
                  <Calendar
                    className="h-3.5 w-3.5 text-slate-400"
                    strokeWidth={1.75}
                  />
                  {selectedItem.date}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Tutup detail pengumuman"
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <h3
              id="announcement-detail-title"
              className="mt-4 text-lg leading-snug font-bold text-slate-900"
            >
              {selectedItem.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed font-medium text-slate-700">
              {selectedItem.summary}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {selectedItem.content}
            </p>

            <div className="mt-6 flex justify-end border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B3180] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#14235C]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Tutup</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
