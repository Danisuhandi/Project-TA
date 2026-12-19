"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileCheck2,
  FileText,
  MapPin,
  Phone,
  Printer,
  Search,
  Send,
  Sparkles,
  Trash2,
  Upload,
  User,
  UserPlus,
  Users,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type StepNumber = 1 | 2 | 3 | 4;

type UploadFieldKey =
  | "pasFoto"
  | "fotoPostCard"
  | "aktaKelahiran"
  | "kartuKeluarga"
  | "ktpOrangTua";

interface UploadedFileItem {
  name: string;
  size: number;
  type: string;
  previewUrl?: string;
}

interface DaftarFormData {
  // Langkah 1: Data Calon Siswa
  jenisPendaftaran: "Siswa Baru (Kelas I SD)" | "Siswa Pindahan";
  namaLengkap: string;
  namaPanggilan: string;
  jenisKelamin: "Laki-laki" | "Perempuan" | "";
  tempatLahir: string;
  tanggalLahir: string;
  golonganDarah: string;
  agama: string;
  alamatSiswa: string;
  teleponSiswa: string;
  sekolahAsal: string;
  alamatSekolahAsal: string;
  programMinat: string[];

  // Langkah 2: Data Orang Tua / Wali
  namaAyah: string;
  tempatLahirAyah: string;
  tanggalLahirAyah: string;
  pendidikanAyah: string;
  pekerjaanAyah: string;
  kantorAyah: string;

  namaIbu: string;
  tempatLahirIbu: string;
  tanggalLahirIbu: string;
  pendidikanIbu: string;
  pekerjaanIbu: string;
  kantorIbu: string;

  samaDenganAlamatSiswa: boolean;
  alamatOrangTua: string;
  noHpWhatsapp: string;
  teleponRumah: string;
  emailOrangTua: string;

  // Langkah 4: Pernyataan
  setujuPernyataan: boolean;
}

interface SubmittedRegistration {
  registrationNumber: string;
  registrationDate: string;
  status: string;
  jenisPendaftaran: string;
  namaLengkap: string;
  namaPanggilan: string;
  jenisKelamin: string;
  tempatLahir: string;
  tanggalLahir: string;
  agama: string;
  sekolahAsal: string;
  namaAyah: string;
  namaIbu: string;
  noHpWhatsapp: string;
  emailOrangTua: string;
  uploadedFiles: Record<UploadFieldKey, string | null>;
}

const STORAGE_KEY = "mydolphin_spmb_registrations";
const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2MB

const INITIAL_FORM_DATA: DaftarFormData = {
  jenisPendaftaran: "Siswa Baru (Kelas I SD)",
  namaLengkap: "",
  namaPanggilan: "",
  jenisKelamin: "",
  tempatLahir: "",
  tanggalLahir: "",
  golonganDarah: "Belum Diketahui",
  agama: "",
  alamatSiswa: "",
  teleponSiswa: "",
  sekolahAsal: "",
  alamatSekolahAsal: "",
  programMinat: [],

  namaAyah: "",
  tempatLahirAyah: "",
  tanggalLahirAyah: "",
  pendidikanAyah: "",
  pekerjaanAyah: "",
  kantorAyah: "",

  namaIbu: "",
  tempatLahirIbu: "",
  tanggalLahirIbu: "",
  pendidikanIbu: "",
  pekerjaanIbu: "",
  kantorIbu: "",

  samaDenganAlamatSiswa: false,
  alamatOrangTua: "",
  noHpWhatsapp: "",
  teleponRumah: "",
  emailOrangTua: "",

  setujuPernyataan: false,
};

const INITIAL_UPLOADS: Record<UploadFieldKey, UploadedFileItem | null> = {
  pasFoto: null,
  fotoPostCard: null,
  aktaKelahiran: null,
  kartuKeluarga: null,
  ktpOrangTua: null,
};

const STEPS_META: readonly { number: StepNumber; label: string }[] = [
  { number: 1, label: "Data Siswa" },
  { number: 2, label: "Data Orang Tua" },
  { number: 3, label: "Unggah Berkas" },
  { number: 4, label: "Review & Kirim" },
];

const BLOOD_TYPES = ["Belum Diketahui", "A", "B", "AB", "O"] as const;

const RELIGION_OPTIONS = [
  "Kristen Protestan",
  "Katolik",
  "Islam",
  "Hindu",
  "Buddha",
  "Konghucu",
] as const;

const EDUCATION_OPTIONS = [
  "SD",
  "SMP",
  "SMA/SMK",
  "D3",
  "S1",
  "S2",
  "S3",
  "Lainnya",
] as const;

const PROGRAM_MINAT_OPTIONS = [
  "Bahasa Inggris",
  "Mandarin",
  "Art & Craft",
] as const;

const UPLOAD_FIELDS_META: readonly {
  key: UploadFieldKey;
  label: string;
  subtitle: string;
  required: boolean;
  accept: string;
  formatLabel: string;
}[] = [
  {
    key: "pasFoto",
    label: "Pas Foto Calon Siswa 3x4",
    subtitle: "Sesuai formulir: 1 lembar pas foto berwarna terbaru",
    required: true,
    accept: "image/jpeg,image/png",
    formatLabel: "JPG / PNG • Maks. 2MB",
  },
  {
    key: "fotoPostCard",
    label: "Foto Post Card (Siswa / Keluarga)",
    subtitle: "Opsional / disarankan — sesuai formulir: 1 lembar",
    required: false,
    accept: "image/jpeg,image/png",
    formatLabel: "JPG / PNG • Maks. 2MB",
  },
  {
    key: "aktaKelahiran",
    label: "Scan / Foto Akta Kelahiran",
    subtitle: "Pastikan nama dan tanggal lahir terbaca dengan jelas",
    required: true,
    accept: "image/jpeg,image/png,application/pdf",
    formatLabel: "JPG / PNG / PDF • Maks. 2MB",
  },
  {
    key: "kartuKeluarga",
    label: "Scan / Foto Kartu Keluarga (KK)",
    subtitle: "Kartu Keluarga terbaru yang memuat data calon siswa",
    required: true,
    accept: "image/jpeg,image/png,application/pdf",
    formatLabel: "JPG / PNG / PDF • Maks. 2MB",
  },
  {
    key: "ktpOrangTua",
    label: "Scan / Foto KTP Orang Tua (Ayah / Ibu)",
    subtitle: "Identitas resmi salah satu orang tua atau wali murid",
    required: true,
    accept: "image/jpeg,image/png,application/pdf",
    formatLabel: "JPG / PNG / PDF • Maks. 2MB",
  },
];

const INPUT_BASE_CLASS =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#1A235C] focus:outline-none focus:ring-2 focus:ring-[#1A235C]/10 transition";

const INPUT_ERROR_CLASS =
  "w-full rounded-xl border border-rose-400 bg-rose-50/20 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/15 transition";

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function generateRegistrationNumber(): string {
  const randomFiveDigits = Math.floor(10000 + Math.random() * 90000);
  return `SPMB-2026-${randomFiveDigits}`;
}

function formatDateIndonesian(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatInputDate(isoDate: string): string {
  if (!isoDate) return "-";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return formatDateIndonesian(parsed);
}

function FieldLabel({
  htmlFor,
  label,
  required = false,
}: {
  htmlFor?: string;
  label: string;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-xs sm:text-[13px] font-semibold text-slate-700"
    >
      {label}
      {required && <span className="ml-1 text-rose-500">*</span>}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-rose-600">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
      <span>{message}</span>
    </p>
  );
}

type SpmbTabKey = "alur-syarat" | "daftar" | "cek-status";

interface DaftarSPMBSectionProps {
  embedded?: boolean;
  onSwitchTab?: (tab: SpmbTabKey) => void;
}

export function DaftarSPMBSection({
  embedded = false,
  onSwitchTab,
}: DaftarSPMBSectionProps) {
  const [step, setStep] = useState<StepNumber>(1);
  const [maxReachedStep, setMaxReachedStep] = useState<StepNumber>(1);
  const [formData, setFormData] = useState<DaftarFormData>(INITIAL_FORM_DATA);
  const [uploads, setUploads] =
    useState<Record<UploadFieldKey, UploadedFileItem | null>>(INITIAL_UPLOADS);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dragOverKey, setDragOverKey] = useState<UploadFieldKey | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] =
    useState<SubmittedRegistration | null>(null);
  const [copiedRegNumber, setCopiedRegNumber] = useState(false);

  const formCardRef = useRef<HTMLDivElement | null>(null);
  const previewUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    const urls = previewUrlsRef.current;
    return () => {
      for (const url of urls) {
        URL.revokeObjectURL(url);
      }
    };
  }, []);

  const scrollToFormTop = () => {
    if (!formCardRef.current) return;
    const top =
      formCardRef.current.getBoundingClientRect().top + window.scrollY - 104;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  const clearError = (fieldKey: string) => {
    setErrors((prev) => {
      if (!prev[fieldKey]) return prev;
      const next = { ...prev };
      delete next[fieldKey];
      return next;
    });
  };

  const updateField = <K extends keyof DaftarFormData>(
    key: K,
    value: DaftarFormData[K]
  ) => {
    setFormData((prev) => {
      const updated = { ...prev, [key]: value };
      if (key === "alamatSiswa" && prev.samaDenganAlamatSiswa) {
        updated.alamatOrangTua = value as string;
      }
      return updated;
    });
    clearError(key);
  };

  const toggleProgramMinat = (program: string) => {
    setFormData((prev) => {
      const exists = prev.programMinat.includes(program);
      return {
        ...prev,
        programMinat: exists
          ? prev.programMinat.filter((item) => item !== program)
          : [...prev.programMinat, program],
      };
    });
  };

  const handleSameAddressToggle = (checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      samaDenganAlamatSiswa: checked,
      alamatOrangTua: checked ? prev.alamatSiswa : prev.alamatOrangTua,
    }));
    if (checked) {
      clearError("alamatOrangTua");
    }
  };

  const handleFileAssign = (key: UploadFieldKey, file: File | null) => {
    if (!file) return;

    const meta = UPLOAD_FIELDS_META.find((item) => item.key === key);
    if (!meta) return;

    const allowedTypes = meta.accept.split(",");
    if (!allowedTypes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        [key]: `Format file tidak didukung. Gunakan ${meta.formatLabel.split(" • ")[0]}.`,
      }));
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        [key]: "Ukuran file melebihi batas maksimal 2MB.",
      }));
      return;
    }

    let previewUrl: string | undefined;
    if (file.type.startsWith("image/")) {
      previewUrl = URL.createObjectURL(file);
      previewUrlsRef.current.push(previewUrl);
    }

    setUploads((prev) => {
      const previous = prev[key];
      if (previous?.previewUrl) {
        URL.revokeObjectURL(previous.previewUrl);
      }
      return {
        ...prev,
        [key]: {
          name: file.name,
          size: file.size,
          type: file.type,
          previewUrl,
        },
      };
    });

    clearError(key);
  };

  const handleFileRemove = (key: UploadFieldKey) => {
    setUploads((prev) => {
      const previous = prev[key];
      if (previous?.previewUrl) {
        URL.revokeObjectURL(previous.previewUrl);
      }
      return { ...prev, [key]: null };
    });
  };

  const validateStep = (targetStep: StepNumber): boolean => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      if (!formData.jenisPendaftaran) {
        nextErrors.jenisPendaftaran = "Pilih jenis pendaftaran calon siswa.";
      }
      if (!formData.namaLengkap.trim()) {
        nextErrors.namaLengkap = "Nama lengkap calon siswa wajib diisi.";
      }
      if (!formData.namaPanggilan.trim()) {
        nextErrors.namaPanggilan = "Nama panggilan wajib diisi.";
      }
      if (!formData.jenisKelamin) {
        nextErrors.jenisKelamin = "Pilih jenis kelamin calon siswa.";
      }
      if (!formData.tempatLahir.trim()) {
        nextErrors.tempatLahir = "Tempat lahir wajib diisi.";
      }
      if (!formData.tanggalLahir) {
        nextErrors.tanggalLahir = "Tanggal lahir wajib diisi.";
      }
      if (!formData.agama) {
        nextErrors.agama = "Pilih agama calon siswa.";
      }
      if (!formData.alamatSiswa.trim()) {
        nextErrors.alamatSiswa = "Alamat lengkap siswa wajib diisi.";
      }
      if (!formData.sekolahAsal.trim()) {
        nextErrors.sekolahAsal =
          "Nama sekolah asal (TK/PAUD/SD sebelumnya) wajib diisi.";
      }
      if (!formData.alamatSekolahAsal.trim()) {
        nextErrors.alamatSekolahAsal = "Alamat sekolah asal wajib diisi.";
      }
    }

    if (targetStep === 2) {
      if (!formData.namaAyah.trim()) {
        nextErrors.namaAyah = "Nama lengkap ayah wajib diisi.";
      }
      if (!formData.pekerjaanAyah.trim()) {
        nextErrors.pekerjaanAyah = "Pekerjaan ayah wajib diisi.";
      }
      if (!formData.namaIbu.trim()) {
        nextErrors.namaIbu = "Nama lengkap ibu wajib diisi.";
      }
      if (!formData.pekerjaanIbu.trim()) {
        nextErrors.pekerjaanIbu = "Pekerjaan ibu wajib diisi.";
      }
      if (!formData.alamatOrangTua.trim()) {
        nextErrors.alamatOrangTua = "Alamat rumah orang tua wajib diisi.";
      }
      const digitsOnly = formData.noHpWhatsapp.replace(/[^0-9]/g, "");
      if (!digitsOnly) {
        nextErrors.noHpWhatsapp =
          "No. Handphone / WhatsApp aktif wajib diisi.";
      } else if (
        !(digitsOnly.startsWith("08") || digitsOnly.startsWith("628")) ||
        digitsOnly.length < 10 ||
        digitsOnly.length > 15
      ) {
        nextErrors.noHpWhatsapp =
          "Masukkan nomor WhatsApp yang valid (contoh: 0812xxxxxxxx).";
      }
      if (
        formData.emailOrangTua.trim() &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailOrangTua.trim())
      ) {
        nextErrors.emailOrangTua = "Format alamat email tidak valid.";
      }
    }

    if (targetStep === 3) {
      for (const field of UPLOAD_FIELDS_META) {
        if (field.required && !uploads[field.key]) {
          nextErrors[field.key] = `${field.label} wajib diunggah.`;
        }
      }
    }

    if (targetStep === 4) {
      if (!formData.setujuPernyataan) {
        nextErrors.setujuPernyataan =
          "Centang kotak pernyataan kebenaran data sebelum mengirim pendaftaran.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNextStep = () => {
    if (!validateStep(step)) {
      scrollToFormTop();
      return;
    }

    const nextStep = Math.min(4, step + 1) as StepNumber;
    setStep(nextStep);
    setMaxReachedStep((prev) =>
      nextStep > prev ? nextStep : prev
    );
    scrollToFormTop();
  };

  const handlePrevStep = () => {
    setErrors({});
    const prevStep = Math.max(1, step - 1) as StepNumber;
    setStep(prevStep);
    scrollToFormTop();
  };

  const handleJumpToStep = (target: StepNumber) => {
    if (target > maxReachedStep && target > step) return;
    setErrors({});
    setStep(target);
    scrollToFormTop();
  };

  const handleSubmitRegistration = () => {
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const record: SubmittedRegistration = {
        registrationNumber: generateRegistrationNumber(),
        registrationDate: formatDateIndonesian(new Date()),
        status: "Menunggu Verifikasi",
        jenisPendaftaran: formData.jenisPendaftaran,
        namaLengkap: formData.namaLengkap.trim(),
        namaPanggilan: formData.namaPanggilan.trim(),
        jenisKelamin: formData.jenisKelamin,
        tempatLahir: formData.tempatLahir.trim(),
        tanggalLahir: formData.tanggalLahir,
        agama: formData.agama,
        sekolahAsal: formData.sekolahAsal.trim(),
        namaAyah: formData.namaAyah.trim(),
        namaIbu: formData.namaIbu.trim(),
        noHpWhatsapp: formData.noHpWhatsapp.trim(),
        emailOrangTua: formData.emailOrangTua.trim(),
        uploadedFiles: {
          pasFoto: uploads.pasFoto?.name ?? null,
          fotoPostCard: uploads.fotoPostCard?.name ?? null,
          aktaKelahiran: uploads.aktaKelahiran?.name ?? null,
          kartuKeluarga: uploads.kartuKeluarga?.name ?? null,
          ktpOrangTua: uploads.ktpOrangTua?.name ?? null,
        },
      };

      try {
        const existingRaw = window.localStorage.getItem(STORAGE_KEY);
        const existingList: SubmittedRegistration[] = existingRaw
          ? (JSON.parse(existingRaw) as SubmittedRegistration[])
          : [];
        const updatedList = [record, ...existingList];
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
      } catch {
        // Abaikan jika penyimpanan browser dibatasi
      }

      setSubmittedRecord(record);
      setIsSubmitting(false);
      scrollToFormTop();
    }, 800);
  };

  const handleCopyRegNumber = async () => {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard.writeText(submittedRecord.registrationNumber);
      setCopiedRegNumber(true);
      window.setTimeout(() => setCopiedRegNumber(false), 2000);
    } catch {
      setCopiedRegNumber(false);
    }
  };

  const handleResetAll = () => {
    for (const url of previewUrlsRef.current) {
      URL.revokeObjectURL(url);
    }
    previewUrlsRef.current = [];
    setFormData(INITIAL_FORM_DATA);
    setUploads(INITIAL_UPLOADS);
    setErrors({});
    setStep(1);
    setMaxReachedStep(1);
    setSubmittedRecord(null);
    setCopiedRegNumber(false);
    scrollToFormTop();
  };

  const content = (
    <>
      {/* Header Halaman */}
      {!embedded ? (
        <div className="print:hidden">
          <ScrollReveal variant="fade-up" delay={0} duration={500}>
            <header className="text-left">
              <div className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 border border-blue-100 px-3 py-1.5 text-xs font-semibold text-[#1A235C]">
                <UserPlus className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>SPMB Tahun Ajaran 2026/2027</span>
              </div>

              <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Formulir Pendaftaran Murid Baru
              </h1>

              <p className="mt-1.5 text-sm text-slate-500 max-w-2xl leading-relaxed">
                Lengkapi data calon siswa, orang tua/wali, serta unggah berkas
                persyaratan dengan benar untuk mendapatkan nomor registrasi
                resmi.
              </p>
            </header>
          </ScrollReveal>
        </div>
      ) : null}

      {/* Anchor scroll formulir */}
      <div ref={formCardRef} />

      {/* TAMPILAN SUKSES & KARTU BUKTI PENDAFTARAN */}
      {submittedRecord ? (
        <div className={embedded ? "mt-8 max-w-4xl mx-auto" : "mt-6 max-w-4xl mx-auto"}>
            <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
              {/* Kop Bukti untuk Print */}
              <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="h-12 w-12 rounded-xl border border-slate-200/80 bg-white p-1.5 flex items-center justify-center shrink-0">
                    <Image
                      src="/images/P1RB.png"
                      alt="Logo SD My Dolphin Christian School"
                      width={40}
                      height={40}
                      unoptimized
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-sm sm:text-base font-extrabold text-[#1A235C]">
                      SD Swasta My Dolphin Christian School
                    </p>
                    <p className="text-xs text-slate-500">
                      Bukti Pendaftaran Online SPMB • Tahun Ajaran 2026/2027
                    </p>
                  </div>
                </div>

                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Terkirim</span>
                </span>
              </div>

              {/* Header Sukses */}
              <div className="mt-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600">
                  <CheckCircle2 className="h-8 w-8" strokeWidth={1.75} />
                </div>
                <h2 className="mt-4 text-xl sm:text-2xl font-extrabold text-slate-900">
                  Pendaftaran SPMB Berhasil Dikirim!
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
                  Simpan nomor registrasi di bawah ini untuk memantau proses
                  verifikasi berkas dan pengumuman penerimaan peserta didik
                  baru.
                </p>
              </div>

              {/* Kotak Nomor Registrasi Besar + Tombol Salin */}
              <div className="mt-6 rounded-2xl bg-[#F4F8FF] border border-blue-200/85 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <p className="text-[11px] font-bold tracking-wider uppercase text-slate-500">
                    Nomor Registrasi Resmi
                  </p>
                  <p className="mt-1 text-2xl sm:text-3xl font-extrabold font-mono tracking-wider text-[#1A235C] tabular-nums">
                    {submittedRecord.registrationNumber}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyRegNumber}
                  className="print:hidden w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#1A235C] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#13204F] transition cursor-pointer"
                >
                  {copiedRegNumber ? (
                    <>
                      <Check
                        className="h-4 w-4 text-emerald-300"
                        strokeWidth={2}
                      />
                      <span>Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" strokeWidth={1.75} />
                      <span>Salin Nomor</span>
                    </>
                  )}
                </button>
              </div>

              {/* Blok Diisi Bag. Pendaftaran / Status Sistem */}
              <div className="mt-6 rounded-2xl border border-slate-200/85 bg-slate-50/70 p-5">
                <p className="text-xs font-bold tracking-wider uppercase text-[#1A235C]">
                  Diisi Bag. Pendaftaran / Status Sistem
                </p>

                <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-[13px]">
                  <div className="rounded-xl bg-white border border-slate-200/75 p-3.5">
                    <dt className="text-slate-500">No. Registrasi</dt>
                    <dd className="mt-1 font-bold font-mono text-[#1A235C]">
                      {submittedRecord.registrationNumber}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200/75 p-3.5">
                    <dt className="text-slate-500">Tgl. Pendaftaran</dt>
                    <dd className="mt-1 font-bold text-slate-900">
                      {submittedRecord.registrationDate}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200/75 p-3.5">
                    <dt className="text-slate-500">Status Verifikasi</dt>
                    <dd className="mt-1.5">
                      <span className="inline-flex rounded-md bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                        Menunggu Verifikasi Admin
                      </span>
                    </dd>
                  </div>
                  <div className="rounded-xl bg-white border border-slate-200/75 p-3.5">
                    <dt className="text-slate-500">
                      No. Induk Siswa &amp; Tgl. Masuk
                    </dt>
                    <dd className="mt-1 font-semibold text-slate-600">
                      Ditetapkan oleh sekolah setelah diterima
                    </dd>
                  </div>
                </dl>

                {/* Ringkasan Singkat Data Pendaftar */}
                <dl className="mt-4 pt-4 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                  <div className="flex justify-between gap-3 py-1">
                    <dt className="text-slate-500">Nama Calon Siswa</dt>
                    <dd className="font-bold text-slate-900 text-right">
                      {submittedRecord.namaLengkap}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 py-1">
                    <dt className="text-slate-500">Jenis Pendaftaran</dt>
                    <dd className="font-semibold text-slate-800 text-right">
                      {submittedRecord.jenisPendaftaran}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 py-1">
                    <dt className="text-slate-500">Sekolah Asal</dt>
                    <dd className="font-semibold text-slate-800 text-right">
                      {submittedRecord.sekolahAsal}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3 py-1">
                    <dt className="text-slate-500">Orang Tua / Wali</dt>
                    <dd className="font-semibold text-slate-800 text-right">
                      {submittedRecord.namaAyah} &amp; {submittedRecord.namaIbu}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Banner Simulasi Notifikasi WhatsApp Otomatis */}
              <div className="mt-5 rounded-2xl bg-emerald-50 border border-emerald-200/90 p-4 sm:p-5 flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="text-xs sm:text-sm font-extrabold text-emerald-900">
                    Notifikasi Konfirmasi WhatsApp Otomatis
                  </p>
                  <p className="mt-1 text-xs text-emerald-800/90 leading-relaxed">
                    Konfirmasi pendaftaran beserta nomor registrasi{" "}
                    <span className="font-bold font-mono">
                      {submittedRecord.registrationNumber}
                    </span>{" "}
                    telah dijadwalkan untuk dikirim ke WhatsApp orang tua di{" "}
                    <span className="font-bold tabular-nums">
                      {submittedRecord.noHpWhatsapp}
                    </span>
                    .
                  </p>
                </div>
              </div>

              {/* 3 Tombol Aksi */}
              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1A235C] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#13204F] shadow-xs transition cursor-pointer"
                >
                  <Printer className="h-4 w-4" strokeWidth={1.75} />
                  <span>Cetak Bukti Pendaftaran</span>
                </button>

                {onSwitchTab ? (
                  <button
                    type="button"
                    onClick={() => onSwitchTab("cek-status")}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#1A235C] hover:bg-blue-100 transition cursor-pointer"
                  >
                    <Search className="h-4 w-4" strokeWidth={1.75} />
                    <span>Cek Status Pendaftaran</span>
                  </button>
                ) : (
                  <Link
                    href="/spmb?tab=cek-status"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#1A235C] hover:bg-blue-100 transition"
                  >
                    <Search className="h-4 w-4" strokeWidth={1.75} />
                    <span>Cek Status Pendaftaran</span>
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handleResetAll}
                  className="sm:ml-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition cursor-pointer"
                >
                  <UserPlus className="h-4 w-4" strokeWidth={1.75} />
                  <span>Daftar Calon Siswa Lain</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Progress Stepper Horizontal 4 Langkah */}
            <ScrollReveal variant="fade-up" delay={80} duration={500}>
              <div
                className={`${
                  embedded ? "mt-8" : "mt-6"
                } rounded-2xl bg-white border border-slate-200/85 p-4 sm:p-5 shadow-xs`}
              >
                <ol className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {STEPS_META.map((item) => {
                    const isActive = step === item.number;
                    const isCompleted =
                      item.number < step ||
                      (item.number <= maxReachedStep && item.number !== step);
                    const isClickable =
                      item.number <= maxReachedStep && item.number !== step;

                    return (
                      <li key={item.number}>
                        <button
                          type="button"
                          disabled={!isClickable}
                          onClick={() => handleJumpToStep(item.number)}
                          className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all ${
                            isActive
                              ? "bg-[#1A235C] text-white shadow-xs"
                              : isCompleted
                                ? "bg-emerald-50/75 border border-emerald-200/80 text-slate-800 hover:bg-emerald-50 cursor-pointer"
                                : "bg-slate-50 border border-slate-200/70 text-slate-400 cursor-not-allowed"
                          }`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums ${
                              isActive
                                ? "bg-white text-[#1A235C]"
                                : isCompleted
                                  ? "bg-emerald-600 text-white"
                                  : "bg-slate-200 text-slate-500"
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="h-4 w-4" strokeWidth={2.25} />
                            ) : (
                              item.number
                            )}
                          </span>

                          <div className="min-w-0">
                            <p
                              className={`text-[10px] font-bold uppercase tracking-wider ${
                                isActive
                                  ? "text-blue-200"
                                  : isCompleted
                                    ? "text-emerald-700"
                                    : "text-slate-400"
                              }`}
                            >
                              Langkah {item.number}
                            </p>
                            <p
                              className={`truncate text-xs sm:text-[13px] font-bold ${
                                isActive
                                  ? "text-white"
                                  : isCompleted
                                    ? "text-slate-900"
                                    : "text-slate-500"
                              }`}
                            >
                              {item.label}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </ScrollReveal>

            {/* Layout Utama 12 Kolom: 8 Form Kiri + 4 Sticky Sidebar Kanan */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 lg:gap-7 gap-6 items-start">
              {/* KOLOM KIRI (8): FORMULIR MULTI-STEP */}
              <div className="lg:col-span-8">
                <div
                  key={step}
                  className="rounded-2xl bg-white border border-slate-200/85 p-5 sm:p-7 shadow-xs"
                >
                  {/* LANGKAH 1 — DATA CALON SISWA */}
                  {step === 1 && (
                    <div>
                      <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1A235C] text-white">
                          <User className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                        <div>
                          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                            1. Data Calon Siswa
                          </h2>
                          <p className="text-xs text-slate-500">
                            Isi biodata calon peserta didik sesuai Akta
                            Kelahiran dan Kartu Keluarga.
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 space-y-5">
                        {/* Jenis Pendaftaran (Radio Card 2 Pilihan) */}
                        <div>
                          <FieldLabel label="Jenis Pendaftaran" required />
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {(
                              [
                                "Siswa Baru (Kelas I SD)",
                                "Siswa Pindahan",
                              ] as const
                            ).map((option) => {
                              const selected =
                                formData.jenisPendaftaran === option;
                              return (
                                <label
                                  key={option}
                                  className={`flex items-center gap-3 rounded-xl border p-3.5 cursor-pointer transition-all ${
                                    selected
                                      ? "border-[#1A235C] bg-blue-50/50 ring-2 ring-[#1A235C]/10"
                                      : "border-slate-200 bg-white hover:border-slate-300"
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name="jenisPendaftaran"
                                    value={option}
                                    checked={selected}
                                    onChange={() =>
                                      updateField("jenisPendaftaran", option)
                                    }
                                    className="h-4 w-4 accent-[#1A235C]"
                                  />
                                  <span className="text-sm font-bold text-slate-900">
                                    {option}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                          <FieldError message={errors.jenisPendaftaran} />
                        </div>

                        {/* Nama Lengkap & Nama Panggilan */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <FieldLabel
                              htmlFor="namaLengkap"
                              label="Nama Lengkap Calon Siswa"
                              required
                            />
                            <input
                              id="namaLengkap"
                              type="text"
                              value={formData.namaLengkap}
                              onChange={(e) =>
                                updateField("namaLengkap", e.target.value)
                              }
                              placeholder="Sesuai Akta Kelahiran"
                              className={
                                errors.namaLengkap
                                  ? INPUT_ERROR_CLASS
                                  : INPUT_BASE_CLASS
                              }
                            />
                            <FieldError message={errors.namaLengkap} />
                          </div>

                          <div>
                            <FieldLabel
                              htmlFor="namaPanggilan"
                              label="Nama Panggilan"
                              required
                            />
                            <input
                              id="namaPanggilan"
                              type="text"
                              value={formData.namaPanggilan}
                              onChange={(e) =>
                                updateField("namaPanggilan", e.target.value)
                              }
                              placeholder="Nama panggilan sehari-hari"
                              className={
                                errors.namaPanggilan
                                  ? INPUT_ERROR_CLASS
                                  : INPUT_BASE_CLASS
                              }
                            />
                            <FieldError message={errors.namaPanggilan} />
                          </div>
                        </div>

                        {/* Jenis Kelamin */}
                        <div>
                          <FieldLabel label="Jenis Kelamin" required />
                          <div className="flex flex-wrap items-center gap-4">
                            {(["Laki-laki", "Perempuan"] as const).map(
                              (gender) => (
                                <label
                                  key={gender}
                                  className={`inline-flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-semibold cursor-pointer transition ${
                                    formData.jenisKelamin === gender
                                      ? "border-[#1A235C] bg-blue-50/50 text-[#1A235C]"
                                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                                  }`}
                                >
                                  <input
                                    type="radio"
                                    name="jenisKelamin"
                                    value={gender}
                                    checked={formData.jenisKelamin === gender}
                                    onChange={() =>
                                      updateField("jenisKelamin", gender)
                                    }
                                    className="h-4 w-4 accent-[#1A235C]"
                                  />
                                  <span>{gender}</span>
                                </label>
                              )
                            )}
                          </div>
                          <FieldError message={errors.jenisKelamin} />
                        </div>

                        {/* Tempat Lahir & Tanggal Lahir */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <FieldLabel
                              htmlFor="tempatLahir"
                              label="Tempat Lahir"
                              required
                            />
                            <input
                              id="tempatLahir"
                              type="text"
                              value={formData.tempatLahir}
                              onChange={(e) =>
                                updateField("tempatLahir", e.target.value)
                              }
                              placeholder="Contoh: Bandar Lampung"
                              className={
                                errors.tempatLahir
                                  ? INPUT_ERROR_CLASS
                                  : INPUT_BASE_CLASS
                              }
                            />
                            <FieldError message={errors.tempatLahir} />
                          </div>

                          <div>
                            <FieldLabel
                              htmlFor="tanggalLahir"
                              label="Tanggal Lahir"
                              required
                            />
                            <input
                              id="tanggalLahir"
                              type="date"
                              value={formData.tanggalLahir}
                              onChange={(e) =>
                                updateField("tanggalLahir", e.target.value)
                              }
                              className={
                                errors.tanggalLahir
                                  ? INPUT_ERROR_CLASS
                                  : INPUT_BASE_CLASS
                              }
                            />
                            <FieldError message={errors.tanggalLahir} />
                          </div>
                        </div>

                        {/* Golongan Darah & Agama */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <FieldLabel
                              htmlFor="golonganDarah"
                              label="Golongan Darah"
                            />
                            <select
                              id="golonganDarah"
                              value={formData.golonganDarah}
                              onChange={(e) =>
                                updateField("golonganDarah", e.target.value)
                              }
                              className={INPUT_BASE_CLASS}
                            >
                              {BLOOD_TYPES.map((type) => (
                                <option key={type} value={type}>
                                  {type}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <FieldLabel htmlFor="agama" label="Agama" required />
                            <select
                              id="agama"
                              value={formData.agama}
                              onChange={(e) =>
                                updateField("agama", e.target.value)
                              }
                              className={
                                errors.agama
                                  ? INPUT_ERROR_CLASS
                                  : INPUT_BASE_CLASS
                              }
                            >
                              <option value="">-- Pilih Agama --</option>
                              {RELIGION_OPTIONS.map((religion) => (
                                <option key={religion} value={religion}>
                                  {religion}
                                </option>
                              ))}
                            </select>
                            <FieldError message={errors.agama} />
                          </div>
                        </div>

                        {/* Alamat Lengkap Siswa */}
                        <div>
                          <FieldLabel
                            htmlFor="alamatSiswa"
                            label="Alamat Lengkap Siswa"
                            required
                          />
                          <textarea
                            id="alamatSiswa"
                            rows={2}
                            value={formData.alamatSiswa}
                            onChange={(e) =>
                              updateField("alamatSiswa", e.target.value)
                            }
                            placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kota"
                            className={
                              errors.alamatSiswa
                                ? INPUT_ERROR_CLASS
                                : INPUT_BASE_CLASS
                            }
                          />
                          <FieldError message={errors.alamatSiswa} />
                        </div>

                        {/* Nomor Telepon Rumah / Siswa */}
                        <div>
                          <FieldLabel
                            htmlFor="teleponSiswa"
                            label="Nomor Telepon Rumah / Siswa (Opsional)"
                          />
                          <input
                            id="teleponSiswa"
                            type="tel"
                            value={formData.teleponSiswa}
                            onChange={(e) =>
                              updateField("teleponSiswa", e.target.value)
                            }
                            placeholder="Contoh: 0721-xxxxx atau 0812xxxxxxxx"
                            className={INPUT_BASE_CLASS}
                          />
                        </div>

                        {/* Sekolah Asal & Alamat Sekolah Asal */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <FieldLabel
                              htmlFor="sekolahAsal"
                              label="Nama Sekolah Asal (TK / PAUD / SD Sebelumnya)"
                              required
                            />
                            <input
                              id="sekolahAsal"
                              type="text"
                              value={formData.sekolahAsal}
                              onChange={(e) =>
                                updateField("sekolahAsal", e.target.value)
                              }
                              placeholder="Contoh: TK My Dolphin Bandar Lampung"
                              className={
                                errors.sekolahAsal
                                  ? INPUT_ERROR_CLASS
                                  : INPUT_BASE_CLASS
                              }
                            />
                            <FieldError message={errors.sekolahAsal} />
                          </div>

                          <div>
                            <FieldLabel
                              htmlFor="alamatSekolahAsal"
                              label="Alamat Sekolah Asal"
                              required
                            />
                            <input
                              id="alamatSekolahAsal"
                              type="text"
                              value={formData.alamatSekolahAsal}
                              onChange={(e) =>
                                updateField("alamatSekolahAsal", e.target.value)
                              }
                              placeholder="Alamat / kecamatan sekolah asal"
                              className={
                                errors.alamatSekolahAsal
                                  ? INPUT_ERROR_CLASS
                                  : INPUT_BASE_CLASS
                              }
                            />
                            <FieldError message={errors.alamatSekolahAsal} />
                          </div>
                        </div>

                        {/* Program Minat / Kelas Tambahan (Multi-Checkbox) */}
                        <div className="pt-2 border-t border-slate-100">
                          <FieldLabel label="Program Minat / Kelas Tambahan (Opsional)" />
                          <div className="flex flex-wrap gap-3">
                            {PROGRAM_MINAT_OPTIONS.map((program) => {
                              const checked =
                                formData.programMinat.includes(program);
                              return (
                                <label
                                  key={program}
                                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold cursor-pointer transition ${
                                    checked
                                      ? "border-[#1A235C] bg-blue-50/60 text-[#1A235C]"
                                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleProgramMinat(program)}
                                    className="h-4 w-4 rounded accent-[#1A235C]"
                                  />
                                  <span>{program}</span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* LANGKAH 2 — DATA ORANG TUA / WALI SISWA */}
                  {step === 2 && (
                    <div>
                      <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1A235C] text-white">
                          <Users className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                        <div>
                          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                            2. Data Orang Tua / Wali Siswa
                          </h2>
                          <p className="text-xs text-slate-500">
                            Lengkapi data ayah, ibu, serta nomor WhatsApp aktif
                            untuk notifikasi otomatis.
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 space-y-6">
                        {/* Sub-blok A: Data Ayah */}
                        <div>
                          <h3 className="inline-flex rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#1A235C]">
                            A. Data Ayah
                          </h3>

                          <div className="mt-4 space-y-4">
                            <div>
                              <FieldLabel
                                htmlFor="namaAyah"
                                label="Nama Lengkap Ayah"
                                required
                              />
                              <input
                                id="namaAyah"
                                type="text"
                                value={formData.namaAyah}
                                onChange={(e) =>
                                  updateField("namaAyah", e.target.value)
                                }
                                placeholder="Nama lengkap ayah sesuai KTP"
                                className={
                                  errors.namaAyah
                                    ? INPUT_ERROR_CLASS
                                    : INPUT_BASE_CLASS
                                }
                              />
                              <FieldError message={errors.namaAyah} />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <FieldLabel
                                  htmlFor="tempatLahirAyah"
                                  label="Tempat Lahir Ayah"
                                />
                                <input
                                  id="tempatLahirAyah"
                                  type="text"
                                  value={formData.tempatLahirAyah}
                                  onChange={(e) =>
                                    updateField(
                                      "tempatLahirAyah",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Kota kelahiran ayah"
                                  className={INPUT_BASE_CLASS}
                                />
                              </div>

                              <div>
                                <FieldLabel
                                  htmlFor="tanggalLahirAyah"
                                  label="Tanggal Lahir Ayah"
                                />
                                <input
                                  id="tanggalLahirAyah"
                                  type="date"
                                  value={formData.tanggalLahirAyah}
                                  onChange={(e) =>
                                    updateField(
                                      "tanggalLahirAyah",
                                      e.target.value
                                    )
                                  }
                                  className={INPUT_BASE_CLASS}
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <FieldLabel
                                  htmlFor="pendidikanAyah"
                                  label="Pendidikan Terakhir Ayah"
                                />
                                <select
                                  id="pendidikanAyah"
                                  value={formData.pendidikanAyah}
                                  onChange={(e) =>
                                    updateField(
                                      "pendidikanAyah",
                                      e.target.value
                                    )
                                  }
                                  className={INPUT_BASE_CLASS}
                                >
                                  <option value="">
                                    -- Pilih Pendidikan --
                                  </option>
                                  {EDUCATION_OPTIONS.map((edu) => (
                                    <option key={edu} value={edu}>
                                      {edu}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <div>
                                <FieldLabel
                                  htmlFor="pekerjaanAyah"
                                  label="Pekerjaan Ayah"
                                  required
                                />
                                <input
                                  id="pekerjaanAyah"
                                  type="text"
                                  value={formData.pekerjaanAyah}
                                  onChange={(e) =>
                                    updateField("pekerjaanAyah", e.target.value)
                                  }
                                  placeholder="Contoh: Wiraswasta / Karyawan Swasta / PNS"
                                  className={
                                    errors.pekerjaanAyah
                                      ? INPUT_ERROR_CLASS
                                      : INPUT_BASE_CLASS
                                  }
                                />
                                <FieldError message={errors.pekerjaanAyah} />
                              </div>
                            </div>

                            <div>
                              <FieldLabel
                                htmlFor="kantorAyah"
                                label="Nama & Alamat Kantor Ayah (Opsional)"
                              />
                              <input
                                id="kantorAyah"
                                type="text"
                                value={formData.kantorAyah}
                                onChange={(e) =>
                                  updateField("kantorAyah", e.target.value)
                                }
                                placeholder="Nama instansi/perusahaan dan alamat singkat"
                                className={INPUT_BASE_CLASS}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Sub-blok B: Data Ibu */}
                        <div className="border-t border-slate-100 pt-5">
                          <h3 className="inline-flex rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#1A235C]">
                            B. Data Ibu
                          </h3>

                          <div className="mt-4 space-y-4">
                            <div>
                              <FieldLabel
                                htmlFor="namaIbu"
                                label="Nama Lengkap Ibu"
                                required
                              />
                              <input
                                id="namaIbu"
                                type="text"
                                value={formData.namaIbu}
                                onChange={(e) =>
                                  updateField("namaIbu", e.target.value)
                                }
                                placeholder="Nama lengkap ibu sesuai KTP"
                                className={
                                  errors.namaIbu
                                    ? INPUT_ERROR_CLASS
                                    : INPUT_BASE_CLASS
                                }
                              />
                              <FieldError message={errors.namaIbu} />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <FieldLabel
                                  htmlFor="tempatLahirIbu"
                                  label="Tempat Lahir Ibu"
                                />
                                <input
                                  id="tempatLahirIbu"
                                  type="text"
                                  value={formData.tempatLahirIbu}
                                  onChange={(e) =>
                                    updateField(
                                      "tempatLahirIbu",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Kota kelahiran ibu"
                                  className={INPUT_BASE_CLASS}
                                />
                              </div>

                              <div>
                                <FieldLabel
                                  htmlFor="tanggalLahirIbu"
                                  label="Tanggal Lahir Ibu"
                                />
                                <input
                                  id="tanggalLahirIbu"
                                  type="date"
                                  value={formData.tanggalLahirIbu}
                                  onChange={(e) =>
                                    updateField(
                                      "tanggalLahirIbu",
                                      e.target.value
                                    )
                                  }
                                  className={INPUT_BASE_CLASS}
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <FieldLabel
                                  htmlFor="pendidikanIbu"
                                  label="Pendidikan Terakhir Ibu"
                                />
                                <select
                                  id="pendidikanIbu"
                                  value={formData.pendidikanIbu}
                                  onChange={(e) =>
                                    updateField("pendidikanIbu", e.target.value)
                                  }
                                  className={INPUT_BASE_CLASS}
                                >
                                  <option value="">
                                    -- Pilih Pendidikan --
                                  </option>
                                  {EDUCATION_OPTIONS.map((edu) => (
                                    <option key={edu} value={edu}>
                                      {edu}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <div>
                                <FieldLabel
                                  htmlFor="pekerjaanIbu"
                                  label="Pekerjaan Ibu"
                                  required
                                />
                                <input
                                  id="pekerjaanIbu"
                                  type="text"
                                  value={formData.pekerjaanIbu}
                                  onChange={(e) =>
                                    updateField("pekerjaanIbu", e.target.value)
                                  }
                                  placeholder="Contoh: Ibu Rumah Tangga / Guru / Wiraswasta"
                                  className={
                                    errors.pekerjaanIbu
                                      ? INPUT_ERROR_CLASS
                                      : INPUT_BASE_CLASS
                                  }
                                />
                                <FieldError message={errors.pekerjaanIbu} />
                              </div>
                            </div>

                            <div>
                              <FieldLabel
                                htmlFor="kantorIbu"
                                label="Nama & Alamat Kantor Ibu (Opsional)"
                              />
                              <input
                                id="kantorIbu"
                                type="text"
                                value={formData.kantorIbu}
                                onChange={(e) =>
                                  updateField("kantorIbu", e.target.value)
                                }
                                placeholder="Nama instansi/perusahaan dan alamat singkat"
                                className={INPUT_BASE_CLASS}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Sub-blok C: Alamat & Kontak Orang Tua */}
                        <div className="border-t border-slate-100 pt-5">
                          <h3 className="inline-flex rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                            C. Alamat &amp; Kontak Orang Tua (Notifikasi
                            Otomatis)
                          </h3>

                          <div className="mt-4 space-y-4">
                            <label className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-medium text-slate-700 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={formData.samaDenganAlamatSiswa}
                                onChange={(e) =>
                                  handleSameAddressToggle(e.target.checked)
                                }
                                className="h-4 w-4 rounded accent-[#1A235C]"
                              />
                              <span>Alamat rumah sama dengan alamat siswa</span>
                            </label>

                            <div>
                              <FieldLabel
                                htmlFor="alamatOrangTua"
                                label="Alamat Rumah Orang Tua"
                                required
                              />
                              <textarea
                                id="alamatOrangTua"
                                rows={2}
                                value={formData.alamatOrangTua}
                                onChange={(e) => {
                                  setFormData((prev) => ({
                                    ...prev,
                                    samaDenganAlamatSiswa: false,
                                    alamatOrangTua: e.target.value,
                                  }));
                                  clearError("alamatOrangTua");
                                }}
                                placeholder="Alamat lengkap tempat tinggal orang tua/wali"
                                className={
                                  errors.alamatOrangTua
                                    ? INPUT_ERROR_CLASS
                                    : INPUT_BASE_CLASS
                                }
                              />
                              <FieldError message={errors.alamatOrangTua} />
                            </div>

                            <div>
                              <FieldLabel
                                htmlFor="noHpWhatsapp"
                                label="No. Handphone / WhatsApp Aktif"
                                required
                              />
                              <input
                                id="noHpWhatsapp"
                                type="tel"
                                value={formData.noHpWhatsapp}
                                onChange={(e) =>
                                  updateField("noHpWhatsapp", e.target.value)
                                }
                                placeholder="Contoh: 08127249733"
                                className={
                                  errors.noHpWhatsapp
                                    ? INPUT_ERROR_CLASS
                                    : INPUT_BASE_CLASS
                                }
                              />
                              <p className="mt-1 text-[11px] text-slate-500">
                                Nomor ini akan digunakan untuk pengiriman
                                notifikasi otomatis status pendaftaran.
                              </p>
                              <FieldError message={errors.noHpWhatsapp} />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div>
                                <FieldLabel
                                  htmlFor="teleponRumah"
                                  label="Telepon Rumah (Opsional)"
                                />
                                <input
                                  id="teleponRumah"
                                  type="tel"
                                  value={formData.teleponRumah}
                                  onChange={(e) =>
                                    updateField("teleponRumah", e.target.value)
                                  }
                                  placeholder="Contoh: (0721) 31xxx"
                                  className={INPUT_BASE_CLASS}
                                />
                              </div>

                              <div>
                                <FieldLabel
                                  htmlFor="emailOrangTua"
                                  label="Alamat Email Aktif (Opsional)"
                                />
                                <input
                                  id="emailOrangTua"
                                  type="email"
                                  value={formData.emailOrangTua}
                                  onChange={(e) =>
                                    updateField("emailOrangTua", e.target.value)
                                  }
                                  placeholder="Untuk salinan bukti pendaftaran"
                                  className={
                                    errors.emailOrangTua
                                      ? INPUT_ERROR_CLASS
                                      : INPUT_BASE_CLASS
                                  }
                                />
                                <FieldError message={errors.emailOrangTua} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* LANGKAH 3 — UNGGAH BERKAS PERSYARATAN */}
                  {step === 3 && (
                    <div>
                      <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1A235C] text-white">
                          <Upload className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                        <div>
                          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                            3. Unggah Berkas Persyaratan
                          </h2>
                          <p className="text-xs text-slate-500">
                            Unggah foto atau scan dokumen persyaratan dengan
                            jelas (ukuran maksimal 2MB per berkas).
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 space-y-4">
                        {UPLOAD_FIELDS_META.map((field) => {
                          const fileItem = uploads[field.key];
                          const isDragging = dragOverKey === field.key;
                          const errorMsg = errors[field.key];

                          return (
                            <div
                              key={field.key}
                              className={`rounded-2xl border p-4 transition-all ${
                                errorMsg
                                  ? "border-rose-300 bg-rose-50/20"
                                  : isDragging
                                    ? "border-[#1A235C] bg-blue-50/40"
                                    : fileItem
                                      ? "border-emerald-200 bg-emerald-50/30"
                                      : "border-slate-200/90 bg-slate-50/40"
                              }`}
                              onDragOver={(e) => {
                                e.preventDefault();
                                setDragOverKey(field.key);
                              }}
                              onDragLeave={() => setDragOverKey(null)}
                              onDrop={(e) => {
                                e.preventDefault();
                                setDragOverKey(null);
                                const droppedFile =
                                  e.dataTransfer.files?.[0] ?? null;
                                handleFileAssign(field.key, droppedFile);
                              }}
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="min-w-0">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-xs sm:text-sm font-bold text-slate-900">
                                      {field.label}
                                      {field.required && (
                                        <span className="ml-1 text-rose-500">
                                          *
                                        </span>
                                      )}
                                    </span>
                                    <span className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                                      {field.formatLabel}
                                    </span>
                                  </div>
                                  <p className="mt-0.5 text-xs text-slate-500">
                                    {field.subtitle}
                                  </p>
                                </div>

                                {!fileItem && (
                                  <label className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-white border border-slate-200 px-3.5 py-2 text-xs font-bold text-[#1A235C] hover:bg-blue-50 hover:border-blue-200 transition cursor-pointer">
                                    <Upload
                                      className="h-3.5 w-3.5"
                                      strokeWidth={1.75}
                                    />
                                    <span>Pilih File</span>
                                    <input
                                      type="file"
                                      accept={field.accept}
                                      onChange={(e) => {
                                        handleFileAssign(
                                          field.key,
                                          e.target.files?.[0] ?? null
                                        );
                                        e.target.value = "";
                                      }}
                                      className="hidden"
                                    />
                                  </label>
                                )}
                              </div>

                              {fileItem ? (
                                <div className="mt-3.5 flex items-center justify-between gap-3 rounded-xl bg-white border border-emerald-200/80 p-3">
                                  <div className="flex items-center gap-3 min-w-0">
                                    {fileItem.previewUrl ? (
                                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                                        <Image
                                          src={fileItem.previewUrl}
                                          alt={fileItem.name}
                                          fill
                                          unoptimized
                                          className="object-cover"
                                        />
                                      </div>
                                    ) : (
                                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 border border-blue-100 text-[#1A235C]">
                                        <FileText
                                          className="h-5 w-5"
                                          strokeWidth={1.75}
                                        />
                                      </span>
                                    )}

                                    <div className="min-w-0">
                                      <p className="truncate text-xs sm:text-[13px] font-bold text-slate-900">
                                        {fileItem.name}
                                      </p>
                                      <p className="mt-0.5 text-[11px] font-medium text-emerald-700 tabular-nums">
                                        {formatFileSize(fileItem.size)} • Siap
                                        diunggah
                                      </p>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-1.5 shrink-0">
                                    <label className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 transition cursor-pointer">
                                      <span>Ganti</span>
                                      <input
                                        type="file"
                                        accept={field.accept}
                                        onChange={(e) => {
                                          handleFileAssign(
                                            field.key,
                                            e.target.files?.[0] ?? null
                                          );
                                          e.target.value = "";
                                        }}
                                        className="hidden"
                                      />
                                    </label>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleFileRemove(field.key)
                                      }
                                      aria-label={`Hapus ${field.label}`}
                                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 transition cursor-pointer"
                                    >
                                      <Trash2
                                        className="h-3.5 w-3.5"
                                        strokeWidth={1.75}
                                      />
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <label className="mt-3 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-4 py-5 text-center hover:border-[#1A235C]/50 hover:bg-blue-50/20 transition cursor-pointer">
                                  <Upload
                                    className="h-5 w-5 text-slate-400"
                                    strokeWidth={1.75}
                                  />
                                  <p className="mt-1.5 text-xs font-semibold text-slate-600">
                                    Klik untuk memilih berkas atau tarik file ke
                                    sini
                                  </p>
                                  <p className="mt-0.5 text-[11px] text-slate-400">
                                    {field.formatLabel}
                                  </p>
                                  <input
                                    type="file"
                                    accept={field.accept}
                                    onChange={(e) => {
                                      handleFileAssign(
                                        field.key,
                                        e.target.files?.[0] ?? null
                                      );
                                      e.target.value = "";
                                    }}
                                    className="hidden"
                                  />
                                </label>
                              )}

                              <FieldError message={errorMsg} />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* LANGKAH 4 — REVIEW DATA & PERNYATAAN */}
                  {step === 4 && (
                    <div>
                      <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1A235C] text-white">
                          <FileCheck2 className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                        <div>
                          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                            4. Review Data &amp; Pernyataan
                          </h2>
                          <p className="text-xs text-slate-500">
                            Periksa kembali seluruh data sebelum mengirimkan
                            formulir pendaftaran.
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 space-y-4">
                        {/* Ringkasan 1: Data Calon Siswa */}
                        <div className="rounded-2xl border border-slate-200/85 bg-slate-50/60 p-4 sm:p-5">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/70">
                            <h3 className="text-xs sm:text-sm font-extrabold text-[#1A235C]">
                              1. Data Calon Siswa
                            </h3>
                            <button
                              type="button"
                              onClick={() => handleJumpToStep(1)}
                              className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-xs font-bold text-[#1A235C] hover:bg-blue-50 transition cursor-pointer"
                            >
                              Ubah
                            </button>
                          </div>

                          <dl className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                            <div>
                              <dt className="text-slate-500">
                                Jenis Pendaftaran
                              </dt>
                              <dd className="font-bold text-slate-900">
                                {formData.jenisPendaftaran}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-slate-500">
                                Nama Lengkap / Panggilan
                              </dt>
                              <dd className="font-bold text-slate-900">
                                {formData.namaLengkap} ({formData.namaPanggilan}
                                )
                              </dd>
                            </div>
                            <div>
                              <dt className="text-slate-500">
                                Jenis Kelamin / Agama
                              </dt>
                              <dd className="font-semibold text-slate-800">
                                {formData.jenisKelamin} • {formData.agama}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-slate-500">
                                Tempat, Tanggal Lahir
                              </dt>
                              <dd className="font-semibold text-slate-800">
                                {formData.tempatLahir},{" "}
                                {formatInputDate(formData.tanggalLahir)}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-slate-500">Golongan Darah</dt>
                              <dd className="font-semibold text-slate-800">
                                {formData.golonganDarah}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-slate-500">Sekolah Asal</dt>
                              <dd className="font-semibold text-slate-800">
                                {formData.sekolahAsal} (
                                {formData.alamatSekolahAsal})
                              </dd>
                            </div>
                            <div className="sm:col-span-2">
                              <dt className="text-slate-500">Alamat Siswa</dt>
                              <dd className="font-semibold text-slate-800">
                                {formData.alamatSiswa}
                              </dd>
                            </div>
                            {formData.programMinat.length > 0 && (
                              <div className="sm:col-span-2">
                                <dt className="text-slate-500">
                                  Program Minat / Kelas Tambahan
                                </dt>
                                <dd className="font-semibold text-[#1A235C]">
                                  {formData.programMinat.join(", ")}
                                </dd>
                              </div>
                            )}
                          </dl>
                        </div>

                        {/* Ringkasan 2: Data Orang Tua */}
                        <div className="rounded-2xl border border-slate-200/85 bg-slate-50/60 p-4 sm:p-5">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/70">
                            <h3 className="text-xs sm:text-sm font-extrabold text-[#1A235C]">
                              2. Data Orang Tua / Wali
                            </h3>
                            <button
                              type="button"
                              onClick={() => handleJumpToStep(2)}
                              className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-xs font-bold text-[#1A235C] hover:bg-blue-50 transition cursor-pointer"
                            >
                              Ubah
                            </button>
                          </div>

                          <dl className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                            <div>
                              <dt className="text-slate-500">Nama Ayah</dt>
                              <dd className="font-bold text-slate-900">
                                {formData.namaAyah}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-slate-500">
                                Pekerjaan / Pendidikan Ayah
                              </dt>
                              <dd className="font-semibold text-slate-800">
                                {formData.pekerjaanAyah}
                                {formData.pendidikanAyah
                                  ? ` (${formData.pendidikanAyah})`
                                  : ""}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-slate-500">Nama Ibu</dt>
                              <dd className="font-bold text-slate-900">
                                {formData.namaIbu}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-slate-500">
                                Pekerjaan / Pendidikan Ibu
                              </dt>
                              <dd className="font-semibold text-slate-800">
                                {formData.pekerjaanIbu}
                                {formData.pendidikanIbu
                                  ? ` (${formData.pendidikanIbu})`
                                  : ""}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-slate-500">
                                WhatsApp Aktif
                              </dt>
                              <dd className="font-bold text-emerald-700 tabular-nums">
                                {formData.noHpWhatsapp}
                              </dd>
                            </div>
                            <div>
                              <dt className="text-slate-500">Email</dt>
                              <dd className="font-semibold text-slate-800">
                                {formData.emailOrangTua || "-"}
                              </dd>
                            </div>
                            <div className="sm:col-span-2">
                              <dt className="text-slate-500">
                                Alamat Orang Tua
                              </dt>
                              <dd className="font-semibold text-slate-800">
                                {formData.alamatOrangTua}
                              </dd>
                            </div>
                          </dl>
                        </div>

                        {/* Ringkasan 3: Berkas Persyaratan */}
                        <div className="rounded-2xl border border-slate-200/85 bg-slate-50/60 p-4 sm:p-5">
                          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/70">
                            <h3 className="text-xs sm:text-sm font-extrabold text-[#1A235C]">
                              3. Berkas Persyaratan Terunggah
                            </h3>
                            <button
                              type="button"
                              onClick={() => handleJumpToStep(3)}
                              className="rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-xs font-bold text-[#1A235C] hover:bg-blue-50 transition cursor-pointer"
                            >
                              Ubah
                            </button>
                          </div>

                          <ul className="mt-3 space-y-2 text-xs">
                            {UPLOAD_FIELDS_META.map((field) => {
                              const uploaded = uploads[field.key];
                              return (
                                <li
                                  key={field.key}
                                  className="flex items-center justify-between gap-3"
                                >
                                  <span className="text-slate-600">
                                    {field.label}
                                  </span>
                                  {uploaded ? (
                                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 truncate max-w-[55%]">
                                      <CheckCircle2
                                        className="h-3.5 w-3.5 shrink-0"
                                        strokeWidth={1.75}
                                      />
                                      <span className="truncate">
                                        {uploaded.name}
                                      </span>
                                    </span>
                                  ) : (
                                    <span className="text-slate-400">
                                      Tidak dilampirkan (Opsional)
                                    </span>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Kotak Pernyataan Resmi */}
                        <div
                          className={`rounded-2xl border p-4 sm:p-5 ${
                            errors.setujuPernyataan
                              ? "border-rose-300 bg-rose-50/40"
                              : "border-blue-200/80 bg-[#F4F8FF]"
                          }`}
                        >
                          <label className="flex items-start gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formData.setujuPernyataan}
                              onChange={(e) =>
                                updateField(
                                  "setujuPernyataan",
                                  e.target.checked
                                )
                              }
                              className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#1A235C]"
                            />
                            <span className="text-xs sm:text-[13px] font-medium text-slate-700 leading-relaxed">
                              Dengan mengirimkan formulir ini, saya selaku orang
                              tua/wali murid menyatakan bahwa seluruh informasi
                              yang saya tulis di formulir ini adalah benar dan
                              bersedia mengikuti semua peraturan yang ada di SD
                              Swasta My Dolphin Christian School.
                            </span>
                          </label>
                          <FieldError message={errors.setujuPernyataan} />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Footer Navigasi Langkah */}
                  <div className="mt-7 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handlePrevStep}
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
                        <span>Kembali</span>
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400">
                        <span className="text-rose-500">*</span> Wajib diisi
                      </span>
                    )}

                    {step < 4 ? (
                      <button
                        type="button"
                        onClick={handleNextStep}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A235C] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#13204F] shadow-xs transition cursor-pointer"
                      >
                        <span>Lanjut</span>
                        <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSubmitRegistration}
                        disabled={isSubmitting}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#1A235C] px-6 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#13204F] shadow-sm disabled:opacity-60 disabled:cursor-not-allowed transition cursor-pointer"
                      >
                        <Send className="h-4 w-4" strokeWidth={1.75} />
                        <span>
                          {isSubmitting
                            ? "Mengirim Pendaftaran..."
                            : "Kirim Pendaftaran SPMB"}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* KOLOM KANAN (4): PANEL INFORMASI STICKY */}
              <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
                {/* Kartu 1: Ringkasan Pendaftaran */}
                <ScrollReveal variant="fade-left" delay={100} duration={550}>
                  <div className="rounded-2xl bg-white border border-slate-200/85 p-5 sm:p-6 shadow-xs">
                    <div className="flex items-center gap-3.5">
                      <div className="h-12 w-12 rounded-xl border border-slate-200/80 bg-white p-1.5 flex items-center justify-center shrink-0">
                        <Image
                          src="/images/P1RB.png"
                          alt="Logo SD My Dolphin Christian School"
                          width={40}
                          height={40}
                          unoptimized
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-extrabold text-slate-900 leading-snug">
                          SD Swasta My Dolphin Christian School
                        </p>
                        <p className="mt-0.5 text-xs italic text-[#1A235C]">
                          &ldquo;Let&apos;s Open Your Mind With Us&rdquo;
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 rounded-xl bg-slate-50 border border-slate-200/80 p-4">
                      <p className="text-[11px] font-bold tracking-wider uppercase text-[#1A235C]">
                        Diisi Bag. Pendaftaran
                      </p>
                      <dl className="mt-3 space-y-2.5 text-xs">
                        <div className="flex items-start justify-between gap-2">
                          <dt className="text-slate-500">No. Registrasi</dt>
                          <dd className="font-semibold text-slate-800 text-right">
                            Otomatis setelah kirim
                          </dd>
                        </div>
                        <div className="flex items-start justify-between gap-2">
                          <dt className="text-slate-500">Tgl. Pendaftaran</dt>
                          <dd className="font-semibold text-slate-800 text-right">
                            Hari ini
                          </dd>
                        </div>
                        <div className="flex items-start justify-between gap-2">
                          <dt className="text-slate-500">No. Induk Siswa</dt>
                          <dd className="font-semibold text-slate-800 text-right">
                            Ditetapkan saat verifikasi
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Kartu 2: Bantuan & Kontak Sekretariat */}
                <ScrollReveal variant="fade-left" delay={160} duration={550}>
                  <div className="rounded-2xl bg-white border border-slate-200/85 p-5 sm:p-6 shadow-xs">
                    <h3 className="text-sm font-extrabold text-slate-900">
                      Bantuan &amp; Kontak Sekretariat
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                      Butuh bantuan pengisian formulir atau informasi
                      persyaratan SPMB? Hubungi kami:
                    </p>

                    <ul className="mt-4 space-y-3 text-xs text-slate-600">
                      <li className="flex items-start gap-2.5">
                        <MapPin
                          className="h-4 w-4 text-[#1A235C] shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <span className="leading-relaxed">
                          Jl. Selat Malaka III Gg. Selat Sunda IV No. 9,
                          Panjang, Bandar Lampung 35243
                        </span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Phone
                          className="h-4 w-4 text-[#1A235C] shrink-0"
                          strokeWidth={1.75}
                        />
                        <span className="tabular-nums">
                          Telp: (0721) 31944
                        </span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Phone
                          className="h-4 w-4 text-emerald-600 shrink-0"
                          strokeWidth={1.75}
                        />
                        <span className="font-semibold text-slate-800 tabular-nums">
                          WA: 0812-7249-733 (Ms. Dea)
                        </span>
                      </li>
                    </ul>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col gap-2">
                      <a
                        href="https://wa.me/628127249733"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
                      >
                        <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>Chat WhatsApp Sekretariat</span>
                      </a>

                      {onSwitchTab ? (
                        <button
                          type="button"
                          onClick={() => onSwitchTab("alur-syarat")}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-[#1A235C] hover:bg-blue-50 hover:border-blue-200 transition cursor-pointer"
                        >
                          <FileCheck2
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                          />
                          <span>Lihat Alur &amp; Persyaratan</span>
                        </button>
                      ) : (
                        <Link
                          href="/spmb?tab=alur-syarat"
                          className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-[#1A235C] hover:bg-blue-50 hover:border-blue-200 transition"
                        >
                          <FileCheck2
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                          />
                          <span>Lihat Alur &amp; Persyaratan</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </ScrollReveal>
              </aside>
            </div>
          </>
        )}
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
