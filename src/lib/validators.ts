import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

export const registerSchema = z.object({
  name: z.string().min(3, "Nama lengkap minimal 3 karakter"),
  email: z.string().email("Format email tidak valid"),
  noWhatsapp: z
    .string()
    .min(10, "Nomor WhatsApp minimal 10 digit")
    .regex(/^[0-9+]+$/, "Nomor WhatsApp hanya boleh berisi angka"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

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

export const verifikasiSchema = z.object({
  pendaftaranId: z.string().min(1),
  status: z.enum(["MENUNGGU_VERIFIKASI", "PERLU_PERBAIKAN", "DITERIMA", "DITOLAK"]),
  catatanAdmin: z.string().optional(),
});

export const knowledgeSchema = z.object({
  judul: z.string().min(3, "Judul pengetahuan wajib diisi"),
  kategori: z.string().min(2, "Kategori wajib diisi"),
  konten: z.string().min(10, "Konten informasi minimal 10 karakter"),
  isActive: z.boolean(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type BiodataInput = z.infer<typeof biodataSchema>;
export type VerifikasiInput = z.infer<typeof verifikasiSchema>;
export type KnowledgeInput = z.infer<typeof knowledgeSchema>;
