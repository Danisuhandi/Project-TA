import { MEDIA_ASSETS } from "@/lib/media-assets";

export interface AchievementItem {
  id: string;
  rank: string;
  year: string;
  category: string;
  title: string;
  studentName: string;
  organizer: string;
  level: string;
  imageUrl?: string;
}

export const PRESTASI_PER_PAGE = 8;

export const ACHIEVEMENTS_LIST: readonly AchievementItem[] = [
  {
    id: "prestasi-walikota-arjuna",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title: "Pencak Silat Walikota Cup 2026 (Kategori Seni Tunggal Putra)",
    studentName: "Arjuna Sultan Riansyah",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: MEDIA_ASSETS.prestasi.walikotaCupArjuna,
  },
  {
    id: "prestasi-walikota-mihika",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title: "Pencak Silat Walikota Cup 2026 (Kategori Seni Tunggal Putri)",
    studentName: "Mihika Naura Arveansyah",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: MEDIA_ASSETS.prestasi.walikotaCupMihika,
  },
  {
    id: "prestasi-walikota-nehan",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title: "Pencak Silat Walikota Cup 2026 (Kategori Tanding Kelas C Putra)",
    studentName: "Mohamed Nehan",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: MEDIA_ASSETS.prestasi.walikotaCupNehan,
  },
  {
    id: "prestasi-walikota-ratu",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title:
      "Pencak Silat Walikota Cup 2026 (Kategori Tanding Kelas Under A Putri)",
    studentName: "Ratu Lampads Aprilion",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: MEDIA_ASSETS.prestasi.walikotaCupRatu,
  },
  {
    id: "prestasi-walikota-arsyla",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title:
      "Pencak Silat Walikota Cup 2026 (Kategori Tanding Kelas Under A Putri)",
    studentName: "Arsyla Cania Ramadani",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: MEDIA_ASSETS.prestasi.walikotaCupArsyla,
  },
  {
    id: "prestasi-walikota-alviano",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title:
      "Pencak Silat Walikota Cup 2026 (Kategori Tanding Kelas Under A Putra)",
    studentName: "Alviano Gabriel Sihotang",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: MEDIA_ASSETS.prestasi.walikotaCupAlviano,
  },
  {
    id: "prestasi-walikota-adam",
    rank: "Medali Perak",
    year: "2026",
    category: "Olahraga",
    title:
      "Pencak Silat Walikota Cup 2026 (Kategori Tanding Kelas Under A Putra)",
    studentName: "Adam Wijaya Syahputra",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: MEDIA_ASSETS.prestasi.walikotaCupAdam,
  },
  {
    id: "prestasi-walikota-ghani",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title:
      "Pencak Silat Walikota Cup 2026 (Kategori Tanding Kelas Under A Putra)",
    studentName: "Ghani Rafandra",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: MEDIA_ASSETS.prestasi.walikotaCupGhani,
  },
  {
    id: "prestasi-tka-fathima",
    rank: "Peraih Nilai Terbaik",
    year: "2025/2026",
    category: "Akademik",
    title: "Peraih Nilai TKA Terbaik (Literasi 86,67 & Numerasi 73,33)",
    studentName: "Fathima Nawra",
    organizer: "SD Swasta My Dolphin Christian School",
    level: "Tingkat Sekolah Dasar",
    imageUrl: MEDIA_ASSETS.prestasi.tkaFathima,
  },
  {
    id: "prestasi-o2sn-mihika",
    rank: "Juara 2",
    year: "2026",
    category: "Olahraga",
    title: "O2SN SD Pencak Silat (Kategori Tunggal Putri)",
    studentName: "Mihika Naura Arveansyah",
    organizer: "Panitia O2SN SD Kecamatan Panjang",
    level: "Tingkat Kecamatan Panjang",
    imageUrl: MEDIA_ASSETS.prestasi.o2snMihika,
  },
  {
    id: "prestasi-o2sn-mihika-arjuna",
    rank: "Juara 1 & 2",
    year: "2025/2026",
    category: "Olahraga",
    title: "O2SN Tingkat SD Se-Kecamatan Panjang (Cabang Pencak Silat)",
    studentName: "Mihika Naura Arveansyah & Arjuna Sultan Riansyah",
    organizer: "Panitia O2SN SD Kecamatan Panjang",
    level: "Tingkat Kecamatan Panjang",
    imageUrl: MEDIA_ASSETS.prestasi.o2snMihikaArjuna,
  },
  {
    id: "prestasi-o2sn-arjuna",
    rank: "Juara 1",
    year: "2026",
    category: "Olahraga",
    title: "O2SN SD Pencak Silat (Kategori Tunggal Putra)",
    studentName: "Arjuna Sultan Riansyah",
    organizer: "Panitia O2SN SD Kecamatan Panjang",
    level: "Tingkat Kecamatan Panjang",
    imageUrl: MEDIA_ASSETS.prestasi.o2snArjuna,
  },
];

export function getRankBadgeClass(rank: string): string {
  const normalized = rank.toLowerCase();
  if (
    normalized.includes("1") ||
    normalized.includes("emas") ||
    normalized.includes("terbaik")
  ) {
    return "bg-amber-400 text-slate-950";
  }
  if (normalized.includes("2") || normalized.includes("perak")) {
    return "bg-slate-100 text-slate-900";
  }
  return "bg-sky-100 text-[#1A235C]";
}
