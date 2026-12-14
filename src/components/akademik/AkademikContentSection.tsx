"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  CalendarDays,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderClock,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type PreviewMode = "placeholder" | "image" | "pdf";

interface CalendarDocument {
  id: string;
  title: string;
  academicYear: string;
  semester: string;
  pageCountLabel: string;
  previewMode: PreviewMode; // ubah ke "image" atau "pdf" nanti saat file asli dari sekolah sudah ada
  fileUrl: string; // path ke /documents/... atau /images/...
}

const CALENDAR_DOCUMENTS: readonly CalendarDocument[] = [
  {
    id: "kalender-akademik-ganjil-genap-2026-2027",
    title: "Kalender Akademik Semester Ganjil & Genap",
    academicYear: "TA 2026/2027",
    semester: "Semester I & II",
    pageCountLabel: "1 Halaman",
    previewMode: "placeholder",
    fileUrl: "/documents/kalender-akademik-2026-2027.pdf",
  },
  {
    id: "kalender-kegiatan-sekolah-2026-2027",
    title: "Kalender Kegiatan Rohani, Budaya 5S & Kokurikuler",
    academicYear: "TA 2026/2027",
    semester: "Semester I & II",
    pageCountLabel: "1 Halaman",
    previewMode: "placeholder",
    fileUrl: "/documents/kalender-kegiatan-2026-2027.pdf",
  },
];

const MIN_ZOOM = 50;
const MAX_ZOOM = 175;
const ZOOM_STEP = 25;

export function AkademikContentSection() {
  const [selectedDoc, setSelectedDoc] = useState<CalendarDocument | null>(null);
  const [zoom, setZoom] = useState<number>(100);

  useEffect(() => {
    if (!selectedDoc) return;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedDoc(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedDoc]);

  const openDocument = (doc: CalendarDocument) => {
    setZoom(100);
    setSelectedDoc(doc);
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(MIN_ZOOM, prev - ZOOM_STEP));
  };

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(MAX_ZOOM, prev + ZOOM_STEP));
  };

  const handleZoomReset = () => {
    setZoom(100);
  };

  return (
    <section className="overflow-x-clip bg-[#F8FAFC] min-h-[calc(100vh-200px)] py-8 sm:py-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Halaman */}
        <ScrollReveal variant="fade-up" delay={0} duration={500}>
          <header className="text-left">
            <div className="inline-flex items-center gap-2 rounded-lg bg-blue-50 border border-blue-100 px-3 py-1.5 text-xs font-semibold text-[#16265C]">
              <CalendarDays className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Akademik &amp; Kurikulum</span>
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl md:text-[34px] font-extrabold tracking-tight text-slate-900">
              Kalender Akademik SD My Dolphin Christian School
            </h1>

            <p className="mt-2 max-w-2xl text-xs sm:text-sm text-slate-600 leading-relaxed">
              Dokumen resmi Kalender Akademik SD Swasta My Dolphin Christian
              School Tahun Ajaran 2026/2027.
            </p>
          </header>
        </ScrollReveal>

        {/* Sub-Header Daftar Dokumen */}
        <ScrollReveal variant="fade-up" delay={80} duration={500}>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1A235C] text-white shadow-xs">
                <CalendarDays className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Daftar Kalender Akademik
              </h2>
            </div>

            <span className="rounded-xl bg-blue-50 border border-blue-100 px-3.5 py-1.5 text-xs font-bold text-[#1A235C] tabular-nums">
              {CALENDAR_DOCUMENTS.length} Dokumen
            </span>
          </div>
        </ScrollReveal>

        {/* Daftar Kartu Kalender Akademik */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          {CALENDAR_DOCUMENTS.map((doc, index) => (
            <ScrollReveal
              key={doc.id}
              variant="fade-up"
              delay={index * 80}
              duration={480}
              className="h-full"
            >
              <article className="h-full rounded-2xl bg-white border border-slate-200/85 p-5 sm:p-6 shadow-xs hover:border-blue-200 hover:shadow-sm transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 border border-blue-100 text-[#1A235C]">
                      <FileText className="h-5 w-5" strokeWidth={1.75} />
                    </span>

                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600 tabular-nums">
                        {doc.pageCountLabel}
                      </span>
                      {doc.previewMode === "placeholder" ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 border border-amber-200/70 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                          <FolderClock
                            className="h-3 w-3"
                            strokeWidth={1.75}
                          />
                          <span>Pratinjau Sementara</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          <span>Dokumen Resmi</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="rounded-md bg-blue-50 px-2.5 py-0.5 text-[#1A235C] tabular-nums">
                      {doc.academicYear}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-slate-600">
                      {doc.semester}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                    {doc.title}
                  </h3>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openDocument(doc)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1A235C] px-4 py-2.5 text-xs sm:text-[13px] font-semibold text-white hover:bg-[#13204F] shadow-xs transition cursor-pointer"
                  >
                    <Eye className="h-4 w-4" strokeWidth={1.75} />
                    <span>Lihat Dokumen</span>
                  </button>

                  {doc.previewMode !== "placeholder" ? (
                    <a
                      href={doc.fileUrl}
                      download
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-[13px] font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition"
                    >
                      <Download className="h-4 w-4" strokeWidth={1.75} />
                      <span>Unduh</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-400">
                      <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                      <span>Unduh Segera</span>
                    </span>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Modal Document Viewer (Header Biru Tua + Toolbar Zoom + Kanvas Kertas Putih) */}
      {selectedDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedDoc.title}
          onClick={() => setSelectedDoc(null)}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-5xl h-[88vh] rounded-2xl overflow-hidden bg-white shadow-2xl border border-slate-200/80 flex flex-col"
          >
            {/* Header Biru Tua */}
            <div className="bg-[#1A235C] text-white px-4 sm:px-6 py-4 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-blue-100">
                  <FileText className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-sm sm:text-base font-extrabold text-white">
                    {selectedDoc.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-blue-200/85 tabular-nums">
                    {selectedDoc.academicYear} • {selectedDoc.semester} •{" "}
                    {selectedDoc.pageCountLabel}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {selectedDoc.previewMode !== "placeholder" && (
                  <a
                    href={selectedDoc.fileUrl}
                    download
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-white/15 border border-white/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25 transition"
                  >
                    <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Unduh</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedDoc(null)}
                  aria-label="Tutup jendela dokumen"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Toolbar Zoom */}
            <div className="bg-slate-50 border-b border-slate-200 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <span className="text-xs font-semibold text-slate-600">
                {selectedDoc.previewMode === "placeholder"
                  ? "Pratinjau Kanvas Dokumen Resmi"
                  : selectedDoc.previewMode === "pdf"
                    ? "Pratinjau Dokumen PDF"
                    : "Pratinjau Gambar Dokumen"}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Perkecil tampilan"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  <ZoomOut className="h-4 w-4" strokeWidth={1.75} />
                </button>

                <span className="min-w-[54px] text-center text-xs font-bold text-slate-800 tabular-nums">
                  {zoom}%
                </span>

                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Perbesar tampilan"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  <ZoomIn className="h-4 w-4" strokeWidth={1.75} />
                </button>

                <button
                  type="button"
                  onClick={handleZoomReset}
                  aria-label="Reset zoom ke 100%"
                  title="Reset 100%"
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span className="hidden sm:inline">Reset</span>
                </button>

                {selectedDoc.previewMode !== "placeholder" && (
                  <a
                    href={selectedDoc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1 inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-[#1A235C] hover:bg-blue-50 transition"
                  >
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span className="hidden sm:inline">Tab Baru</span>
                  </a>
                )}
              </div>
            </div>

            {/* Kanvas Kertas Putih */}
            <div className="flex-1 overflow-auto bg-slate-200/75 p-4 sm:p-8 flex justify-center items-start">
              {selectedDoc.previewMode === "pdf" && (
                <div
                  style={{ width: `${Math.round((760 * zoom) / 100)}px` }}
                  className="max-w-none shrink-0 bg-white shadow-lg border border-slate-200 rounded-sm overflow-hidden"
                >
                  <iframe
                    src={selectedDoc.fileUrl}
                    title={selectedDoc.title}
                    className="w-full h-[72vh] min-h-[600px] bg-white"
                  />
                </div>
              )}

              {selectedDoc.previewMode === "image" && (
                <div
                  style={{ width: `${Math.round((760 * zoom) / 100)}px` }}
                  className="max-w-none shrink-0 bg-white shadow-lg border border-slate-200 rounded-sm p-3 sm:p-4"
                >
                  <Image
                    src={selectedDoc.fileUrl}
                    alt={selectedDoc.title}
                    width={1200}
                    height={1600}
                    unoptimized
                    className="w-full h-auto object-contain"
                  />
                </div>
              )}

              {selectedDoc.previewMode === "placeholder" && (
                <div
                  style={{ width: `${Math.round((720 * zoom) / 100)}px` }}
                  className="max-w-none shrink-0 min-h-[620px] bg-white shadow-lg border border-slate-200 rounded-sm p-8 sm:p-12 flex flex-col justify-between transition-[width] duration-200"
                >
                  {/* Kop Surat Resmi Sekolah */}
                  <div>
                    <div className="flex items-center gap-4 border-b-2 border-[#1A235C] pb-4">
                      <div className="h-14 w-14 shrink-0 flex items-center justify-center">
                        <Image
                          src="/images/P1RB.png"
                          alt="Logo SD My Dolphin Christian School"
                          width={56}
                          height={56}
                          unoptimized
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold tracking-widest uppercase text-slate-500">
                          YAYASAN PENDIDIKAN MY DOLPHIN
                        </p>
                        <p className="text-base sm:text-lg font-extrabold tracking-tight text-[#1A235C]">
                          SD SWASTA MY DOLPHIN CHRISTIAN SCHOOL
                        </p>
                        <p className="text-[11px] text-slate-500 leading-snug">
                          NPSN: 10814985 • Jl. Selat Malaka III Gg. Selat Sunda
                          IV No. 9, Kec. Panjang, Kota Bandar Lampung
                        </p>
                      </div>
                    </div>

                    {/* Judul Dokumen di Atas Kertas */}
                    <div className="mt-8 text-center">
                      <span className="inline-flex rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-[#1A235C]">
                        {selectedDoc.academicYear} • {selectedDoc.semester}
                      </span>
                      <h4 className="mt-3 text-lg sm:text-xl font-extrabold text-slate-900">
                        {selectedDoc.title}
                      </h4>
                    </div>

                    {/* Area Konten Pratinjau Sementara */}
                    <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-slate-50/75 px-6 py-14 text-center flex flex-col items-center justify-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white border border-slate-200 text-[#1A235C] shadow-2xs">
                        <FolderClock className="h-6 w-6" strokeWidth={1.75} />
                      </div>
                      <p className="mt-4 text-sm font-bold text-slate-800">
                        Lampiran Dokumen Asli Sedang Dalam Tahap Unggah
                      </p>
                      <p className="mt-1.5 max-w-md text-xs text-slate-500 leading-relaxed">
                        Pratinjau ini menampilkan lembar dokumen resmi sekolah.
                        Berkas asli dalam format gambar atau PDF akan langsung
                        tampil pada kanvas ini setelah diserahkan oleh Bidang
                        Kurikulum SD Swasta My Dolphin Christian School.
                      </p>
                    </div>
                  </div>

                  {/* Footer Kertas */}
                  <div className="mt-10 pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>SD Swasta My Dolphin Christian School</span>
                    <span className="tabular-nums">
                      {selectedDoc.pageCountLabel} • {selectedDoc.academicYear}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
