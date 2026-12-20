import * as XLSX from "xlsx";
import type {
  AdminRegistrationDetail,
  DocumentStatusCode,
  RegistrationStatusCode,
} from "@spmb/shared";

export type AdminSectionKey = "overview" | "registrations" | "rbac";

export const STATUS_BADGE_STYLE: Record<RegistrationStatusCode, string> = {
  MENUNGGU_VERIFIKASI:
    "bg-amber-50/90 text-amber-800 ring-1 ring-amber-200/80",
  PERLU_REVISI_BERKAS: "bg-rose-50/90 text-rose-700 ring-1 ring-rose-200/80",
  DITERIMA: "bg-emerald-50/90 text-emerald-700 ring-1 ring-emerald-200/80",
};

export const STATUS_DOT_STYLE: Record<RegistrationStatusCode, string> = {
  MENUNGGU_VERIFIKASI: "bg-amber-500",
  PERLU_REVISI_BERKAS: "bg-rose-500",
  DITERIMA: "bg-emerald-500",
};

export const STATUS_LABEL_SHORT: Record<RegistrationStatusCode, string> = {
  MENUNGGU_VERIFIKASI: "Menunggu",
  PERLU_REVISI_BERKAS: "Perlu Revisi",
  DITERIMA: "Diterima",
};

export const DOC_STATUS_OPTIONS: readonly {
  value: DocumentStatusCode;
  label: string;
}[] = [
  { value: "MENUNGGU_CEK_ADMIN", label: "Menunggu Cek" },
  { value: "TERVERIFIKASI", label: "Terverifikasi" },
  { value: "PERLU_DIUNGGAH_ULANG", label: "Unggah Ulang" },
];

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "MD";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function formatWhatsAppLink(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "#";
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${normalized}`;
}

export function exportRegistrationsToExcel(
  items: AdminRegistrationDetail[]
): void {
  const rows = items.map((item, idx) => ({
    No: idx + 1,
    "No. Registrasi": item.registrationNumber,
    "Tanggal Daftar": item.registrationDate,
    Status: item.status,
    "Jenis Pendaftaran": item.jenisPendaftaran,
    "Nama Lengkap": item.namaLengkap,
    "Nama Panggilan": item.namaPanggilan ?? "-",
    "Jenis Kelamin": item.jenisKelamin ?? "-",
    "Tempat Lahir": item.tempatLahir ?? "-",
    "Tanggal Lahir": item.tanggalLahir ?? "-",
    "Gol. Darah": item.golonganDarah,
    Agama: item.agama ?? "-",
    "Alamat Siswa": item.alamatSiswa,
    "Sekolah Asal": item.sekolahAsal,
    "Program Minat":
      item.programMinat.length > 0 ? item.programMinat.join(", ") : "-",
    "Nama Ayah": item.namaAyah ?? "-",
    "Pekerjaan Ayah": item.pekerjaanAyah,
    "Nama Ibu": item.namaIbu ?? "-",
    "Pekerjaan Ibu": item.pekerjaanIbu,
    "Alamat Orang Tua": item.alamatOrangTua,
    "No. WhatsApp": item.noHpWhatsapp ?? item.whatsapp,
    "Email Orang Tua": item.emailOrangTua || "-",
    NIS: item.rawNis || "-",
    "Tanggal Masuk": item.rawEntryDate || "-",
    "Catatan Panitia": item.committeeNote,
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Data Pendaftar SPMB");

  const stamp = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(workbook, `SPMB-MyDolphin-${stamp}.xlsx`);
}
