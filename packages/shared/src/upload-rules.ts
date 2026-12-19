import { z } from "zod";

export type UploadFieldKey =
  | "pasFoto"
  | "fotoPostCard"
  | "aktaKelahiran"
  | "kartuKeluarga"
  | "ktpOrangTua";

export type PrismaDocumentKey =
  | "PAS_FOTO"
  | "FOTO_POST_CARD"
  | "AKTA_KELAHIRAN"
  | "KARTU_KELUARGA"
  | "KTP_ORANG_TUA";

export const MAX_UPLOAD_FILE_BYTES = 2 * 1024 * 1024; // 2MB

export const UPLOAD_FIELD_RULES: Record<
  UploadFieldKey,
  {
    prismaKey: PrismaDocumentKey;
    label: string;
    required: boolean;
    allowedTypes: readonly string[];
  }
> = {
  pasFoto: {
    prismaKey: "PAS_FOTO",
    label: "Pas Foto Calon Siswa 3x4",
    required: true,
    allowedTypes: ["image/jpeg", "image/png"],
  },
  fotoPostCard: {
    prismaKey: "FOTO_POST_CARD",
    label: "Foto Post Card (Siswa / Keluarga)",
    required: false,
    allowedTypes: ["image/jpeg", "image/png"],
  },
  aktaKelahiran: {
    prismaKey: "AKTA_KELAHIRAN",
    label: "Akta Kelahiran Calon Siswa",
    required: true,
    allowedTypes: ["image/jpeg", "image/png", "application/pdf"],
  },
  kartuKeluarga: {
    prismaKey: "KARTU_KELUARGA",
    label: "Kartu Keluarga (KK)",
    required: true,
    allowedTypes: ["image/jpeg", "image/png", "application/pdf"],
  },
  ktpOrangTua: {
    prismaKey: "KTP_ORANG_TUA",
    label: "KTP Orang Tua / Wali",
    required: true,
    allowedTypes: ["image/jpeg", "image/png", "application/pdf"],
  },
};

export const UPLOAD_FIELD_KEYS = Object.keys(
  UPLOAD_FIELD_RULES
) as UploadFieldKey[];

export function isUploadFieldKey(value: string): value is UploadFieldKey {
  return value in UPLOAD_FIELD_RULES;
}

export function validateUploadFile(
  fieldKey: UploadFieldKey,
  file: { type: string; size: number }
): string | null {
  const rule = UPLOAD_FIELD_RULES[fieldKey];
  if (!rule.allowedTypes.includes(file.type)) {
    return `Format file ${rule.label} tidak didukung (${file.type || "tidak dikenal"}).`;
  }
  if (file.size <= 0) {
    return `File ${rule.label} kosong.`;
  }
  if (file.size > MAX_UPLOAD_FILE_BYTES) {
    return `Ukuran file ${rule.label} melebihi batas maksimal 2MB.`;
  }
  return null;
}

export const uploadedObjectRefSchema = z.object({
  objectKey: z.string().startsWith("spmb/"),
  fileName: z.string().min(1),
  contentType: z.string().min(1),
  fileSize: z.number().int().positive().max(MAX_UPLOAD_FILE_BYTES),
});

export type UploadedObjectRef = z.infer<typeof uploadedObjectRefSchema>;
