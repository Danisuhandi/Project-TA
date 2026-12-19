"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BellRing,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  FileCheck2,
  FileText,
  MessageCircle,
  Printer,
  Search,
  SearchCheck,
  SearchX,
  User,
  X,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type RegistrationStatus =
  | "Diterima"
  | "Perlu Revisi Berkas"
  | "Menunggu Verifikasi";

type DocumentStatus =
  | "Terverifikasi"
  | "Menunggu Cek Admin"
  | "Perlu Diunggah Ulang"
  | "Opsional / Belum Diunggah";

type DocumentKey =
  | "pasFoto"
  | "fotoPostCard"
  | "aktaKelahiran"
  | "kartuKeluarga"
  | "ktpOrangTua";

interface DocumentChecklistItem {
  key: DocumentKey;
  label: string;
  fileName: string | null;
  status: DocumentStatus;
  note?: string;
}

interface NormalizedRegistration {
  registrationNumber: string;
  registrationDate: string;
  status: RegistrationStatus;
  jenisPendaftaran: string;
  namaLengkap: string;
  sekolahAsal: string;
  parentName: string;
  whatsapp: string;
  nis: string;
  entryDate: string;
  documents: DocumentChecklistItem[];
  committeeNote: string;
  isLocalSubmission?: boolean;
}

interface RawLocalRegistration {
  registrationNumber?: string;
  registrationDate?: string;
  status?: string;
  jenisPendaftaran?: string;
  namaLengkap?: string;
  sekolahAsal?: string;
  namaAyah?: string;
  namaIbu?: string;
  noHpWhatsapp?: string;
  uploadedFiles?: Partial<Record<DocumentKey, string | null>>;
}

const STORAGE_KEY = "mydolphin_spmb_registrations";

const DOCUMENT_META: readonly {
  key: DocumentKey;
  label: string;
  optional?: boolean;
}[] = [
  { key: "pasFoto", label: "Pas Foto Calon Siswa 3x4" },
  {
    key: "fotoPostCard",
    label: "Foto Post Card (Siswa / Keluarga)",
    optional: true,
  },
  { key: "aktaKelahiran", label: "Akta Kelahiran Calon Siswa" },
  { key: "kartuKeluarga", label: "Kartu Keluarga (KK)" },
  { key: "ktpOrangTua", label: "KTP Orang Tua / Wali" },
];

const DEMO_REGISTRATIONS: NormalizedRegistration[] = [
  {
    registrationNumber: "SPMB-2026-00101",
    registrationDate: "12 Mei 2026",
    status: "Diterima",
    jenisPendaftaran: "Siswa Baru (Kelas I SD)",
    namaLengkap: "Calon Siswa Demo (Diterima)",
    sekolahAsal: "TK Tunas Harapan Panjang",
    parentName: "Bapak Daniel Pratama / Ibu Grace Natalia",
    whatsapp: "081272490101",
    nis: "20260101",
    entryDate: "13 Juli 2026",
    documents: [
      {
        key: "pasFoto",
        label: "Pas Foto Calon Siswa 3x4",
        fileName: "pas-foto-3x4.jpg",
        status: "Terverifikasi",
      },
      {
        key: "fotoPostCard",
        label: "Foto Post Card (Siswa / Keluarga)",
        fileName: "foto-postcard-keluarga.jpg",
        status: "Terverifikasi",
      },
      {
        key: "aktaKelahiran",
        label: "Akta Kelahiran Calon Siswa",
        fileName: "akta-kelahiran-siswa.pdf",
        status: "Terverifikasi",
      },
      {
        key: "kartuKeluarga",
        label: "Kartu Keluarga (KK)",
        fileName: "kartu-keluarga.pdf",
        status: "Terverifikasi",
      },
      {
        key: "ktpOrangTua",
        label: "KTP Orang Tua / Wali",
        fileName: "ktp-orang-tua.jpg",
        status: "Terverifikasi",
      },
    ],
    committeeNote:
      "Selamat! Seluruh data dan berkas telah terverifikasi lengkap. Silakan melakukan daftar ulang di sekretariat SD Swasta My Dolphin Christian School dengan membawa berkas asli serta pas foto 3x4 (1 lbr) & foto post card (1 lbr).",
  },
  {
    registrationNumber: "SPMB-2026-00102",
    registrationDate: "18 Mei 2026",
    status: "Perlu Revisi Berkas",
    jenisPendaftaran: "Siswa Baru (Kelas I SD)",
    namaLengkap: "Calon Siswa Demo (Revisi)",
    sekolahAsal: "TK Pelita Kasih Bandar Lampung",
    parentName: "Bapak Hendra Wijaya / Ibu Maria Santoso",
    whatsapp: "081369120102",
    nis: "Belum ditetapkan",
    entryDate: "Menunggu kelengkapan",
    documents: [
      {
        key: "pasFoto",
        label: "Pas Foto Calon Siswa 3x4",
        fileName: "pas-foto-3x4.jpg",
        status: "Terverifikasi",
      },
      {
        key: "fotoPostCard",
        label: "Foto Post Card (Siswa / Keluarga)",
        fileName: null,
        status: "Opsional / Belum Diunggah",
      },
      {
        key: "aktaKelahiran",
        label: "Akta Kelahiran Calon Siswa",
        fileName: "akta-kelahiran-scan.jpg",
        status: "Perlu Diunggah Ulang",
        note: "Foto buram / terpotong",
      },
      {
        key: "kartuKeluarga",
        label: "Kartu Keluarga (KK)",
        fileName: "kartu-keluarga.pdf",
        status: "Terverifikasi",
      },
      {
        key: "ktpOrangTua",
        label: "KTP Orang Tua / Wali",
        fileName: "ktp-orang-tua.jpg",
        status: "Terverifikasi",
      },
    ],
    committeeNote:
      "Mohon kirimkan ulang foto/scan Akta Kelahiran yang lebih jelas ke WhatsApp Sekretariat (0812-7249-733, Ms. Dea) dengan menyertakan nomor registrasi SPMB-2026-00102.",
  },
  {
    registrationNumber: "SPMB-2026-00103",
    registrationDate: "25 Mei 2026",
    status: "Menunggu Verifikasi",
    jenisPendaftaran: "Siswa Pindahan",
    namaLengkap: "Calon Siswa Demo (Menunggu)",
    sekolahAsal: "SDN 1 Panjang",
    parentName: "Bapak Yohanes Kurniawan / Ibu Esther Rahayu",
    whatsapp: "082184330103",
    nis: "Ditetapkan setelah diterima",
    entryDate: "Menunggu verifikasi",
    documents: [
      {
        key: "pasFoto",
        label: "Pas Foto Calon Siswa 3x4",
        fileName: "pas-foto-3x4.jpg",
        status: "Menunggu Cek Admin",
      },
      {
        key: "fotoPostCard",
        label: "Foto Post Card (Siswa / Keluarga)",
        fileName: "foto-postcard.jpg",
        status: "Menunggu Cek Admin",
      },
      {
        key: "aktaKelahiran",
        label: "Akta Kelahiran Calon Siswa",
        fileName: "akta-kelahiran.pdf",
        status: "Menunggu Cek Admin",
      },
      {
        key: "kartuKeluarga",
        label: "Kartu Keluarga (KK)",
        fileName: "kartu-keluarga.pdf",
        status: "Menunggu Cek Admin",
      },
      {
        key: "ktpOrangTua",
        label: "KTP Orang Tua / Wali",
        fileName: "ktp-orang-tua.jpg",
        status: "Menunggu Cek Admin",
      },
    ],
    committeeNote:
      "Formulir dan berkas Anda telah masuk dalam antrean verifikasi panitia SPMB. Proses pemeriksaan maksimal 1 sampai 2 hari kerja.",
  },
];

const DEMO_QUICK_CHIPS: readonly {
  regNo: string;
  shortLabel: string;
}[] = [
  { regNo: "SPMB-2026-00101", shortLabel: "SPMB-2026-00101 (Diterima)" },
  { regNo: "SPMB-2026-00102", shortLabel: "SPMB-2026-00102 (Revisi)" },
  { regNo: "SPMB-2026-00103", shortLabel: "SPMB-2026-00103 (Menunggu)" },
];

const STATUS_GUIDE_ITEMS: readonly {
  title: string;
  description: string;
  icon: "clock" | "alert" | "check";
  iconBg: string;
  iconText: string;
  borderAccent: string;
  pillText: string;
  pillBg: string;
}[] = [
  {
    title: "Menunggu Verifikasi",
    description:
      "Data dan berkas sudah diterima sistem dan sedang diperiksa oleh panitia SPMB sekolah.",
    icon: "clock",
    iconBg: "bg-amber-50",
    iconText: "text-amber-600",
    borderAccent: "border-amber-200/70",
    pillText: "text-amber-700",
    pillBg: "bg-amber-50",
  },
  {
    title: "Perlu Revisi Berkas",
    description:
      "Terdapat dokumen yang kurang jelas atau perlu dilengkapi sesuai catatan panitia.",
    icon: "alert",
    iconBg: "bg-rose-50",
    iconText: "text-rose-600",
    borderAccent: "border-rose-200/70",
    pillText: "text-rose-700",
    pillBg: "bg-rose-50",
  },
  {
    title: "Diterima",
    description:
      "Verifikasi selesai, siswa dinyatakan diterima dan siap melanjutkan tahap daftar ulang.",
    icon: "check",
    iconBg: "bg-emerald-50",
    iconText: "text-emerald-600",
    borderAccent: "border-emerald-200/70",
    pillText: "text-emerald-700",
    pillBg: "bg-emerald-50",
  },
];

function normalizeStatus(rawStatus?: string): RegistrationStatus {
  if (rawStatus === "Diterima") return "Diterima";
  if (rawStatus === "Perlu Revisi Berkas") return "Perlu Revisi Berkas";
  return "Menunggu Verifikasi";
}

function normalizeLocalRecord(
  item: RawLocalRegistration
): NormalizedRegistration | null {
  const regNo = item.registrationNumber?.trim();
  if (!regNo) return null;

  const status = normalizeStatus(item.status);
  const ayah = item.namaAyah?.trim() ?? "";
  const ibu = item.namaIbu?.trim() ?? "";
  const parentParts = [ayah, ibu].filter(Boolean);
  const parentName = parentParts.length > 0 ? parentParts.join(" / ") : "-";

  const uploadedFiles = item.uploadedFiles ?? {};
  const documents: DocumentChecklistItem[] = DOCUMENT_META.map((doc) => {
    const fileName = uploadedFiles[doc.key] ?? null;
    let docStatus: DocumentStatus;

    if (fileName) {
      docStatus =
        status === "Diterima" ? "Terverifikasi" : "Menunggu Cek Admin";
    } else {
      docStatus = "Opsional / Belum Diunggah";
    }

    return {
      key: doc.key,
      label: doc.label,
      fileName,
      status: docStatus,
    };
  });

  return {
    registrationNumber: regNo,
    registrationDate: item.registrationDate?.trim() || "Terdaftar Online",
    status,
    jenisPendaftaran: item.jenisPendaftaran?.trim() || "Siswa Baru (Kelas I SD)",
    namaLengkap: item.namaLengkap?.trim() || "Calon Siswa",
    sekolahAsal: item.sekolahAsal?.trim() || "-",
    parentName,
    whatsapp: item.noHpWhatsapp?.trim() || "-",
    nis: status === "Diterima" ? "Ditetapkan saat daftar ulang" : "Ditetapkan setelah diterima",
    entryDate: status === "Diterima" ? "13 Juli 2026" : "Menunggu verifikasi",
    documents,
    committeeNote:
      "Formulir dan berkas Anda telah masuk dalam antrean verifikasi panitia SPMB. Proses pemeriksaan maksimal 1 sampai 2 hari kerja.",
    isLocalSubmission: true,
  };
}

function maskPhoneNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length < 7) {
    return rawPhone || "-";
  }
  const prefix = digits.slice(0, 4);
  const suffix = digits.slice(-3);
  return `${prefix}-****-${suffix}`;
}

function renderStatusGuideIcon(icon: "clock" | "alert" | "check") {
  if (icon === "clock") {
    return <Clock className="h-5 w-5" strokeWidth={1.9} />;
  }
  if (icon === "alert") {
    return <AlertTriangle className="h-5 w-5" strokeWidth={1.9} />;
  }
  return <CheckCircle2 className="h-5 w-5" strokeWidth={1.9} />;
}

function getStatusBadgeConfig(status: RegistrationStatus) {
  if (status === "Diterima") {
    return {
      wrapperClass:
        "border-emerald-200 bg-emerald-50 text-emerald-800",
      icon: <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />,
      noteBoxClass:
        "border-emerald-200/80 bg-emerald-50/70 text-emerald-950",
      noteTitleClass: "text-emerald-800",
    };
  }
  if (status === "Perlu Revisi Berkas") {
    return {
      wrapperClass:
        "border-rose-200 bg-rose-50 text-rose-800",
      icon: <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0" />,
      noteBoxClass:
        "border-rose-200/85 bg-rose-50/75 text-rose-950",
      noteTitleClass: "text-rose-800",
    };
  }
  return {
    wrapperClass:
      "border-amber-200 bg-amber-50 text-amber-800",
    icon: <Clock className="h-4 w-4 text-amber-600 shrink-0" />,
    noteBoxClass:
      "border-blue-200/80 bg-blue-50/65 text-slate-800",
    noteTitleClass: "text-[#1A235C]",
  };
}

function getDocumentPillClass(status: DocumentStatus): string {
  switch (status) {
    case "Terverifikasi":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "Menunggu Cek Admin":
      return "border-amber-200 bg-amber-50 text-amber-700";
    case "Perlu Diunggah Ulang":
      return "border-rose-200 bg-rose-50 text-rose-700";
    default:
      return "border-slate-200 bg-slate-100 text-slate-600";
  }
}

type SpmbTabKey = "alur-syarat" | "daftar" | "cek-status";

interface CekStatusSectionProps {
  embedded?: boolean;
  onSwitchTab?: (tab: SpmbTabKey) => void;
}

export function CekStatusSection({
  embedded = false,
  onSwitchTab,
}: CekStatusSectionProps) {
  const [localRecords, setLocalRecords] = useState<NormalizedRegistration[]>(
    []
  );
  const [query, setQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [lastSearchedQuery, setLastSearchedQuery] = useState("");
  const [result, setResult] = useState<NormalizedRegistration | null>(null);
  const [copiedRegNo, setCopiedRegNo] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;

      const normalized = parsed
        .map((entry) =>
          entry && typeof entry === "object"
            ? normalizeLocalRecord(entry as RawLocalRegistration)
            : null
        )
        .filter((entry): entry is NormalizedRegistration => entry !== null);

      const rafId = window.requestAnimationFrame(() => {
        setLocalRecords(normalized);
      });
      return () => window.cancelAnimationFrame(rafId);
    } catch {
      return undefined;
    }
  }, []);

  const allRecords: NormalizedRegistration[] = [
    ...localRecords,
    ...DEMO_REGISTRATIONS.filter(
      (demo) =>
        !localRecords.some(
          (localItem) =>
            localItem.registrationNumber.toLowerCase() ===
            demo.registrationNumber.toLowerCase()
        )
    ),
  ];

  const latestLocalRecord = localRecords[0] ?? null;

  const executeSearch = (rawTerm: string) => {
    const trimmed = rawTerm.trim();
    if (!trimmed) {
      setHasSearched(false);
      setResult(null);
      setLastSearchedQuery("");
      return;
    }

    const lowerTerm = trimmed.toLowerCase();
    const digitsTerm = trimmed.replace(/\D/g, "");

    const matched =
      allRecords.find(
        (rec) => rec.registrationNumber.toLowerCase() === lowerTerm
      ) ??
      allRecords.find((rec) => {
        if (rec.registrationNumber.toLowerCase().includes(lowerTerm)) {
          return true;
        }
        if (rec.namaLengkap.toLowerCase().includes(lowerTerm)) {
          return true;
        }
        if (digitsTerm.length >= 4) {
          const recDigits = rec.whatsapp.replace(/\D/g, "");
          if (recDigits && recDigits.includes(digitsTerm)) {
            return true;
          }
        }
        return false;
      }) ??
      null;

    setLastSearchedQuery(trimmed);
    setResult(matched);
    setHasSearched(true);
    setCopiedRegNo(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    executeSearch(query);
  };

  const handleQuickPick = (regNo: string) => {
    setQuery(regNo);
    executeSearch(regNo);
  };

  const handleClearSearch = () => {
    setQuery("");
    setHasSearched(false);
    setResult(null);
    setLastSearchedQuery("");
    setCopiedRegNo(false);
    searchInputRef.current?.focus();
  };

  const handleCopyRegNo = async (regNo: string) => {
    try {
      await navigator.clipboard.writeText(regNo);
      setCopiedRegNo(true);
      window.setTimeout(() => setCopiedRegNo(false), 2000);
    } catch {
      setCopiedRegNo(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const statusBadge = result ? getStatusBadgeConfig(result.status) : null;

  const getTimelineStages = (record: NormalizedRegistration) => {
    const isAccepted = record.status === "Diterima";
    const isRevision = record.status === "Perlu Revisi Berkas";
    const isWaiting = record.status === "Menunggu Verifikasi";

    return [
      {
        step: "Tahap 1",
        title: "Formulir Diterima",
        caption: record.registrationDate,
        state: "done" as const,
      },
      {
        step: "Tahap 2",
        title: "Verifikasi Berkas",
        caption: isAccepted
          ? "Semua berkas valid"
          : isRevision
            ? "Perlu perbaikan dokumen"
            : "Sedang diperiksa panitia",
        state: isAccepted
          ? ("done" as const)
          : isRevision
            ? ("warning" as const)
            : isWaiting
              ? ("active" as const)
              : ("pending" as const),
      },
      {
        step: "Tahap 3",
        title: "Keputusan Panitia",
        caption: isAccepted ? "Dinyatakan diterima" : "Menunggu hasil seleksi",
        state: isAccepted ? ("done" as const) : ("pending" as const),
      },
      {
        step: "Tahap 4",
        title: "Daftar Ulang & NIS",
        caption: isAccepted
          ? `Siap daftar ulang (NIS ${record.nis})`
          : "Tersedia setelah diterima",
        state: isAccepted ? ("ready" as const) : ("pending" as const),
      },
    ];
  };

  const content = (
    <>
      {/* Header Halaman */}
      {!embedded ? (
        <ScrollReveal variant="fade-up" delay={0} duration={500}>
          <div className="print:hidden">
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1A235C]">
              <SearchCheck className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Pelacakan SPMB Online</span>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Cek Status Pendaftaran &amp; Berkas
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-500">
              Masukkan Nomor Registrasi SPMB, Nama Lengkap calon siswa, atau
              Nomor WhatsApp orang tua untuk memantau hasil verifikasi panitia
              sekolah.
            </p>
          </div>
        </ScrollReveal>
      ) : null}

      {/* Kop Ringkas Khusus Cetak */}
      <div className="mb-6 hidden border-b-2 border-[#1A235C] pb-4 print:block">
        <p className="text-xs font-bold tracking-wider text-[#1A235C] uppercase">
          Bukti Pelacakan Status SPMB Online
        </p>
        <h2 className="mt-1 text-xl font-extrabold text-slate-900">
          SD SWASTA MY DOLPHIN CHRISTIAN SCHOOL
        </h2>
        <p className="mt-0.5 text-xs text-slate-600">
          Jl. Selat Malaka III Gg. Selat Sunda IV No. 9, Kec. Panjang, Kota
          Bandar Lampung. Telp/WA: 0812-7249-733
        </p>
      </div>

      {/* Kartu Pencarian Utama */}
      <ScrollReveal variant="fade-up" delay={80} duration={500}>
        <div
          className={`${
            embedded ? "mt-8" : "mt-6"
          } rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:p-6 print:hidden`}
        >
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-slate-400"
                  strokeWidth={1.9}
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Contoh: SPMB-2026-00101 atau Nama Calon Siswa..."
                  aria-label="Cari Nomor Registrasi SPMB, Nama Calon Siswa, atau Nomor WhatsApp"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pr-11 pl-11 text-sm font-medium text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#1A235C] focus:bg-white focus:ring-2 focus:ring-[#1A235C]/15 focus:outline-none"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    aria-label="Bersihkan pencarian"
                    className="absolute top-1/2 right-3 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" strokeWidth={2} />
                  </button>
                ) : null}
              </div>

              <button
                type="submit"
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1A235C] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#131b49]"
              >
                <SearchCheck className="h-4 w-4" strokeWidth={2} />
                <span>Cek Status</span>
              </button>
            </form>

            {/* Baris Chip Uji Cepat */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-400">
                Uji cepat:
              </span>

              {latestLocalRecord ? (
                <button
                  type="button"
                  onClick={() =>
                    handleQuickPick(latestLocalRecord.registrationNumber)
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-teal-200 bg-gradient-to-r from-blue-50 to-emerald-50 px-3 py-1 text-xs font-semibold text-teal-800 transition-colors hover:border-teal-300 hover:from-blue-100/80 hover:to-emerald-100/80"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>
                    Pendaftaran Terbaru Anda (
                    {latestLocalRecord.registrationNumber})
                  </span>
                </button>
              ) : null}

              {DEMO_QUICK_CHIPS.map((chip) => {
                const isSelected =
                  hasSearched &&
                  result?.registrationNumber === chip.regNo;

                return (
                  <button
                    key={chip.regNo}
                    type="button"
                    onClick={() => handleQuickPick(chip.regNo)}
                    className={
                      isSelected
                        ? "cursor-pointer rounded-full border border-[#1A235C] bg-[#1A235C] px-3 py-1 text-xs font-semibold text-white transition-colors"
                        : "cursor-pointer rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-[#1A235C]/40 hover:bg-blue-50/60 hover:text-[#1A235C]"
                    }
                  >
                    {chip.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* TAMPILAN AWAL (SEBELUM MENCARI) — PANDUAN 3 STATUS */}
        {!hasSearched ? (
          <div className="mt-6 grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
            {STATUS_GUIDE_ITEMS.map((item, idx) => (
              <ScrollReveal
                key={item.title}
                variant="fade-up"
                delay={120 + idx * 80}
                duration={550}
                className="h-full"
              >
                <div
                  className={`flex h-full flex-col justify-between rounded-2xl border bg-white p-5 shadow-xs transition-all duration-200 hover:shadow-sm sm:p-6 ${item.borderAccent}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconBg} ${item.iconText}`}
                      >
                        {renderStatusGuideIcon(item.icon)}
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${item.pillBg} ${item.pillText}`}
                      >
                        Status {idx + 1}
                      </span>
                    </div>

                    <h2 className="mt-4 text-base font-bold text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        ) : null}

        {/* TAMPILAN HASIL PELACAKAN (SAAT DATA DITEMUKAN) */}
        {hasSearched && result && statusBadge ? (
          <div key={result.registrationNumber} className="mt-6 space-y-5">
            {/* 1. Kartu Ringkasan Status Atas + Timeline 4 Tahap */}
            <ScrollReveal variant="fade-up" delay={0} duration={550}>
              <div className="rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:p-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                  {/* Kiri: Nomor Reg, Nama, Jenis, Tanggal */}
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-lg border border-blue-200/80 bg-blue-50/70 px-3 py-1 font-mono text-xs font-bold text-[#1A235C] sm:text-[13px]">
                        {result.registrationNumber}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyRegNo(result.registrationNumber)
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 transition-colors hover:border-[#1A235C]/40 hover:text-[#1A235C] print:hidden"
                      >
                        {copiedRegNo ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            <span className="text-emerald-700">Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                      {result.isLocalSubmission ? (
                        <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700">
                          Data Formulir Online Anda
                        </span>
                      ) : null}
                    </div>

                    <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                      {result.namaLengkap}
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 sm:text-[13px]">
                      <span>
                        Jenis:{" "}
                        <strong className="font-semibold text-slate-700">
                          {result.jenisPendaftaran}
                        </strong>
                      </span>
                      <span className="hidden text-slate-300 sm:inline">|</span>
                      <span>
                        Tanggal Daftar:{" "}
                        <strong className="font-semibold text-slate-700">
                          {result.registrationDate}
                        </strong>
                      </span>
                    </div>
                  </div>

                  {/* Kanan: Badge Status Besar + Tombol Cetak */}
                  <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
                    <div
                      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold sm:text-sm ${statusBadge.wrapperClass}`}
                    >
                      {statusBadge.icon}
                      <span>{result.status}</span>
                    </div>

                    <button
                      type="button"
                      onClick={handlePrint}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-[#1A235C]/40 hover:bg-slate-50 hover:text-[#1A235C] sm:text-sm print:hidden"
                    >
                      <Printer className="h-4 w-4" strokeWidth={1.9} />
                      <span>Cetak Status</span>
                    </button>
                  </div>
                </div>

                {/* Timeline Progres 4 Tahap */}
                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 lg:grid-cols-4">
                  {getTimelineStages(result).map((stage) => {
                    const isDone = stage.state === "done";
                    const isWarning = stage.state === "warning";
                    const isActive = stage.state === "active";
                    const isReady = stage.state === "ready";

                    const cardStyle = isDone
                      ? "border-emerald-200/80 bg-emerald-50/45"
                      : isWarning
                        ? "border-rose-200/85 bg-rose-50/50"
                        : isActive
                          ? "border-amber-200/85 bg-amber-50/50"
                          : isReady
                            ? "border-blue-200/85 bg-blue-50/55"
                            : "border-slate-200/80 bg-slate-50/60";

                    return (
                      <div
                        key={stage.step}
                        className={`rounded-xl border p-3.5 transition-colors ${cardStyle}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                            {stage.step}
                          </span>
                          {isDone ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                          ) : isWarning ? (
                            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                          ) : isActive ? (
                            <span className="relative flex h-3 w-3 shrink-0 items-center justify-center">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
                            </span>
                          ) : isReady ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1A235C]" />
                          ) : (
                            <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                          )}
                        </div>
                        <p className="mt-2 text-xs font-bold text-slate-900 sm:text-[13px]">
                          {stage.title}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-slate-600">
                          {stage.caption}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            {/* 2. Grid 2 Kolom Detail */}
            <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
              {/* Kolom Kiri — Data Pendaftar & Kolom Bagian Pendaftaran */}
              <ScrollReveal
                variant="fade-up"
                delay={80}
                duration={550}
                className="lg:col-span-5"
              >
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:p-6">
                  <div>
                    <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#1A235C]">
                        <User className="h-4 w-4" strokeWidth={2} />
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        Data Pendaftar &amp; Administrasi
                      </h3>
                    </div>

                    <dl className="mt-4 space-y-3 text-sm">
                      <div className="flex flex-col gap-0.5 border-b border-slate-100/90 pb-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <dt className="text-xs font-medium text-slate-500">
                          Nama Calon Siswa
                        </dt>
                        <dd className="text-xs font-bold text-slate-900 sm:text-right sm:text-[13px]">
                          {result.namaLengkap}
                        </dd>
                      </div>

                      <div className="flex flex-col gap-0.5 border-b border-slate-100/90 pb-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <dt className="text-xs font-medium text-slate-500">
                          Jenis Pendaftaran
                        </dt>
                        <dd className="text-xs font-semibold text-slate-800 sm:text-right sm:text-[13px]">
                          {result.jenisPendaftaran}
                        </dd>
                      </div>

                      <div className="flex flex-col gap-0.5 border-b border-slate-100/90 pb-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <dt className="text-xs font-medium text-slate-500">
                          Sekolah Asal
                        </dt>
                        <dd className="text-xs font-semibold text-slate-800 sm:text-right sm:text-[13px]">
                          {result.sekolahAsal}
                        </dd>
                      </div>

                      <div className="flex flex-col gap-0.5 border-b border-slate-100/90 pb-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <dt className="text-xs font-medium text-slate-500">
                          Orang Tua / Wali
                        </dt>
                        <dd className="text-xs font-semibold text-slate-800 sm:text-right sm:text-[13px]">
                          {result.parentName}
                        </dd>
                      </div>

                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                        <dt className="text-xs font-medium text-slate-500">
                          WhatsApp Terdaftar
                        </dt>
                        <dd className="font-mono text-xs font-semibold text-slate-800 sm:text-right sm:text-[13px]">
                          {maskPhoneNumber(result.whatsapp)}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Sub-kotak Bagian Pendaftaran */}
                  <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50 p-4">
                    <p className="text-[11px] font-bold tracking-wider text-[#1A235C] uppercase">
                      Diisi Bagian Pendaftaran (Admin Sekolah)
                    </p>
                    <dl className="mt-3 space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-slate-500">
                          No. Induk Siswa (NIS)
                        </dt>
                        <dd className="font-mono font-bold text-slate-900">
                          {result.nis || "Belum ditetapkan"}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-slate-500">Tanggal Pendaftaran</dt>
                        <dd className="font-semibold text-slate-800">
                          {result.registrationDate}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-slate-500">Tanggal Masuk</dt>
                        <dd className="font-semibold text-slate-800">
                          {result.entryDate || "Menunggu pengumuman"}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </ScrollReveal>

              {/* Kolom Kanan — Status Verifikasi 5 Berkas & Catatan Panitia */}
              <ScrollReveal
                variant="fade-up"
                delay={140}
                duration={550}
                className="lg:col-span-7"
              >
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:p-6">
                  <div>
                    <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#1A235C]">
                        <FileCheck2 className="h-4 w-4" strokeWidth={2} />
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        Status Kelengkapan Berkas
                      </h3>
                    </div>

                    <ul className="mt-4 divide-y divide-slate-100">
                      {result.documents.map((doc) => (
                        <li
                          key={doc.key}
                          className="flex flex-col justify-between gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                        >
                          <div className="flex min-w-0 items-start gap-2.5">
                            <FileText
                              className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                              strokeWidth={1.85}
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-800 sm:text-[13px]">
                                {doc.label}
                              </p>
                              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500">
                                {doc.fileName ? (
                                  <span className="truncate font-mono text-slate-500">
                                    {doc.fileName}
                                  </span>
                                ) : (
                                  <span className="italic text-slate-400">
                                    Tidak ada file terunggah
                                  </span>
                                )}
                                {doc.note ? (
                                  <span className="font-semibold text-rose-600">
                                    ({doc.note})
                                  </span>
                                ) : null}
                              </div>
                            </div>
                          </div>

                          <span
                            className={`inline-flex shrink-0 self-start rounded-full border px-2.5 py-1 text-[11px] font-semibold sm:self-center ${getDocumentPillClass(
                              doc.status
                            )}`}
                          >
                            {doc.status}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Kotak Catatan Panitia SPMB */}
                  <div
                    className={`mt-5 rounded-xl border p-4 ${statusBadge.noteBoxClass}`}
                  >
                    <p
                      className={`text-xs font-extrabold tracking-wide uppercase ${statusBadge.noteTitleClass}`}
                    >
                      Catatan Panitia SPMB
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed sm:text-[13px]">
                      {result.committeeNote}
                    </p>

                    {result.status === "Perlu Revisi Berkas" ? (
                      <div className="mt-3.5 print:hidden">
                        <a
                          href={`https://wa.me/628127249733?text=${encodeURIComponent(
                            `Halo Ms. Dea, saya ingin mengirim revisi berkas SPMB untuk nomor registrasi ${result.registrationNumber} (${result.namaLengkap}).`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
                        >
                          <MessageCircle className="h-4 w-4" strokeWidth={2} />
                          <span>
                            Kirim Revisi via WhatsApp (0812-7249-733, Ms. Dea)
                          </span>
                        </a>
                      </div>
                    ) : null}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* 3. Bar Riwayat Notifikasi Otomatis */}
            <ScrollReveal variant="fade-up" delay={180} duration={550}>
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-5 py-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3 sm:items-center">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100/80 text-emerald-700">
                    <BellRing className="h-5 w-5" strokeWidth={1.9} />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-emerald-950 sm:text-sm">
                      Notifikasi Otomatis WhatsApp Aktif
                    </p>
                    <p className="mt-0.5 text-xs text-emerald-800/90">
                      Pembaruan status pendaftaran otomatis dikirimkan ke nomor
                      WhatsApp terdaftar ({maskPhoneNumber(result.whatsapp)}).
                    </p>
                  </div>
                </div>

                <span className="inline-flex shrink-0 self-start rounded-full border border-emerald-200 bg-white px-3 py-1 text-[11px] font-bold text-emerald-700 sm:self-center">
                  Status Terakhir Terkirim
                </span>
              </div>
            </ScrollReveal>
          </div>
        ) : null}

        {/* TAMPILAN TIDAK DITEMUKAN */}
        {hasSearched && !result ? (
          <ScrollReveal variant="fade-up" delay={0} duration={450}>
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center sm:p-10">
              <SearchX
                className="mx-auto h-10 w-10 text-slate-400"
                strokeWidth={1.75}
              />
              <h2 className="mt-4 text-base font-extrabold text-slate-900 sm:text-lg">
                Data Pendaftaran Tidak Ditemukan
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm">
                Pencarian untuk{" "}
                <span className="font-semibold text-slate-700">
                  &ldquo;{lastSearchedQuery}&rdquo;
                </span>{" "}
                belum ditemukan. Pastikan penulisan nomor registrasi (contoh:{" "}
                <span className="font-mono font-semibold text-slate-700">
                  SPMB-2026-00101
                </span>
                ), nama lengkap calon siswa, atau nomor WhatsApp sudah benar.
              </p>

              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:border-[#1A235C]/40 hover:bg-slate-50 hover:text-[#1A235C] sm:text-sm"
                >
                  <Search className="h-4 w-4" strokeWidth={2} />
                  <span>Coba Cari Lagi</span>
                </button>

                {onSwitchTab ? (
                  <button
                    type="button"
                    onClick={() => onSwitchTab("daftar")}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1A235C] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#131b49] sm:text-sm"
                  >
                    <span>Belum Mendaftar? Daftar SPMB</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </button>
                ) : (
                  <Link
                    href="/spmb?tab=daftar"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1A235C] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#131b49] sm:text-sm"
                  >
                    <span>Belum Mendaftar? Daftar SPMB</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </Link>
                )}
              </div>
            </div>
          </ScrollReveal>
        ) : null}
    </>
  );

  if (embedded) {
    return <div>{content}</div>;
  }

  return (
    <section className="overflow-x-clip bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1380px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {content}
      </div>
    </section>
  );
}
