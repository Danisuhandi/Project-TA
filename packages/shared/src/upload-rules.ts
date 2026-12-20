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

export function hasValidFileSignature(
  bytes: Uint8Array,
  mimeType: string
): boolean {
  if (mimeType === "image/jpeg") {
    return (
      bytes.length >= 3 &&
      bytes[0] === 0xff &&
      bytes[1] === 0xd8 &&
      bytes[2] === 0xff
    );
  }
  if (mimeType === "image/png") {
    return (
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47 &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a
    );
  }
  if (mimeType === "image/webp") {
    return (
      bytes.length >= 12 &&
      bytes[0] === 0x52 &&
      bytes[1] === 0x49 &&
      bytes[2] === 0x46 &&
      bytes[3] === 0x46 &&
      bytes[8] === 0x57 &&
      bytes[9] === 0x45 &&
      bytes[10] === 0x42 &&
      bytes[11] === 0x50
    );
  }
  if (mimeType === "application/pdf") {
    return (
      bytes.length >= 5 &&
      bytes[0] === 0x25 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x44 &&
      bytes[3] === 0x46 &&
      bytes[4] === 0x2d
    );
  }
  return false;
}

export const uploadedObjectRefSchema = z.object({
  objectKey: z.string().startsWith("spmb/"),
  fileName: z.string().min(1),
  contentType: z.string().min(1),
  fileSize: z.number().int().positive().max(MAX_UPLOAD_FILE_BYTES),
});

export type UploadedObjectRef = z.infer<typeof uploadedObjectRefSchema>;
