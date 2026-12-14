"use client";

import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  Clock,
  Download,
  ExternalLink,
  Eye,
  FileText,
  FolderClock,
  Info,
  X,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type AcademicTab = "kalender" | "pelajaran" | "ujian";

interface AcademicDocument {
  id: string;
  category: AcademicTab;
  title: string;
  academicYear: string;
  period: string;
  description: string;
  fileUrl: string;
  isAvailable: boolean; // ubah ke true setelah file PDF asli diletakkan di public/documents/
}

const ACADEMIC_TABS: readonly {
  key: AcademicTab;
  label: string;
  heading: string;
  subtitle: string;
  icon: LucideIcon;
}[] = [
  {
    key: "kalender",
    label: "Kalender Akademik",
    heading: "Kalender Akademik Sekolah",
    subtitle:
      "Agenda hari efektif belajar, libur semester, kegiatan rohani, dan program kokurikuler tahun ajaran berjalan.",
    icon: CalendarDays,
  },
  {
    key: "pelajaran",
    label: "Jadwal Pelajaran",
    heading: "Jadwal Pelajaran & Ekstrakurikuler",
    subtitle:
      "Distribusi jam belajar Kurikulum Merdeka untuk Fase A, Fase B, Fase C, serta program Koding & AI.",
    icon: Clock,
  },
  {
    key: "ujian",
    label: "Jadwal Ujian",
    heading: "Jadwal Asesmen & Ujian Sekolah",
    subtitle:
      "Jadwal resmi Sumatif Tengah Semester (STS), Sumatif Akhir Semester (SAS), dan Asesmen Akhir Jenjang.",
    icon: ClipboardCheck,
  },
];

const ACADEMIC_DOCUMENTS: readonly AcademicDocument[] = [
  {
    id: "kalender-akademik-2026-2027",
    category: "kalender",
    title: "Kalender Akademik Semester Ganjil & Genap",
    academicYear: "TA 2026/2027",
    period: "Juli 2026 – Juni 2027",
    description:
      "Jadwal lengkap hari efektif belajar, masa pengenalan lingkungan sekolah (MPLS), pembagian rapor, dan libur resmi sekolah.",
    fileUrl: "/documents/kalender-akademik-2026-2027.pdf",
    isAvailable: false,
  },
  {
    id: "kalender-kegiatan-pembiasaan-2026-2027",
    category: "kalender",
    title: "Kalender Kegiatan Rohani, Budaya 5S & Kokurikuler",
    academicYear: "TA 2026/2027",
    period: "Semester I & II",
    description:
      "Agenda ibadah perayaan hari besar Kristiani, Gerakan 7 Kebiasaan Anak Indonesia Hebat, dan proyek kokurikuler siswa.",
    fileUrl: "/documents/kalender-kegiatan-2026-2027.pdf",
    isAvailable: false,
  },
  {
    id: "jadwal-fase-a",
    category: "pelajaran",
    title: "Jadwal Pelajaran Fase A (Kelas I & II)",
    academicYear: "TA 2026/2027",
    period: "Semester Ganjil",
    description:
      "Susunan mata pelajaran inti, literasi & numerasi dasar, pembiasaan pagi, serta jam istirahat siswa kelas awal.",
    fileUrl: "/documents/jadwal-pelajaran-fase-a.pdf",
    isAvailable: false,
  },
  {
    id: "jadwal-fase-b",
    category: "pelajaran",
    title: "Jadwal Pelajaran Fase B (Kelas III & IV)",
    academicYear: "TA 2026/2027",
    period: "Semester Ganjil",
    description:
      "Jadwal intrakurikuler IPAS, Matematika, Bahasa Inggris, Seni Budaya, PJOK, serta praktik laboratorium komputer.",
    fileUrl: "/documents/jadwal-pelajaran-fase-b.pdf",
    isAvailable: false,
  },
  {
    id: "jadwal-fase-c",
    category: "pelajaran",
    title: "Jadwal Pelajaran Fase C (Kelas V & VI)",
    academicYear: "TA 2026/2027",
    period: "Semester Ganjil",
    description:
      "Jadwal pembelajaran mendalam (Deep Learning), Koding & Kecerdasan Artifisial (AI), serta pemantapan kompetensi akhir SD.",
    fileUrl: "/documents/jadwal-pelajaran-fase-c.pdf",
    isAvailable: false,
  },
  {
    id: "jadwal-ekskul-koding",
    category: "pelajaran",
    title: "Jadwal Ekstrakurikuler & Pengembangan Bakat",
    academicYear: "TA 2026/2027",
    period: "Semester Ganjil",
    description:
      "Jadwal latihan Pencak Silat, Renang, Gitar, Bahasa Mandarin, serta klub sains dan seni siswa.",
    fileUrl: "/documents/jadwal-ekskul-2026-2027.pdf",
    isAvailable: false,
  },
  {
    id: "jadwal-sts-ganjil",
    category: "ujian",
    title: "Jadwal Sumatif Tengah Semester (STS) Ganjil",
    academicYear: "TA 2026/2027",
    period: "Oktober 2026",
    description:
      "Jadwal pelaksanaan asesmen tengah semester beserta tata tertib dan ketentuan kehadiran peserta didik kelas I – VI.",
    fileUrl: "/documents/jadwal-sts-ganjil-2026.pdf",
    isAvailable: false,
  },
  {
    id: "jadwal-sas-ganjil",
    category: "ujian",
    title: "Jadwal Sumatif Akhir Semester (SAS) Ganjil",
    academicYear: "TA 2026/2027",
    period: "Desember 2026",
    description:
      "Jadwal asesmen akhir semester ganjil, jadwal ujian praktik, remedial, serta jadwal penerimaan laporan hasil belajar.",
    fileUrl: "/documents/jadwal-sas-ganjil-2026.pdf",
    isAvailable: false,
  },
  {
    id: "jadwal-asesmen-akhir-sd",
    category: "ujian",
    title: "Jadwal Asesmen Sumatif Akhir Jenjang (Kelas VI)",
    academicYear: "TA 2026/2027",
    period: "Mei 2027",
    description:
      "Rangkaian jadwal uji coba (try out), ujian praktik, dan asesmen akhir kelulusan peserta didik kelas VI.",
    fileUrl: "/documents/jadwal-asesmen-akhir-2027.pdf",
    isAvailable: false,
  },
];

export function AkademikContentSection() {
  const [activeTab, setActiveTab] = useState<AcademicTab>("kalender");
  const [previewDoc, setPreviewDoc] = useState<AcademicDocument | null>(null);

  const currentTabMeta =
    ACADEMIC_TABS.find((tab) => tab.key === activeTab) ?? ACADEMIC_TABS[0];
  const CurrentTabIcon = currentTabMeta.icon;
  const tabDocuments = ACADEMIC_DOCUMENTS.filter(
    (doc) => doc.category === activeTab
  );

  useEffect(() => {
    if (!previewDoc) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewDoc(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [previewDoc]);

  return (
    <section className="overflow-x-clip bg-[#F8FAFC] min-h-[calc(100vh-200px)] py-8 sm:py-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Halaman Akademik */}
        <ScrollReveal variant="fade-up" delay={0} duration={500}>
          <header className="text-left">
            <div className="inline-flex items-center gap-2 rounded-lg bg-blue-50 border border-blue-100 px-3 py-1.5 text-xs font-semibold text-[#16265C]">
              <BookOpen className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Portal Akademik &amp; Kurikulum</span>
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl md:text-[34px] font-extrabold tracking-tight text-slate-900">
              Dokumen Akademik SD My Dolphin Christian School
            </h1>

            <p className="mt-2 max-w-2xl text-xs sm:text-sm text-slate-600 leading-relaxed">
              Akses resmi Kalender Akademik, Jadwal Pelajaran, dan Jadwal Ujian
              SD Swasta My Dolphin Christian School Tahun Ajaran 2026/2027.
            </p>
          </header>
        </ScrollReveal>

        {/* Bar Navigasi 3 Tab Dokumen Akademik */}
        <ScrollReveal variant="fade-up" delay={80} duration={500}>
          <div
            role="tablist"
            aria-label="Kategori Dokumen Akademik"
            className="mt-6 inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-white p-1.5 border border-slate-200/90 shadow-xs"
          >
            {ACADEMIC_TABS.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.key)}
                  className={
                    isActive
                      ? "inline-flex items-center gap-2 rounded-xl bg-[#16265C] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs transition-all duration-200 cursor-pointer"
                      : "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200 cursor-pointer"
                  }
                >
                  <TabIcon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Konten Tab Aktif */}
        <div key={activeTab} role="tabpanel">
          {/* Header Seksi Tab */}
          <ScrollReveal variant="fade-up" delay={0} duration={500}>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-start sm:items-center gap-3.5">
                <span className="h-10 w-10 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <CurrentTabIcon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                    {currentTabMeta.heading}
                  </h2>
                  <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
                    {currentTabMeta.subtitle}
                  </p>
                </div>
              </div>

              <span className="self-start sm:self-center shrink-0 rounded-xl bg-blue-50 border border-blue-100 px-3.5 py-1.5 text-xs font-bold text-[#1A235C] tabular-nums">
                {tabDocuments.length} Dokumen
              </span>
            </div>
          </ScrollReveal>

          {/* Grid Kartu Dokumen PDF */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {tabDocuments.map((doc, index) => (
              <ScrollReveal
                key={doc.id}
                variant="fade-up"
                delay={index * 70}
                duration={480}
                className="h-full"
              >
                <article className="h-full rounded-2xl bg-white border border-slate-200/85 p-5 sm:p-6 shadow-xs hover:border-blue-200 hover:shadow-sm transition-all flex flex-col justify-between">
                  <div>
                    {/* Baris Ikon & Status Ketersediaan */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="h-10 w-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#1A235C] shrink-0">
                        <FileText className="h-5 w-5" strokeWidth={1.75} />
                      </span>

                      {doc.isAvailable ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          <span>Tersedia • PDF</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200/80 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                          <FolderClock
                            className="h-3 w-3"
                            strokeWidth={1.75}
                          />
                          <span>Segera Tersedia</span>
                        </span>
                      )}
                    </div>

                    {/* Metadata Tahun Ajaran & Periode */}
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                      <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-slate-700 tabular-nums">
                        {doc.academicYear}
                      </span>
                      <span className="rounded-md bg-blue-50/80 px-2.5 py-0.5 text-[#1A235C]">
                        {doc.period}
                      </span>
                    </div>

                    {/* Judul & Deskripsi Dokumen */}
                    <h3 className="mt-3 text-base font-extrabold text-slate-900 leading-snug">
                      {doc.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                      {doc.description}
                    </p>
                  </div>

                  {/* Aksi Pratinjau & Unduh */}
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    {doc.isAvailable ? (
                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => setPreviewDoc(doc)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span>Pratinjau</span>
                        </button>
                        <a
                          href={doc.fileUrl}
                          download
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1A235C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#13204F] transition"
                        >
                          <Download
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                          />
                          <span>Unduh PDF</span>
                        </a>
                      </div>
                    ) : (
                      <div className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-3.5 py-2 text-xs font-medium text-slate-500">
                        <FolderClock
                          className="h-3.5 w-3.5 shrink-0"
                          strokeWidth={1.75}
                        />
                        <span>Dokumen PDF Sedang Disiapkan</span>
                      </div>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          {/* Catatan Layanan Dokumen Akademik */}
          <ScrollReveal variant="fade-up" delay={140} duration={500}>
            <div className="mt-6 rounded-2xl bg-white border border-slate-200/85 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 border border-blue-100 text-[#1A235C]">
                  <Info className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">
                    Pembaruan Berkala Dokumen Akademik
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                    Seluruh berkas PDF Kalender Akademik, Jadwal Pelajaran, dan
                    Jadwal Ujian diterbitkan resmi oleh Bidang Kurikulum SD
                    Swasta My Dolphin Christian School. Untuk informasi
                    tambahan, hubungi Sekretariat di{" "}
                    <span className="font-semibold text-[#1A235C] tabular-nums">
                      0812-7249-733 (Ms. Dea)
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Modal Pratinjau PDF (Aktif saat dokumen berstatus isAvailable: true) */}
      {previewDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${previewDoc.title}`}
          onClick={() => setPreviewDoc(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-4xl h-[85vh] rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5">
              <div className="min-w-0">
                <h3 className="truncate text-sm sm:text-base font-bold text-slate-900">
                  {previewDoc.title}
                </h3>
                <p className="text-xs text-slate-500">
                  {previewDoc.academicYear} • {previewDoc.period}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewDoc.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
                >
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Tab Baru</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label="Tutup pratinjau dokumen"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            <iframe
              src={previewDoc.fileUrl}
              title={previewDoc.title}
              className="flex-1 w-full bg-slate-100"
            />
          </div>
        </div>
      )}
    </section>
  );
}
