import type {
  AdminRegistrationDetail,
  DocumentStatusCode,
  RegistrationStatusCode,
} from "@spmb/shared";

export type AdminSectionKey =
  | "overview"
  | "registrations"
  | "documents"
  | "settings";

export type JalurFilter = "" | "baru" | "pindahan";

export const STATUS_BADGE_STYLE: Record<RegistrationStatusCode, string> = {
  MENUNGGU_VERIFIKASI: "bg-amber-50 text-amber-700",
  PERLU_REVISI_BERKAS: "bg-rose-50 text-rose-700",
  DITERIMA: "bg-emerald-50 text-emerald-700",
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

export function buildWhatsAppDraftMessage(
  detail: AdminRegistrationDetail
): string {
  const header = `Halo Bapak/Ibu Wali Murid ${detail.namaLengkap}, kami dari Panitia SPMB SD My Dolphin Christian School.`;
  const regInfo = `No. Registrasi: ${detail.registrationNumber}`;

  if (detail.statusCode === "DITERIMA") {
    const extras = [
      detail.rawNis ? `NIS: ${detail.rawNis}` : null,
      detail.rawEntryDate ? `Tanggal Masuk: ${detail.rawEntryDate}` : null,
    ].filter(Boolean);
    return [
      header,
      "",
      `Selamat, pendaftaran ananda ${detail.namaLengkap} (${regInfo}) dinyatakan *DITERIMA*.`,
      ...extras,
      detail.committeeNote ? `Catatan: ${detail.committeeNote}` : null,
      "",
      "Terima kasih.",
    ]
      .filter((line) => line !== null)
      .join("\n");
  }

  if (detail.statusCode === "PERLU_REVISI_BERKAS") {
    const reviseDocs = detail.adminDocuments
      .filter((d) => d.statusCode === "PERLU_DIUNGGAH_ULANG")
      .map((d) => `- ${d.label}${d.note ? ` (${d.note})` : ""}`);

    return [
      header,
      "",
      `Terkait pendaftaran ananda ${detail.namaLengkap} (${regInfo}), terdapat berkas yang perlu diperbaiki:`,
      ...(reviseDocs.length > 0 ? reviseDocs : ["- Mohon cek detail di halaman Cek Status"]),
      detail.committeeNote ? `Catatan panitia: ${detail.committeeNote}` : null,
      "",
      "Mohon segera melengkapi berkas tersebut. Terima kasih.",
    ]
      .filter((line) => line !== null)
      .join("\n");
  }

  return [
    header,
    "",
    `Pendaftaran ananda ${detail.namaLengkap} (${regInfo}) saat ini sedang dalam proses verifikasi panitia.`,
    "Terima kasih.",
  ].join("\n");
}

export function formatWhatsAppLink(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, "");
  if (!digits) return "#";
  const normalized = digits.startsWith("0") ? `62${digits.slice(1)}` : digits;
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${normalized}${query}`;
}

export async function exportRegistrationsToExcel(
  items: AdminRegistrationDetail[]
): Promise<void> {
  const XLSX = await import("xlsx");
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
