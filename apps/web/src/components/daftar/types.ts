import type { SerializedRegistration, UploadFieldKey } from "@spmb/shared";

export type StepNumber = 1 | 2 | 3 | 4;

export interface UploadedFileItem {
  name: string;
  size: number;
  type: string;
  file: File;
  previewUrl?: string;
}

export interface DaftarFormData {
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

  setujuPernyataan: boolean;
}

export type SubmittedRegistration = SerializedRegistration;
export type UploadsMap = Record<UploadFieldKey, UploadedFileItem | null>;
