import { z } from "zod";

export const MAX_ACADEMIC_FILE_BYTES = 10 * 1024 * 1024; // 10MB

export const ACADEMIC_ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export type AcademicPreviewMode = "pdf" | "image" | "placeholder";

export function validateAcademicFile(file: {
  type: string;
  size: number;
}): string | null {
  if (
    !(ACADEMIC_ALLOWED_TYPES as readonly string[]).includes(file.type)
  ) {
    return "Format file harus PDF, JPG, PNG, atau WEBP.";
  }
  if (file.size <= 0) {
    return "File yang dipilih kosong.";
  }
  if (file.size > MAX_ACADEMIC_FILE_BYTES) {
    return "Ukuran file maksimal 10MB.";
  }
  return null;
}

const optionalFileFields = {
  objectKey: z
    .string()
    .startsWith("academic/", "Object key dokumen tidak valid.")
    .nullable()
    .optional(),
  fileName: z.string().trim().max(200).nullable().optional(),
  contentType: z.string().trim().max(100).nullable().optional(),
  fileSize: z
    .number()
    .int()
    .positive()
    .max(MAX_ACADEMIC_FILE_BYTES)
    .nullable()
    .optional(),
};

export const createAcademicDocSchema = z.object({
  title: z.string().trim().min(3, "Judul dokumen minimal 3 karakter.").max(160),
  category: z.string().trim().min(2).max(60).default("Kalender Akademik"),
  academicYear: z
    .string()
    .trim()
    .min(4, "Tahun ajaran wajib diisi.")
    .max(40),
  semester: z.string().trim().min(2, "Semester wajib diisi.").max(60),
  pageCountLabel: z.string().trim().min(1).max(40).default("1 Halaman"),
  isPublished: z.boolean().default(true),
  sortOrder: z.number().int().min(0).max(999).default(0),
  ...optionalFileFields,
});

export const updateAcademicDocSchema = createAcademicDocSchema.partial();

export type CreateAcademicDocInput = z.infer<typeof createAcademicDocSchema>;
export type UpdateAcademicDocInput = z.infer<typeof updateAcademicDocSchema>;

export interface SerializedAcademicDocument {
  id: string;
  title: string;
  category: string;
  academicYear: string;
  semester: string;
  pageCountLabel: string;
  previewMode: AcademicPreviewMode;
  fileUrl: string | null;
  objectKey: string | null;
  fileName: string | null;
  contentType: string | null;
  fileSize: number | null;
  isPublished: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}
