"use client";

import { useState } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  FileText,
  FolderCheck,
  GraduationCap,
  Hash,
  HelpCircle,
  Info,
  ListOrdered,
  Search,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface AdmissionStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

interface AgeRequirementItem {
  title: string;
  description: string;
}

interface RequiredDocumentItem {
  id: string;
  title: string;
  status: "Wajib" | "Disarankan";
  description: string;
}

interface AdmissionFaqItem {
  id: string;
  question: string;
  answer: string;
}

const ADMISSION_STEPS: readonly AdmissionStep[] = [
  {
    number: "01",
    title: "Siapkan Berkas",
    description:
      "Siapkan foto 3x4, foto post card, scan/foto Akta Kelahiran, Kartu Keluarga, dan KTP Orang Tua (format JPG/PNG/PDF, maks. 2MB).",
    icon: FileText,
  },
  {
    number: "02",
    title: "Isi Formulir Online",
    description:
      "Lengkapi biodata calon siswa, data orang tua/wali, serta unggah berkas persyaratan pada halaman Daftar SPMB.",
    icon: UserPlus,
  },
  {
    number: "03",
    title: "Terima Nomor Registrasi",
    description:
      "Setelah formulir dikirim, sistem otomatis menerbitkan Nomor Registrasi dan mengirim notifikasi konfirmasi ke WhatsApp orang tua.",
    icon: Hash,
  },
  {
    number: "04",
    title: "Verifikasi oleh Sekolah",
    description:
      "Panitia SPMB SD Swasta My Dolphin memeriksa kelengkapan data dan keabsahan berkas pendaftar.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Hasil & Daftar Ulang",
    description:
      "Pantau hasil verifikasi secara real-time di menu Cek Status atau melalui notifikasi otomatis, lalu lakukan daftar ulang di sekolah.",
    icon: CheckCircle2,
  },
];

const AGE_REQUIREMENTS: readonly AgeRequirementItem[] = [
  {
    title: "Siswa Baru Kelas I",
    description:
      "Berusia minimal 6 tahun pada 1 Juli tahun berjalan (prioritas 6–7 tahun sesuai ketentuan jenjang Sekolah Dasar).",
  },
  {
    title: "Pengecualian Usia 5 Tahun 6 Bulan",
    description:
      "Dapat dipertimbangkan bagi calon siswa dengan kecerdasan/bakat istimewa dan kesiapan psikis berdasarkan rekomendasi tertulis psikolog profesional atau dewan guru.",
  },
  {
    title: "Siswa Pindahan",
    description:
      "Melampirkan rapor terakhir dan surat keterangan pindah/mutasi resmi dari SD asal.",
  },
  {
    title: "Kesiapan Mengikuti Peraturan",
    description:
      "Orang tua/wali dan calon siswa bersedia mengikuti tata tertib serta pembinaan karakter 5S di SD Swasta My Dolphin Christian School.",
  },
];

const REQUIRED_DOCUMENTS: readonly RequiredDocumentItem[] = [
  {
    id: "pas-foto-3x4",
    title: "Pas Foto Calon Siswa 3x4",
    status: "Wajib",
    description:
      "Foto berwarna terbaru berlatar rapi (1 lembar untuk arsip sekolah saat daftar ulang).",
  },
  {
    id: "foto-post-card",
    title: "Foto Post Card (Siswa / Keluarga)",
    status: "Disarankan",
    description:
      "Foto ukuran post card 1 lembar sesuai ketentuan formulir pendaftaran sekolah.",
  },
  {
    id: "akta-kelahiran",
    title: "Akta Kelahiran Calon Siswa",
    status: "Wajib",
    description:
      "Foto atau hasil scan yang jelas dan terbaca penuh untuk verifikasi usia.",
  },
  {
    id: "kartu-keluarga",
    title: "Kartu Keluarga (KK)",
    status: "Wajib",
    description:
      "Scan/foto Kartu Keluarga terbaru yang mencantumkan nama calon siswa.",
  },
  {
    id: "ktp-orang-tua",
    title: "KTP Orang Tua / Wali (Ayah atau Ibu)",
    status: "Wajib",
    description:
      "Identitas resmi orang tua/wali yang bertanggung jawab pada pendaftaran.",
  },
];

const ADMISSION_FAQ: readonly AdmissionFaqItem[] = [
  {
    id: "faq-online",
    question: "Apakah pendaftaran bisa dilakukan sepenuhnya dari rumah?",
    answer:
      "Ya, seluruh pengisian biodata dan unggah berkas dilakukan online melalui menu Daftar SPMB. Orang tua cukup membawa berkas fisik saat tahap daftar ulang setelah dinyatakan diterima.",
  },
  {
    id: "faq-verifikasi",
    question:
      "Bagaimana saya tahu pendaftaran sudah masuk dan diverifikasi?",
    answer:
      "Segera setelah mengirim formulir, Anda akan menerima Nomor Registrasi serta notifikasi otomatis ke nomor WhatsApp yang didaftarkan. Anda juga dapat memantau progres kapan saja di menu Cek Status.",
  },
  {
    id: "faq-program",
    question:
      "Apakah tersedia pilihan program pengembangan minat bahasa atau seni?",
    answer:
      "Ya, pada formulir pendaftaran tersedia pilihan minat tambahan (Bahasa Inggris, Mandarin, dan Art & Craft) di samping kegiatan ekstrakurikuler sekolah seperti Koding & AI, Renang, dan Pramuka.",
  },
  {
    id: "faq-kontak",
    question:
      "Ke mana saya harus menghubungi jika mengalami kendala saat mendaftar?",
    answer:
      "Anda dapat bertanya langsung melalui Chatbot AI di pojok kanan bawah layar atau menghubungi sekretariat sekolah di WhatsApp 0812-7249-733 (Ms. Dea) / Telepon (0721) 31944.",
  },
];

type SpmbTabKey = "alur-syarat" | "daftar" | "cek-status";

interface AlurSyaratSectionProps {
  embedded?: boolean;
  onSwitchTab?: (tab: SpmbTabKey) => void;
}

export function AlurSyaratSection({
  embedded = false,
  onSwitchTab,
}: AlurSyaratSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    ADMISSION_FAQ[0].id
  );

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const content = (
    <>
      {!embedded ? (
        <ScrollReveal variant="fade-up" delay={0} duration={500}>
          <header className="text-left">
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1A235C]">
              <FileCheck2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Panduan SPMB TA 2026/2027</span>
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Alur &amp; Syarat Pendaftaran Murid Baru
            </h1>

            <p className="mt-1.5 text-sm text-slate-500 max-w-2xl leading-relaxed">
              Pelajari tahapan pendaftaran, ketentuan usia, serta daftar berkas
              yang perlu disiapkan sebelum mengisi formulir SPMB online SD
              Swasta My Dolphin Christian School.
            </p>
          </header>
        </ScrollReveal>
      ) : null}

      {/* B. Seksi 1 — Alur Pendaftaran Online (5 Tahap Berurutan) */}
      <div className="mt-8">
          <ScrollReveal variant="fade-up" delay={60} duration={500}>
            <div className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                <ListOrdered className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Alur Pendaftaran SPMB Online
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
            {ADMISSION_STEPS.map((step, index) => {
              const StepIcon = step.icon;
              return (
                <ScrollReveal
                  key={step.number}
                  variant="fade-up"
                  delay={index * 70}
                  duration={500}
                  className="h-full"
                >
                  <article className="h-full rounded-2xl bg-white border border-slate-200/85 p-5 shadow-xs hover:border-blue-200 hover:shadow-sm transition-all flex flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex rounded-lg bg-blue-50 border border-blue-100 px-2.5 py-1 text-xs font-extrabold text-[#1A235C] tabular-nums">
                        {step.number}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-50 border border-slate-200/70 text-[#1A235C]">
                        <StepIcon className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </div>

                    <h3 className="mt-4 text-sm sm:text-[15px] font-extrabold text-slate-900 leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* C. Seksi 2 — Persyaratan Calon Siswa & Daftar Berkas (Grid 2 Kolom Sejajar) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Kolom Kiri (5): Ketentuan Umum & Syarat Usia */}
          <ScrollReveal
            variant="fade-right"
            delay={60}
            duration={550}
            className="lg:col-span-5 h-full"
          >
            <div className="h-full rounded-2xl bg-white border border-slate-200/85 p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                  <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <GraduationCap className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                    Ketentuan Umum &amp; Usia
                  </h2>
                </div>

                <ul className="mt-5 space-y-4">
                  {AGE_REQUIREMENTS.map((req) => (
                    <li key={req.title} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5"
                        strokeWidth={1.75}
                      />
                      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                        <span className="font-bold text-slate-900">
                          {req.title}:
                        </span>{" "}
                        {req.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-xl bg-[#FFFDF2] border border-amber-200/90 p-3.5 text-xs text-amber-900/85 flex items-start gap-2.5">
                <Info
                  className="h-4 w-4 text-amber-600 shrink-0 mt-0.5"
                  strokeWidth={1.75}
                />
                <p className="leading-relaxed">
                  Tidak dipersyaratkan tes membaca, menulis, atau berhitung
                  (calistung) sebagai syarat penerimaan kelas I SD.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Kolom Kanan (7): Daftar Berkas Persyaratan */}
          <ScrollReveal
            variant="fade-left"
            delay={100}
            duration={550}
            className="lg:col-span-7 h-full"
          >
            <div className="h-full rounded-2xl bg-white border border-slate-200/85 p-6 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <FolderCheck className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                    Berkas Persyaratan Pendaftaran
                  </h2>
                </div>

                <span className="rounded-lg bg-blue-50 border border-blue-100 px-2.5 py-1 text-[11px] font-bold text-[#1A235C]">
                  Format JPG / PNG / PDF (Maks. 2MB)
                </span>
              </div>

              <ul className="mt-2 divide-y divide-slate-100">
                {REQUIRED_DOCUMENTS.map((doc) => (
                  <li
                    key={doc.id}
                    className="py-3.5 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 border border-slate-200/75 text-[#1A235C]">
                        <FileText className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                          {doc.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                          {doc.description}
                        </p>
                      </div>
                    </div>

                    <span
                      className={
                        doc.status === "Wajib"
                          ? "shrink-0 rounded-md bg-rose-50 border border-rose-200/80 px-2.5 py-0.5 text-[11px] font-bold text-rose-700"
                          : "shrink-0 rounded-md bg-amber-50 border border-amber-200/80 px-2.5 py-0.5 text-[11px] font-bold text-amber-700"
                      }
                    >
                      {doc.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>

        {/* D. Seksi 3 — Pertanyaan Umum (FAQ Akordeon Interaktif) */}
        <div className="mt-10">
          <ScrollReveal variant="fade-up" delay={0} duration={500}>
            <div className="flex items-center gap-3">
              <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                <HelpCircle className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Pertanyaan yang Sering Diajukan (FAQ)
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-5 space-y-3">
            {ADMISSION_FAQ.map((faq, index) => {
              const isOpen = openFaqId === faq.id;
              return (
                <ScrollReveal
                  key={faq.id}
                  variant="fade-up"
                  delay={index * 60}
                  duration={480}
                >
                  <div
                    className={`rounded-2xl bg-white border transition-colors shadow-xs overflow-hidden ${
                      isOpen ? "border-blue-200" : "border-slate-200/85"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#1A235C] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : "rotate-0"
                        }`}
                        strokeWidth={2}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-4 pt-1 border-t border-slate-100">
                        <p className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* E. Seksi 4 — Banner CTA Penutup (Siap Mendaftar?) */}
        <ScrollReveal variant="fade-up" delay={120} duration={550}>
          <div className="mt-10 relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#132052] via-[#1A235C] to-[#26357E] p-6 sm:p-8 text-white shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-sky-400/20 blur-3xl"
            />

            <div className="relative z-10 max-w-2xl">
              <h2 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                Berkas Sudah Siap? Mulai Pendaftaran Sekarang
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-blue-100/85 leading-relaxed">
                Isi formulir SPMB online dalam beberapa menit dan pantau status
                verifikasi dengan mudah.
              </p>
              <p className="mt-2 text-xs text-blue-200/80">
                Jl. Selat Malaka III Gg. Selat Sunda IV No. 9, Panjang, Bandar
                Lampung 35243
              </p>
            </div>

            <div className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              {onSwitchTab ? (
                <button
                  type="button"
                  onClick={() => onSwitchTab("daftar")}
                  className="bg-white text-[#1A235C] font-extrabold rounded-xl px-5 py-3 text-xs sm:text-sm hover:bg-blue-50 transition inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <span>Daftar SPMB Sekarang</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              ) : (
                <Link
                  href="/spmb?tab=daftar"
                  className="bg-white text-[#1A235C] font-extrabold rounded-xl px-5 py-3 text-xs sm:text-sm hover:bg-blue-50 transition inline-flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Daftar SPMB Sekarang</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              )}

              {onSwitchTab ? (
                <button
                  type="button"
                  onClick={() => onSwitchTab("cek-status")}
                  className="bg-white/12 border border-white/20 text-white font-semibold rounded-xl px-5 py-3 text-xs sm:text-sm hover:bg-white/20 transition inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Search className="h-4 w-4" strokeWidth={1.75} />
                  <span>Cek Status Pendaftaran</span>
                </button>
              ) : (
                <Link
                  href="/spmb?tab=cek-status"
                  className="bg-white/12 border border-white/20 text-white font-semibold rounded-xl px-5 py-3 text-xs sm:text-sm hover:bg-white/20 transition inline-flex items-center justify-center gap-2"
                >
                  <Search className="h-4 w-4" strokeWidth={1.75} />
                  <span>Cek Status Pendaftaran</span>
                </Link>
              )}
            </div>
          </div>
        </ScrollReveal>
    </>
  );

  if (embedded) {
    return <div>{content}</div>;
  }

  return (
    <section className="overflow-x-clip bg-[#F8FAFC] min-h-[calc(100vh-200px)] py-8 sm:py-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {content}
      </div>
    </section>
  );
}
