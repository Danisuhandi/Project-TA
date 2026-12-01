import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

export const berkasItemSchema = z.object({
  jenisBerkas: z.enum([
    "AKTA_KELAHIRAN",
    "KARTU_KELUARGA",
    "PAS_FOTO",
    "KTP_ORANG_TUA",
    "SURAT_KETERANGAN_TK",
  ]),
  fileName: z.string().min(1, "Nama file wajib ada"),
  fileUrl: z.string().url("URL berkas tidak valid"),
});

export const REQUIRED_BERKAS_TYPES = [
  "AKTA_KELAHIRAN",
  "KARTU_KELUARGA",
  "KTP_ORANG_TUA",
  "PAS_FOTO",
] as const;

export const biodataSchema = z.object({
  namaLengkap: z.string().min(3, "Nama lengkap calon siswa wajib diisi"),
  namaPanggilan: z.string().optional(),
  nik: z
    .string()
    .length(16, "NIK harus terdiri dari tepat 16 digit")
    .regex(/^[0-9]+$/, "NIK harus berupa angka"),
  tempatLahir: z.string().min(2, "Tempat lahir wajib diisi"),
  tanggalLahir: z.string().min(1, "Tanggal lahir wajib diisi"),
  jenisKelamin: z.enum(["LAKI_LAKI", "PEREMPUAN"]),
  agama: z.string().min(1, "Agama wajib diisi"),
  anakKe: z.number().int().min(1).optional(),
  alamat: z.string().min(10, "Alamat lengkap minimal 10 karakter"),
  namaAyah: z.string().min(3, "Nama ayah wajib diisi"),
  pekerjaanAyah: z.string().optional(),
  namaIbu: z.string().min(3, "Nama ibu wajib diisi"),
  pekerjaanIbu: z.string().optional(),
  noWhatsappOrtu: z
    .string()
    .min(10, "Nomor WhatsApp orang tua minimal 10 digit")
    .regex(/^[0-9+]+$/, "Nomor WhatsApp hanya boleh berisi angka"),
  asalTk: z.string().optional(),
});

export const publicRegistrationSchema = biodataSchema.extend({
  berkas: z
    .array(berkasItemSchema)
    .refine(
      (items) =>
        REQUIRED_BERKAS_TYPES.every((reqType) =>
          items.some((item) => item.jenisBerkas === reqType)
        ),
      {
        message:
          "Keempat berkas wajib (Akta Kelahiran, Kartu Keluarga, KTP Orang Tua, dan Pas Foto) harus diunggah.",
      }
    ),
});

export const checkStatusSchema = z.object({
  registrationCode: z
    .string()
    .trim()
    .min(5, "Masukkan Kode Pendaftaran yang valid"),
  accessPin: z
    .string()
    .trim()
    .regex(/^[0-9]{6}$/, "PIN akses harus berupa 6 digit angka"),
});

export const verifikasiSchema = z.object({
  registrationId: z.string().min(1),
  status: z.enum([
    "MENUNGGU_VERIFIKASI",
    "PERLU_PERBAIKAN",
    "DITERIMA",
    "DITOLAK",
  ]),
  catatanAdmin: z.string().optional(),
});

export const verifikasiBerkasSchema = z.object({
  berkasId: z.string().min(1),
  status: z.enum(["MENUNGGU", "VALID", "REVISI"]),
  catatan: z.string().optional(),
});

export const knowledgeSchema = z.object({
  judul: z.string().min(3, "Judul pengetahuan wajib diisi"),
  kategori: z.string().min(2, "Kategori wajib diisi"),
  konten: z.string().min(10, "Konten informasi minimal 10 karakter"),
  isActive: z.boolean(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type BerkasItemInput = z.infer<typeof berkasItemSchema>;
export type BiodataInput = z.infer<typeof biodataSchema>;
export type PublicRegistrationInput = z.infer<typeof publicRegistrationSchema>;
export type CheckStatusInput = z.infer<typeof checkStatusSchema>;
export type VerifikasiInput = z.infer<typeof verifikasiSchema>;
export type VerifikasiBerkasInput = z.infer<typeof verifikasiBerkasSchema>;
export type KnowledgeInput = z.infer<typeof knowledgeSchema>;
