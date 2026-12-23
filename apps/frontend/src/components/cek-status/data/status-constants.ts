import type { UploadFieldKey } from "@spmb/shared";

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
