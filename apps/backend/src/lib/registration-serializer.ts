import type {
  DocumentVerificationStatus,
  Registration,
  RegistrationDocument,
  RegistrationStatus,
} from "@spmb/db";
import {
  formatDateIndonesian,
  UPLOAD_FIELD_KEYS,
  UPLOAD_FIELD_RULES,
  type DocumentStatusLabel,
  type RegistrationStatusLabel,
  type SerializedRegistration,
  type UploadFieldKey,
} from "@spmb/shared";
import { getSpmbFileSignedUrl } from "@spmb/storage";

function mapRegistrationStatusLabel(
  status: RegistrationStatus
): RegistrationStatusLabel {
  switch (status) {
    case "DITERIMA":
      return "Diterima";
    case "PERLU_REVISI_BERKAS":
      return "Perlu Revisi Berkas";
    default:
      return "Menunggu Verifikasi";
  }
}

function mapDocumentStatusLabel(
  status: DocumentVerificationStatus
): DocumentStatusLabel {
  switch (status) {
    case "TERVERIFIKASI":
      return "Terverifikasi";
    case "PERLU_DIUNGGAH_ULANG":
      return "Perlu Diunggah Ulang";
    default:
      return "Menunggu Cek Admin";
  }
}

export async function serializeRegistrationWithSignedUrls(
  record: Registration & { documents: RegistrationDocument[] },
  defaultEntryLabel = "Menunggu daftar ulang"
): Promise<SerializedRegistration> {
  const statusLabel = mapRegistrationStatusLabel(record.status);
  const docsByPrismaKey = new Map(
    record.documents.map((doc) => [doc.docKey, doc])
  );

  const documents = await Promise.all(
    UPLOAD_FIELD_KEYS.map(async (fieldKey) => {
      const rule = UPLOAD_FIELD_RULES[fieldKey];
      const doc = docsByPrismaKey.get(rule.prismaKey);

      if (!doc) {
        return {
          key: fieldKey,
          label: rule.label,
          fileName: null as string | null,
          objectKey: null as string | null,
          signedUrl: null as string | null,
          status: "Opsional / Belum Diunggah" as const,
          note: undefined as string | undefined,
        };
      }

      const signedUrl = await getSpmbFileSignedUrl(doc.objectKey, 3600);

      return {
        key: fieldKey,
        label: rule.label,
        fileName: doc.fileName,
        objectKey: doc.objectKey,
        signedUrl,
        status: mapDocumentStatusLabel(doc.status),
        note: doc.note ?? undefined,
      };
    })
  );

  const uploadedFiles = Object.fromEntries(
    documents.map((doc) => [doc.key, doc.fileName])
  ) as Record<UploadFieldKey, string | null>;

  const parentParts = [record.namaAyah, record.namaIbu].filter(Boolean);

  return {
    id: record.id,
    registrationNumber: record.registrationNumber,
    registrationDate: formatDateIndonesian(record.createdAt),
    status: statusLabel,
    jenisPendaftaran: record.jenisPendaftaran,
    namaLengkap: record.namaLengkap,
    namaPanggilan: record.namaPanggilan,
    jenisKelamin: record.jenisKelamin,
    tempatLahir: record.tempatLahir,
    tanggalLahir: record.tanggalLahir,
    agama: record.agama,
    sekolahAsal: record.sekolahAsal,
    namaAyah: record.namaAyah,
    namaIbu: record.namaIbu,
    parentName: parentParts.length > 0 ? parentParts.join(" / ") : "-",
    noHpWhatsapp: record.noHpWhatsapp,
    whatsapp: record.noHpWhatsapp,
    emailOrangTua: record.emailOrangTua ?? "",
    nis:
      record.nis ??
      (statusLabel === "Diterima"
        ? "Ditetapkan saat daftar ulang"
        : "Ditetapkan setelah diterima"),
    entryDate:
      record.entryDate ??
      (statusLabel === "Diterima" ? defaultEntryLabel : "Menunggu verifikasi"),
    committeeNote: record.committeeNote,
    uploadedFiles,
    documents,
  };
}
