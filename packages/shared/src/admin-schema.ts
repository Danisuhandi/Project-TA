import { z } from "zod";
import type { SerializedRegistration } from "./spmb-types";
import type { StaffRole } from "./auth-schema";
import type { UploadFieldKey } from "./upload-rules";

export type RegistrationStatusCode =
  | "MENUNGGU_VERIFIKASI"
  | "PERLU_REVISI_BERKAS"
  | "DITERIMA";

export type DocumentStatusCode =
  | "MENUNGGU_CEK_ADMIN"
  | "TERVERIFIKASI"
  | "PERLU_DIUNGGAH_ULANG";

export const updateDocumentReviewSchema = z.object({
  key: z.enum([
    "pasFoto",
    "fotoPostCard",
    "aktaKelahiran",
    "kartuKeluarga",
    "ktpOrangTua",
  ]),
  status: z.enum([
    "MENUNGGU_CEK_ADMIN",
    "TERVERIFIKASI",
    "PERLU_DIUNGGAH_ULANG",
  ]),
  note: z.string().trim().max(300).optional().nullable(),
});

export const updateRegistrationReviewSchema = z.object({
  status: z.enum(["MENUNGGU_VERIFIKASI", "PERLU_REVISI_BERKAS", "DITERIMA"]),
  nis: z.string().trim().max(40).optional().nullable(),
  entryDate: z.string().trim().max(60).optional().nullable(),
  committeeNote: z
    .string()
    .trim()
    .min(3, "Catatan panitia minimal 3 karakter")
    .max(600),
  documents: z.array(updateDocumentReviewSchema).optional(),
});

export type UpdateRegistrationReviewInput = z.infer<
  typeof updateRegistrationReviewSchema
>;

export const updateStaffAccountSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter").max(80),
  email: z.string().trim().email("Format email tidak valid"),
  password: z
    .string()
    .trim()
    .refine((val) => val.length === 0 || val.length >= 6, {
      message: "Kata sandi minimal 6 karakter",
    })
    .optional(),
  isActive: z.boolean().optional(),
});

export type UpdateStaffAccountInput = z.infer<typeof updateStaffAccountSchema>;

export interface AdminRegistrationDocument {
  key: UploadFieldKey;
  label: string;
  required: boolean;
  fileName: string | null;
  objectKey: string | null;
  signedUrl: string | null;
  statusCode: DocumentStatusCode | null;
  statusLabel: string;
  note: string;
}

export interface AdminRegistrationListItem {
  id: string;
  registrationNumber: string;
  registrationDate: string;
  createdAtIso: string;
  statusCode: RegistrationStatusCode;
  statusLabel: string;
  jenisPendaftaran: string;
  namaLengkap: string;
  jenisKelamin: string;
  sekolahAsal: string;
  parentName: string;
  noHpWhatsapp: string;
  programMinat: string[];
  verifiedDocsCount: number;
  uploadedDocsCount: number;
}

export interface AdminRegistrationDetail extends SerializedRegistration {
  id: string;
  statusCode: RegistrationStatusCode;
  createdAtIso: string;
  updatedAtIso: string;
  golonganDarah: string;
  alamatSiswa: string;
  teleponSiswa: string;
  alamatSekolahAsal: string;
  programMinat: string[];
  tempatLahirAyah: string;
  tanggalLahirAyah: string;
  pendidikanAyah: string;
  pekerjaanAyah: string;
  kantorAyah: string;
  tempatLahirIbu: string;
  tanggalLahirIbu: string;
  pendidikanIbu: string;
  pekerjaanIbu: string;
  kantorIbu: string;
  alamatOrangTua: string;
  teleponRumah: string;
  rawNis: string;
  rawEntryDate: string;
  adminDocuments: AdminRegistrationDocument[];
}

export interface AdminOverviewStats {
  total: number;
  menungguVerifikasi: number;
  perluRevisi: number;
  diterima: number;
  totalStaff: number;
  activeStaff: number;
}

export interface StaffAccountItem {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
