import type { SerializedRegistration, UploadFieldKey } from "@spmb/shared";

export const STORAGE_KEY = "mydolphin_spmb_registrations";

export const DOCUMENT_META: readonly {
  key: UploadFieldKey;
  label: string;
  optional?: boolean;
}[] = [
  { key: "pasFoto", label: "Pas Foto Calon Siswa 3x4" },
  {
    key: "fotoPostCard",
    label: "Foto Post Card (Siswa / Keluarga)",
    optional: true,
  },
  { key: "aktaKelahiran", label: "Akta Kelahiran Calon Siswa" },
  { key: "kartuKeluarga", label: "Kartu Keluarga (KK)" },
  { key: "ktpOrangTua", label: "KTP Orang Tua / Wali" },
];

export const DEMO_REGISTRATIONS: SerializedRegistration[] = [
  {
    registrationNumber: "SPMB-2026-00101",
    registrationDate: "12 Mei 2026",
    status: "Diterima",
    jenisPendaftaran: "Siswa Baru (Kelas I SD)",
    namaLengkap: "Calon Siswa Demo (Diterima)",
    sekolahAsal: "TK Tunas Harapan Panjang",
    parentName: "Bapak Daniel Pratama / Ibu Grace Natalia",
    whatsapp: "081272490101",
    nis: "20260101",
    entryDate: "13 Juli 2026",
    documents: [
      {
        key: "pasFoto",
        label: "Pas Foto Calon Siswa 3x4",
        fileName: "pas-foto-3x4.jpg",
        status: "Terverifikasi",
      },
      {
        key: "fotoPostCard",
        label: "Foto Post Card (Siswa / Keluarga)",
        fileName: "foto-postcard-keluarga.jpg",
        status: "Terverifikasi",
      },
      {
        key: "aktaKelahiran",
        label: "Akta Kelahiran Calon Siswa",
        fileName: "akta-kelahiran-siswa.pdf",
        status: "Terverifikasi",
      },
      {
        key: "kartuKeluarga",
        label: "Kartu Keluarga (KK)",
        fileName: "kartu-keluarga.pdf",
        status: "Terverifikasi",
      },
      {
        key: "ktpOrangTua",
        label: "KTP Orang Tua / Wali",
        fileName: "ktp-orang-tua.jpg",
        status: "Terverifikasi",
      },
    ],
    committeeNote:
      "Selamat! Seluruh data dan berkas telah terverifikasi lengkap. Silakan melakukan daftar ulang di sekretariat SD Swasta My Dolphin Christian School dengan membawa berkas asli serta pas foto 3x4 (1 lbr) & foto post card (1 lbr).",
  },
  {
    registrationNumber: "SPMB-2026-00102",
    registrationDate: "18 Mei 2026",
    status: "Perlu Revisi Berkas",
    jenisPendaftaran: "Siswa Baru (Kelas I SD)",
    namaLengkap: "Calon Siswa Demo (Revisi)",
    sekolahAsal: "TK Pelita Kasih Bandar Lampung",
    parentName: "Bapak Hendra Wijaya / Ibu Maria Santoso",
    whatsapp: "081369120102",
    nis: "Belum ditetapkan",
    entryDate: "Menunggu kelengkapan",
    documents: [
      {
        key: "pasFoto",
        label: "Pas Foto Calon Siswa 3x4",
        fileName: "pas-foto-3x4.jpg",
        status: "Terverifikasi",
      },
      {
        key: "fotoPostCard",
        label: "Foto Post Card (Siswa / Keluarga)",
        fileName: null,
        status: "Opsional / Belum Diunggah",
      },
      {
        key: "aktaKelahiran",
        label: "Akta Kelahiran Calon Siswa",
        fileName: "akta-kelahiran-scan.jpg",
        status: "Perlu Diunggah Ulang",
        note: "Foto buram / terpotong",
      },
      {
        key: "kartuKeluarga",
        label: "Kartu Keluarga (KK)",
        fileName: "kartu-keluarga.pdf",
        status: "Terverifikasi",
      },
      {
        key: "ktpOrangTua",
        label: "KTP Orang Tua / Wali",
        fileName: "ktp-orang-tua.jpg",
        status: "Terverifikasi",
      },
    ],
    committeeNote:
      "Mohon kirimkan ulang foto/scan Akta Kelahiran yang lebih jelas ke WhatsApp Sekretariat (0812-7249-733, Ms. Dea) dengan menyertakan nomor registrasi SPMB-2026-00102.",
  },
  {
    registrationNumber: "SPMB-2026-00103",
    registrationDate: "25 Mei 2026",
    status: "Menunggu Verifikasi",
    jenisPendaftaran: "Siswa Pindahan",
    namaLengkap: "Calon Siswa Demo (Menunggu)",
    sekolahAsal: "SDN 1 Panjang",
    parentName: "Bapak Yohanes Kurniawan / Ibu Esther Rahayu",
    whatsapp: "082184330103",
    nis: "Ditetapkan setelah diterima",
    entryDate: "Menunggu verifikasi",
    documents: [
      {
        key: "pasFoto",
        label: "Pas Foto Calon Siswa 3x4",
        fileName: "pas-foto-3x4.jpg",
        status: "Menunggu Cek Admin",
      },
      {
        key: "fotoPostCard",
        label: "Foto Post Card (Siswa / Keluarga)",
        fileName: "foto-postcard.jpg",
        status: "Menunggu Cek Admin",
      },
      {
        key: "aktaKelahiran",
        label: "Akta Kelahiran Calon Siswa",
        fileName: "akta-kelahiran.pdf",
        status: "Menunggu Cek Admin",
      },
      {
        key: "kartuKeluarga",
        label: "Kartu Keluarga (KK)",
        fileName: "kartu-keluarga.pdf",
        status: "Menunggu Cek Admin",
      },
      {
        key: "ktpOrangTua",
        label: "KTP Orang Tua / Wali",
        fileName: "ktp-orang-tua.jpg",
        status: "Menunggu Cek Admin",
      },
    ],
    committeeNote:
      "Formulir dan berkas Anda telah masuk dalam antrean verifikasi panitia SPMB. Proses pemeriksaan maksimal 1 sampai 2 hari kerja.",
  },
];

export const DEMO_QUICK_CHIPS: readonly {
  regNo: string;
  shortLabel: string;
}[] = [
  { regNo: "SPMB-2026-00101", shortLabel: "SPMB-2026-00101 (Diterima)" },
  { regNo: "SPMB-2026-00102", shortLabel: "SPMB-2026-00102 (Revisi)" },
  { regNo: "SPMB-2026-00103", shortLabel: "SPMB-2026-00103 (Menunggu)" },
];

export const STATUS_GUIDE_ITEMS: readonly {
  title: string;
  description: string;
  icon: "clock" | "alert" | "check";
  iconBg: string;
  iconText: string;
  borderAccent: string;
  pillText: string;
  pillBg: string;
}[] = [
  {
    title: "Menunggu Verifikasi",
    description:
      "Data dan berkas sudah diterima sistem dan sedang diperiksa oleh panitia SPMB sekolah.",
    icon: "clock",
    iconBg: "bg-amber-50",
    iconText: "text-amber-600",
    borderAccent: "border-amber-200/70",
    pillText: "text-amber-700",
    pillBg: "bg-amber-50",
  },
  {
    title: "Perlu Revisi Berkas",
    description:
      "Terdapat dokumen yang kurang jelas atau perlu dilengkapi sesuai catatan panitia.",
    icon: "alert",
    iconBg: "bg-rose-50",
    iconText: "text-rose-600",
    borderAccent: "border-rose-200/70",
    pillText: "text-rose-700",
    pillBg: "bg-rose-50",
  },
  {
    title: "Diterima",
    description:
      "Verifikasi selesai, siswa dinyatakan diterima dan siap melanjutkan tahap daftar ulang.",
    icon: "check",
    iconBg: "bg-emerald-50",
    iconText: "text-emerald-600",
    borderAccent: "border-emerald-200/70",
    pillText: "text-emerald-700",
    pillBg: "bg-emerald-50",
  },
];
