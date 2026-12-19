import type { UploadFieldKey } from "./upload-rules";

export type SpmbTabKey = "alur-syarat" | "daftar" | "cek-status";

export type RegistrationStatusLabel =
  | "Diterima"
  | "Perlu Revisi Berkas"
  | "Menunggu Verifikasi";

export type DocumentStatusLabel =
  | "Terverifikasi"
  | "Menunggu Cek Admin"
  | "Perlu Diunggah Ulang"
  | "Opsional / Belum Diunggah";

export interface SerializedDocument {
  key: UploadFieldKey;
  label: string;
  fileName: string | null;
  objectKey?: string | null;
  signedUrl?: string | null;
  status: DocumentStatusLabel;
  note?: string;
}

export interface SerializedRegistration {
  id?: string;
  registrationNumber: string;
  registrationDate: string;
  status: RegistrationStatusLabel;
  jenisPendaftaran: string;
  namaLengkap: string;
  namaPanggilan?: string;
  jenisKelamin?: string;
  tempatLahir?: string;
  tanggalLahir?: string;
  agama?: string;
  sekolahAsal: string;
  namaAyah?: string;
  namaIbu?: string;
  parentName: string;
  noHpWhatsapp?: string;
  whatsapp: string;
  emailOrangTua?: string;
  nis: string;
  entryDate: string;
  committeeNote: string;
  uploadedFiles?: Record<UploadFieldKey, string | null>;
  documents: SerializedDocument[];
  isLocalSubmission?: boolean;
}

export function formatDateIndonesian(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}
