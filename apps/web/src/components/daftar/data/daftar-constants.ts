import {
  formatDateIndonesian,
  MAX_UPLOAD_FILE_BYTES,
  type UploadFieldKey,
} from "@spmb/shared";
import type { DaftarFormData, StepNumber, UploadsMap } from "../types";

export const STORAGE_KEY = "mydolphin_spmb_registrations";
export const MAX_FILE_SIZE_BYTES = MAX_UPLOAD_FILE_BYTES;

export const INITIAL_FORM_DATA: DaftarFormData = {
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

export const INITIAL_UPLOADS: UploadsMap = {
  pasFoto: null,
  fotoPostCard: null,
  aktaKelahiran: null,
  kartuKeluarga: null,
  ktpOrangTua: null,
};

export const STEPS_META: readonly { number: StepNumber; label: string }[] = [
  { number: 1, label: "Data Siswa" },
  { number: 2, label: "Data Orang Tua" },
  { number: 3, label: "Unggah Berkas" },
  { number: 4, label: "Review & Kirim" },
];

export const BLOOD_TYPES = ["Belum Diketahui", "A", "B", "AB", "O"] as const;

export const RELIGION_OPTIONS = [
  "Kristen Protestan",
  "Katolik",
  "Islam",
  "Hindu",
  "Buddha",
  "Konghucu",
] as const;

export const EDUCATION_OPTIONS = [
  "SD",
  "SMP",
  "SMA/SMK",
  "D3",
  "S1",
  "S2",
  "S3",
  "Lainnya",
] as const;

export const PROGRAM_MINAT_OPTIONS = [
  "Bahasa Inggris",
  "Mandarin",
  "Art & Craft",
] as const;

export const UPLOAD_FIELDS_META: readonly {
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
    formatLabel: "JPG / PNG, Maks. 2MB",
  },
  {
    key: "fotoPostCard",
    label: "Foto Post Card (Siswa / Keluarga)",
    subtitle: "Opsional atau disarankan, sesuai formulir 1 lembar",
    required: false,
    accept: "image/jpeg,image/png",
    formatLabel: "JPG / PNG, Maks. 2MB",
  },
  {
    key: "aktaKelahiran",
    label: "Scan / Foto Akta Kelahiran",
    subtitle: "Pastikan nama dan tanggal lahir terbaca dengan jelas",
    required: true,
    accept: "image/jpeg,image/png,application/pdf",
    formatLabel: "JPG / PNG / PDF, Maks. 2MB",
  },
  {
    key: "kartuKeluarga",
    label: "Scan / Foto Kartu Keluarga (KK)",
    subtitle: "Kartu Keluarga terbaru yang memuat data calon siswa",
    required: true,
    accept: "image/jpeg,image/png,application/pdf",
    formatLabel: "JPG / PNG / PDF, Maks. 2MB",
  },
  {
    key: "ktpOrangTua",
    label: "Scan / Foto KTP Orang Tua (Ayah / Ibu)",
    subtitle: "Identitas resmi salah satu orang tua atau wali murid",
    required: true,
    accept: "image/jpeg,image/png,application/pdf",
    formatLabel: "JPG / PNG / PDF, Maks. 2MB",
  },
];

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatInputDate(isoDate: string): string {
  if (!isoDate) return "-";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return formatDateIndonesian(parsed);
}
