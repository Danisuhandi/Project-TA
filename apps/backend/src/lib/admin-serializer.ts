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
  type AdminRegistrationDetail,
  type AdminRegistrationDocument,
  type AdminRegistrationListItem,
  type DocumentStatusCode,
  type RegistrationStatusCode,
} from "@spmb/shared";
import { getSpmbFileSignedUrl } from "@spmb/storage";
import { serializeRegistrationWithSignedUrls } from "./registration-serializer";

function mapStatusLabel(status: RegistrationStatus): string {
  switch (status) {
    case "DITERIMA":
      return "Diterima";
    case "PERLU_REVISI_BERKAS":
      return "Perlu Revisi Berkas";
    default:
      return "Menunggu Verifikasi";
  }
}

function mapDocStatusLabel(status: DocumentVerificationStatus): string {
  switch (status) {
    case "TERVERIFIKASI":
      return "Terverifikasi";
    case "PERLU_DIUNGGAH_ULANG":
      return "Perlu Diunggah Ulang";
    default:
      return "Menunggu Cek Admin";
  }
}

export function serializeAdminListItem(
  record: Registration & { documents: RegistrationDocument[] }
): AdminRegistrationListItem {
  const parentParts = [record.namaAyah, record.namaIbu].filter(Boolean);
  const verifiedDocsCount = record.documents.filter(
    (doc) => doc.status === "TERVERIFIKASI"
  ).length;

  return {
    id: record.id,
    registrationNumber: record.registrationNumber,
    registrationDate: formatDateIndonesian(record.createdAt),
    createdAtIso: record.createdAt.toISOString(),
    statusCode: record.status as RegistrationStatusCode,
    statusLabel: mapStatusLabel(record.status),
    jenisPendaftaran: record.jenisPendaftaran,
    namaLengkap: record.namaLengkap,
    jenisKelamin: record.jenisKelamin,
    sekolahAsal: record.sekolahAsal,
    parentName: parentParts.length > 0 ? parentParts.join(" / ") : "-",
    noHpWhatsapp: record.noHpWhatsapp,
    programMinat: record.programMinat,
    verifiedDocsCount,
    uploadedDocsCount: record.documents.length,
  };
}

export async function serializeAdminDetail(
  record: Registration & { documents: RegistrationDocument[] }
): Promise<AdminRegistrationDetail> {
  const base = await serializeRegistrationWithSignedUrls(record);
  const docsByKey = new Map(record.documents.map((doc) => [doc.docKey, doc]));

  const adminDocuments: AdminRegistrationDocument[] = await Promise.all(
    UPLOAD_FIELD_KEYS.map(async (fieldKey) => {
      const rule = UPLOAD_FIELD_RULES[fieldKey];
      const doc = docsByKey.get(rule.prismaKey);
      if (!doc) {
        return {
          key: fieldKey,
          label: rule.label,
          required: rule.required,
          fileName: null,
          objectKey: null,
          signedUrl: null,
          statusCode: null,
          statusLabel: "Belum Diunggah",
          note: "",
        };
      }

      const signedUrl = await getSpmbFileSignedUrl(doc.objectKey, 3600);
      return {
        key: fieldKey,
        label: rule.label,
        required: rule.required,
        fileName: doc.fileName,
        objectKey: doc.objectKey,
        signedUrl,
        statusCode: doc.status as DocumentStatusCode,
        statusLabel: mapDocStatusLabel(doc.status),
        note: doc.note ?? "",
      };
    })
  );

  return {
    ...base,
    id: record.id,
    statusCode: record.status as RegistrationStatusCode,
    createdAtIso: record.createdAt.toISOString(),
    updatedAtIso: record.updatedAt.toISOString(),
    golonganDarah: record.golonganDarah,
    alamatSiswa: record.alamatSiswa,
    teleponSiswa: record.teleponSiswa ?? "",
    alamatSekolahAsal: record.alamatSekolahAsal,
    programMinat: record.programMinat,
    tempatLahirAyah: record.tempatLahirAyah ?? "",
    tanggalLahirAyah: record.tanggalLahirAyah ?? "",
    pendidikanAyah: record.pendidikanAyah ?? "",
    pekerjaanAyah: record.pekerjaanAyah,
    kantorAyah: record.kantorAyah ?? "",
    tempatLahirIbu: record.tempatLahirIbu ?? "",
    tanggalLahirIbu: record.tanggalLahirIbu ?? "",
    pendidikanIbu: record.pendidikanIbu ?? "",
    pekerjaanIbu: record.pekerjaanIbu,
    kantorIbu: record.kantorIbu ?? "",
    alamatOrangTua: record.alamatOrangTua,
    teleponRumah: record.teleponRumah ?? "",
    rawNis: record.nis ?? "",
    rawEntryDate: record.entryDate ?? "",
    adminDocuments,
  };
}
