import type { LucideIcon } from "lucide-react";
import { Compass, Cpu, HeartPulse, Music, Palette, Waves } from "lucide-react";

export type EkskulTheme = "amber" | "blue" | "sky" | "emerald" | "violet" | "rose";
export type EkskulIconKey =
  | "compass"
  | "cpu"
  | "waves"
  | "music"
  | "palette"
  | "heart-pulse";

export interface ExtracurricularItem {
  id: string;
  name: string;
  category: string;
  advisor: string;
  schedule: string;
  location: string;
  achievement: string;
  icon: EkskulIconKey;
  theme: EkskulTheme;
  logoUrl?: string;
}

export const EXTRACURRICULARS_PER_PAGE = 6;

export const EXTRACURRICULARS_LIST: readonly ExtracurricularItem[] = [
  {
    id: "pramuka",
    name: "Pramuka Siaga & Penggalang",
    category: "Kepanduan Wajib",
    advisor: "Pembina Pramuka SD My Dolphin",
    schedule: "Kamis, 13.30 - 15.00 WIB",
    location: "Lapangan Bermain & Area Olahraga",
    achievement: "Aktif Jambore & Perkemahan Pelajar Kecamatan",
    icon: "compass",
    theme: "amber",
  },
  {
    id: "koding-ai-tik",
    name: "Koding & AI / Komputer",
    category: "Teknologi & Digital",
    advisor: "Guru Pembina TIK & Koding",
    schedule: "Rabu, 13.30 - 15.00 WIB",
    location: "Laboratorium Komputer Sekolah",
    achievement: "Program Unggulan Literasi Digital & Koding SD",
    icon: "cpu",
    theme: "blue",
  },
  {
    id: "renang",
    name: "Klub Renang My Dolphin",
    category: "Olahraga Air",
    advisor: "Pelatih Renang & Guru PJOK",
    schedule: "Sabtu, 08.00 - 10.00 WIB",
    location: "Kolam Renang Sekolah",
    achievement: "Juara 2 Kejuaraan Renang Pelajar Kota Bandar Lampung",
    icon: "waves",
    theme: "sky",
  },
  {
    id: "pencak-silat",
    name: "Pencak Silat Pelajar (O2SN)",
    category: "Seni Beladiri",
    advisor: "Pelatih IPSI & Guru Pembina",
    schedule: "Selasa & Jumat, 14.00 - 15.30 WIB",
    location: "Lapangan Utama Sekolah",
    achievement: "Medali Emas & Perak O2SN Pencak Silat Pelajar",
    icon: "heart-pulse",
    theme: "emerald",
  },
  {
    id: "seni-musik-vokal",
    name: "Seni Musik, Gitar & Vokal",
    category: "Seni & Kreativitas",
    advisor: "Guru Pembina Seni Musik",
    schedule: "Jumat, 13.30 - 15.00 WIB",
    location: "Ruang Serba Guna & Bina Karakter",
    achievement: "Juara 1 FLS2N Menyanyi Solo & Ansambel Musik",
    icon: "music",
    theme: "violet",
  },
  {
    id: "seni-lukis-rupa",
    name: "Melukis & Gambar Bercerita",
    category: "Seni Rupa",
    advisor: "Guru Pembina Seni Rupa",
    schedule: "Rabu, 13.30 - 15.00 WIB",
    location: "Ruang Kelas Seni & Taman Edukasi",
    achievement: "Juara 2 FLS2N Gambar Bercerita Tingkat Kota",
    icon: "palette",
    theme: "rose",
  },
  {
    id: "bahasa-mandarin",
    name: "Klub Bahasa Mandarin & English",
    category: "Bahasa & Literasi",
    advisor: "Guru Pembina Bahasa Asing",
    schedule: "Senin, 13.30 - 15.00 WIB",
    location: "Taman Baca & Ruang Bahasa",
    achievement: "Juara 1 English Storytelling Tingkat Provinsi",
    icon: "compass",
    theme: "blue",
  },
  {
    id: "uks-dokter-kecil",
    name: "UKS & Dokter Kecil",
    category: "Kesehatan Sekolah",
    advisor: "Guru Pembina UKS & Kesehatan",
    schedule: "Jumat, 10.00 - 11.30 WIB",
    location: "Ruang Unit Kesehatan Sekolah (UKS)",
    achievement: "Pelopor Sekolah Sehat, Bersih & Ramah Anak",
    icon: "heart-pulse",
    theme: "emerald",
  },
];

export const EKSKUL_ICON_MAP: Record<EkskulIconKey, LucideIcon> = {
  compass: Compass,
  cpu: Cpu,
  waves: Waves,
  music: Music,
  palette: Palette,
  "heart-pulse": HeartPulse,
};

export const EKSKUL_THEME_STYLES: Record<
  EkskulTheme,
  { iconBox: string; badge: string }
> = {
  amber: {
    iconBox: "bg-amber-50 border-amber-200/80 text-amber-600",
    badge: "bg-amber-50 border-amber-200/80 text-amber-800",
  },
  blue: {
    iconBox: "bg-blue-50 border-blue-200/80 text-blue-700",
    badge: "bg-blue-50 border-blue-200/80 text-[#003696]",
  },
  sky: {
    iconBox: "bg-sky-50 border-sky-200/80 text-sky-600",
    badge: "bg-sky-50 border-sky-200/80 text-sky-800",
  },
  emerald: {
    iconBox: "bg-emerald-50 border-emerald-200/80 text-emerald-600",
    badge: "bg-emerald-50 border-emerald-200/80 text-emerald-800",
  },
  violet: {
    iconBox: "bg-violet-50 border-violet-200/80 text-violet-600",
    badge: "bg-violet-50 border-violet-200/80 text-violet-800",
  },
  rose: {
    iconBox: "bg-rose-50 border-rose-200/80 text-rose-600",
    badge: "bg-rose-50 border-rose-200/80 text-rose-800",
  },
};
