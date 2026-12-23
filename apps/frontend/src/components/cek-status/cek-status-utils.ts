import type {
  DocumentStatusLabel,
  RegistrationStatusLabel,
  SerializedDocument,
  SerializedRegistration,
  UploadFieldKey,
} from "@spmb/shared";
import { DOCUMENT_META } from "./data/status-constants";

export interface RawLocalRegistration {
  registrationNumber?: string;
  registrationDate?: string;
  status?: string;
  jenisPendaftaran?: string;
  namaLengkap?: string;
  tanggalLahir?: string;
  sekolahAsal?: string;
  namaAyah?: string;
  namaIbu?: string;
  noHpWhatsapp?: string;
  uploadedFiles?: Partial<Record<UploadFieldKey, string | null>>;
}

export function normalizeStatus(rawStatus?: string): RegistrationStatusLabel {
  if (rawStatus === "Diterima") return "Diterima";
  if (rawStatus === "Perlu Revisi Berkas") return "Perlu Revisi Berkas";
  return "Menunggu Verifikasi";
}

export function normalizeLocalRecord(
  item: RawLocalRegistration
): SerializedRegistration | null {
  const regNo = item.registrationNumber?.trim();
  if (!regNo) return null;

  const status = normalizeStatus(item.status);
  const parentParts = [item.namaAyah?.trim(), item.namaIbu?.trim()].filter(
    Boolean
  );
  const uploadedFiles = item.uploadedFiles ?? {};

  const documents: SerializedDocument[] = DOCUMENT_META.map((doc) => {
    const fileName = uploadedFiles[doc.key] ?? null;
    const docStatus: DocumentStatusLabel = fileName
      ? status === "Diterima"
        ? "Terverifikasi"
        : "Menunggu Cek Admin"
      : "Opsional / Belum Diunggah";

    return {
      key: doc.key,
      label: doc.label,
      fileName,
      status: docStatus,
    };
  });

  return {
    registrationNumber: regNo,
    registrationDate: item.registrationDate?.trim() || "Terdaftar Online",
    status,
    jenisPendaftaran:
      item.jenisPendaftaran?.trim() || "Siswa Baru (Kelas I SD)",
    namaLengkap: item.namaLengkap?.trim() || "Calon Siswa",
    tanggalLahir: item.tanggalLahir?.trim() || undefined,
    sekolahAsal: item.sekolahAsal?.trim() || "-",
    parentName: parentParts.length > 0 ? parentParts.join(" / ") : "-",
    whatsapp: item.noHpWhatsapp?.trim() || "-",
    nis:
      status === "Diterima"
        ? "Ditetapkan saat daftar ulang"
        : "Ditetapkan setelah diterima",
    entryDate: status === "Diterima" ? "13 Juli 2026" : "Menunggu verifikasi",
    documents,
    committeeNote:
      "Formulir dan berkas Anda telah masuk dalam antrean verifikasi panitia SPMB. Proses pemeriksaan maksimal 1 sampai 2 hari kerja.",
    isLocalSubmission: true,
  };
}

export function maskPhoneNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length < 7) return rawPhone || "-";
  return `${digits.slice(0, 4)}-****-${digits.slice(-3)}`;
}

export function getStatusStyleConfig(status: RegistrationStatusLabel) {
  if (status === "Diterima") {
    return {
      wrapperClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
      noteBoxClass: "border-emerald-200/80 bg-emerald-50/70 text-emerald-950",
      noteTitleClass: "text-emerald-800",
    };
  }
  if (status === "Perlu Revisi Berkas") {
    return {
      wrapperClass: "border-rose-200 bg-rose-50 text-rose-800",
      noteBoxClass: "border-rose-200/85 bg-rose-50/75 text-rose-950",
      noteTitleClass: "text-rose-800",
    };
  }
  return {
    wrapperClass: "border-amber-200 bg-amber-50 text-amber-800",
    noteBoxClass: "border-blue-200/80 bg-blue-50/65 text-slate-800",
    noteTitleClass: "text-[#003696]",
  };
}

export function getDocumentPillClass(status: DocumentStatusLabel): string {
  switch (status) {
    case "Terverifikasi":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";
    case "Menunggu Cek Admin":
      return "border-amber-200 bg-amber-50 text-amber-700";
    case "Perlu Diunggah Ulang":
      return "border-rose-200 bg-rose-50 text-rose-700";
    default:
      return "border-slate-200 bg-slate-100 text-slate-600";
  }
}

export function buildTimelineStages(record: SerializedRegistration) {
  const isAccepted = record.status === "Diterima";
  const isRevision = record.status === "Perlu Revisi Berkas";
  const isWaiting = record.status === "Menunggu Verifikasi";

  return [
    {
      step: "Tahap 1",
      title: "Formulir Diterima",
      caption: record.registrationDate,
      state: "done" as const,
    },
    {
      step: "Tahap 2",
      title: "Verifikasi Berkas",
      caption: isAccepted
        ? "Semua berkas valid"
        : isRevision
          ? "Perlu perbaikan dokumen"
          : "Sedang diperiksa panitia",
      state: isAccepted
        ? ("done" as const)
        : isRevision
          ? ("warning" as const)
          : isWaiting
            ? ("active" as const)
            : ("pending" as const),
    },
    {
      step: "Tahap 3",
      title: "Keputusan Panitia",
      caption: isAccepted ? "Dinyatakan diterima" : "Menunggu hasil seleksi",
      state: isAccepted ? ("done" as const) : ("pending" as const),
    },
    {
      step: "Tahap 4",
      title: "Daftar Ulang & NIS",
      caption: isAccepted
        ? `Siap daftar ulang (NIS ${record.nis})`
        : "Tersedia setelah diterima",
      state: isAccepted ? ("ready" as const) : ("pending" as const),
    },
  ];
}
