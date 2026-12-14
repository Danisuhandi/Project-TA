"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  ArrowUpRight,
  Award,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Cpu,
  ExternalLink,
  HeartHandshake,
  HeartPulse,
  MapPin,
  Music,
  Palette,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserRound,
  Users,
  Waves,
  X,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type KesiswaanTab = "tata-tertib" | "prestasi" | "karakter" | "ekskul";

interface AchievementItem {
  id: string;
  rank: string; // contoh: "Juara 1", "Juara 2", "Juara 3", "Medali Emas"
  year: string; // contoh: "2026", "2025"
  category: string; // contoh: "Olahraga", "Seni Budaya", "Akademik", "Keagamaan"
  title: string; // judul kejuaraan / lomba
  studentName: string; // nama siswa peraih (perbarui sesuai postingan IG @mydolphinchristianschool_)
  organizer: string; // pembimbing / penyelenggara lomba
  level: string; // contoh: "Tingkat Kecamatan", "Tingkat Kota", "Tingkat Provinsi"
  imageUrl?: string; // path foto dari IG di folder public/images/prestasi/... (opsional; jika kosong tampilkan visual poster fallback)
}

const PRESTASI_PER_PAGE = 8;

const ACHIEVEMENTS_LIST: readonly AchievementItem[] = [
  {
    id: "prestasi-p9",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title: "Pencak Silat Walikota Cup 2026 — Kategori Seni Tunggal Putra",
    studentName: "Arjuna Sultan Riansyah",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: "/images/P9.png",
  },
  {
    id: "prestasi-p10",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title: "Pencak Silat Walikota Cup 2026 — Kategori Seni Tunggal Putri",
    studentName: "Mihika Naura Arveansyah",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: "/images/P10.png",
  },
  {
    id: "prestasi-p11",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title: "Pencak Silat Walikota Cup 2026 — Kategori Tanding Kelas C Putra",
    studentName: "Mohamed Nehan",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: "/images/P11.png",
  },
  {
    id: "prestasi-p12",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title:
      "Pencak Silat Walikota Cup 2026 — Kategori Tanding Kelas Under A Putri",
    studentName: "Ratu Lampads Aprilion",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: "/images/P12.png",
  },
  {
    id: "prestasi-p13",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title:
      "Pencak Silat Walikota Cup 2026 — Kategori Tanding Kelas Under A Putri",
    studentName: "Arsyla Cania Ramadani",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: "/images/P13.png",
  },
  {
    id: "prestasi-p14",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title:
      "Pencak Silat Walikota Cup 2026 — Kategori Tanding Kelas Under A Putra",
    studentName: "Alviano Gabriel Sihotang",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: "/images/P14.png",
  },
  {
    id: "prestasi-p15",
    rank: "Medali Perak",
    year: "2026",
    category: "Olahraga",
    title:
      "Pencak Silat Walikota Cup 2026 — Kategori Tanding Kelas Under A Putra",
    studentName: "Adam Wijaya Syahputra",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: "/images/P15.png",
  },
  {
    id: "prestasi-p16",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title:
      "Pencak Silat Walikota Cup 2026 — Kategori Tanding Kelas Under A Putra",
    studentName: "Ghani Rafandra",
    organizer: "IPSI & Pemerintah Kota Bandar Lampung",
    level: "Tingkat Kota Bandar Lampung",
    imageUrl: "/images/P16.png",
  },
  {
    id: "prestasi-p17",
    rank: "Peraih Nilai Terbaik",
    year: "2025/2026",
    category: "Akademik",
    title: "Peraih Nilai TKA Terbaik (Literasi 86,67 & Numerasi 73,33)",
    studentName: "Fathima Nawra",
    organizer: "SD Swasta My Dolphin Christian School",
    level: "Tingkat Sekolah Dasar",
    imageUrl: "/images/P17.png",
  },
  {
    id: "prestasi-p18",
    rank: "Juara 2",
    year: "2026",
    category: "Olahraga",
    title: "O2SN SD Pencak Silat — Kategori Tunggal Putri",
    studentName: "Mihika Naura Arveansyah",
    organizer: "Panitia O2SN SD Kecamatan Panjang",
    level: "Tingkat Kecamatan Panjang",
    imageUrl: "/images/P18.png",
  },
  {
    id: "prestasi-p19",
    rank: "Juara 1 & 2",
    year: "2025/2026",
    category: "Olahraga",
    title: "O2SN Tingkat SD Se-Kecamatan Panjang (Cabang Pencak Silat)",
    studentName: "Mihika Naura Arveansyah & Arjuna Sultan Riansyah",
    organizer: "Panitia O2SN SD Kecamatan Panjang",
    level: "Tingkat Kecamatan Panjang",
    imageUrl: "/images/P19.png",
  },
  {
    id: "prestasi-p20",
    rank: "Juara 1",
    year: "2026",
    category: "Olahraga",
    title: "O2SN SD Pencak Silat — Kategori Tunggal Putra",
    studentName: "Arjuna Sultan Riansyah",
    organizer: "Panitia O2SN SD Kecamatan Panjang",
    level: "Tingkat Kecamatan Panjang",
    imageUrl: "/images/P20.png",
  },
];

interface DisciplineRuleGroup {
  id: string;
  badge: string;
  items: readonly string[];
}

interface KarakterPillar {
  letter: string;
  title: string;
  desc: string;
}

type EkskulTheme = "amber" | "blue" | "sky" | "emerald" | "violet" | "rose";
type EkskulIconKey =
  | "compass"
  | "cpu"
  | "waves"
  | "music"
  | "palette"
  | "heart-pulse";

interface ExtracurricularItem {
  id: string;
  name: string;
  category: string;
  advisor: string;
  schedule: string;
  location: string;
  achievement: string;
  icon: EkskulIconKey;
  theme: EkskulTheme;
  logoUrl?: string; // opsional: jika nanti ada gambar logo ekskul di public/images/, langsung tampil menggantikan ikon
}

const EXTRACURRICULARS_PER_PAGE = 6;

const EXTRACURRICULARS_LIST: readonly ExtracurricularItem[] = [
  {
    id: "pramuka",
    name: "Pramuka Siaga & Penggalang",
    category: "Kepanduan Wajib",
    advisor: "Pembina Pramuka SD My Dolphin",
    schedule: "Kamis • 13.30 – 15.00 WIB",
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
    schedule: "Rabu • 13.30 – 15.00 WIB",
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
    schedule: "Sabtu • 08.00 – 10.00 WIB",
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
    schedule: "Selasa & Jumat • 14.00 – 15.30 WIB",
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
    schedule: "Jumat • 13.30 – 15.00 WIB",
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
    schedule: "Rabu • 13.30 – 15.00 WIB",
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
    schedule: "Senin • 13.30 – 15.00 WIB",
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
    schedule: "Jumat • 10.00 – 11.30 WIB",
    location: "Ruang Unit Kesehatan Sekolah (UKS)",
    achievement: "Pelopor Sekolah Sehat, Bersih & Ramah Anak",
    icon: "heart-pulse",
    theme: "emerald",
  },
];

const EKSKUL_ICON_MAP: Record<EkskulIconKey, LucideIcon> = {
  compass: Compass,
  cpu: Cpu,
  waves: Waves,
  music: Music,
  palette: Palette,
  "heart-pulse": HeartPulse,
};

const EKSKUL_THEME_STYLES: Record<
  EkskulTheme,
  { iconBox: string; badge: string }
> = {
  amber: {
    iconBox: "bg-amber-50 border-amber-200/80 text-amber-600",
    badge: "bg-amber-50 border-amber-200/80 text-amber-800",
  },
  blue: {
    iconBox: "bg-blue-50 border-blue-200/80 text-blue-700",
    badge: "bg-blue-50 border-blue-200/80 text-[#1A235C]",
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

const KESISWAAN_TABS: readonly { key: KesiswaanTab; label: string }[] = [
  { key: "tata-tertib", label: "Tata Tertib" },
  { key: "prestasi", label: "Prestasi" },
  { key: "karakter", label: "Karakter 5S" },
  { key: "ekskul", label: "Ekstrakurikuler" },
];

const DISCIPLINE_RULES: readonly DisciplineRuleGroup[] = [
  {
    id: "presensi-kehadiran",
    badge: "Presensi & Kehadiran",
    items: [
      "Siswa hadir tepat waktu sebelum jam pelajaran dimulai untuk mengikuti doa pagi dan pembiasaan kelas.",
      "Siswa yang datang terlambat wajib melapor terlebih dahulu kepada guru piket atau wali kelas.",
      "Ketidakhadiran karena sakit atau izin wajib disertai pemberitahuan tertulis dari orang tua/wali atau surat dokter.",
    ],
  },
  {
    id: "pakaian-seragam",
    badge: "Pakaian Seragam Sekolah",
    items: [
      "Senin & Selasa: Seragam Putih Merah lengkap dengan dasi, ikat pinggang, kaos kaki putih, dan topi upacara.",
      "Rabu: Seragam Khas / Batik SD Swasta My Dolphin Christian School yang rapi dan bersih.",
      "Kamis: Seragam Pramuka lengkap sesuai ketentuan jenjang Sekolah Dasar.",
      "Jumat: Seragam Olahraga Sekolah saat kegiatan jasmani dan pakaian rapi saat ibadah bersama.",
    ],
  },
  {
    id: "norma-kedisiplinan",
    badge: "Norma Kedisiplinan & Etika",
    items: [
      "Menerapkan budaya 5S (Senyum, Salam, Sapa, Sopan, Santun) kepada guru, staf, orang tua, dan sesama teman.",
      "Dilarang keras melakukan perundungan (bullying) fisik maupun verbal, serta wajib saling menghargai keberagaman.",
      "Penggunaan gawai/ponsel dibatasi selama jam KBM kecuali untuk pembelajaran terarah atas izin guru, serta menjaga kebersihan sekolah.",
    ],
  },
];

const KARAKTER_5S_ITEMS: readonly KarakterPillar[] = [
  {
    letter: "S1",
    title: "Senyum",
    desc: "Menyambut pagi dan setiap pertemuan dengan wajah ramah, tulus, dan penuh sukacita.",
  },
  {
    letter: "S2",
    title: "Salam",
    desc: "Mengucapkan salam hormat kepada guru, orang tua, tamu, dan teman di lingkungan sekolah.",
  },
  {
    letter: "S3",
    title: "Sapa",
    desc: "Menyapa sesama dengan hangat untuk menumbuhkan kepedulian dan persaudaraan sejati.",
  },
  {
    letter: "S4",
    title: "Sopan",
    desc: "Menjaga tutur kata, sikap duduk, serta perilaku tertib selama berada di kelas maupun di luar kelas.",
  },
  {
    letter: "S5",
    title: "Santun",
    desc: "Menunjukkan budi pekerti luhur, menghormati yang lebih tua, dan mengasihi sesama.",
  },
];

const DAILY_HABITUATION_ITEMS: readonly string[] = [
  "Doa pagi bersama sebelum memulai pembelajaran dan doa penutup di akhir kegiatan kelas.",
  "Ibadah rutin sekolah untuk menumbuhkan iman, rasa syukur, dan karakter takut akan Tuhan.",
  "Gerakan peduli kebersihan kelas, cuci tangan air mengalir, dan perawatan taman edukasi sekolah.",
  "Pembiasaan sikap toleransi, saling menolong, serta anti-perundungan di seluruh jenjang kelas I–VI.",
];

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function getRankBadgeClass(rank: string): string {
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

export function KesiswaanContentSection() {
  const [activeTab, setActiveTab] = useState<KesiswaanTab>("tata-tertib");
  const [achievementPage, setAchievementPage] = useState<number>(1);
  const [ekskulPage, setEkskulPage] = useState<number>(1);
  const [selectedAchievement, setSelectedAchievement] =
    useState<AchievementItem | null>(null);

  const totalEkskulPages = Math.max(
    1,
    Math.ceil(EXTRACURRICULARS_LIST.length / EXTRACURRICULARS_PER_PAGE)
  );
  const ekskulOffset = (ekskulPage - 1) * EXTRACURRICULARS_PER_PAGE;
  const paginatedEkskul = EXTRACURRICULARS_LIST.slice(
    ekskulOffset,
    ekskulOffset + EXTRACURRICULARS_PER_PAGE
  );
  const ekskulStart =
    EXTRACURRICULARS_LIST.length === 0 ? 0 : ekskulOffset + 1;
  const ekskulEnd = Math.min(
    ekskulOffset + EXTRACURRICULARS_PER_PAGE,
    EXTRACURRICULARS_LIST.length
  );

  const totalPrestasiPages = Math.max(
    1,
    Math.ceil(ACHIEVEMENTS_LIST.length / PRESTASI_PER_PAGE)
  );
  const achievementOffset = (achievementPage - 1) * PRESTASI_PER_PAGE;
  const paginatedAchievements = ACHIEVEMENTS_LIST.slice(
    achievementOffset,
    achievementOffset + PRESTASI_PER_PAGE
  );
  const achievementStart =
    ACHIEVEMENTS_LIST.length === 0 ? 0 : achievementOffset + 1;
  const achievementEnd = Math.min(
    achievementOffset + PRESTASI_PER_PAGE,
    ACHIEVEMENTS_LIST.length
  );

  useEffect(() => {
    if (!selectedAchievement) return;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedAchievement(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedAchievement]);

  return (
    <section className="overflow-x-clip bg-[#F8FAFC] min-h-[calc(100vh-200px)] py-8 sm:py-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Halaman Kesiswaan */}
        <ScrollReveal variant="fade-up" delay={0} duration={500}>
          <header className="text-left">
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1A235C]">
              <Users className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Pengembangan Karakter Siswa</span>
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Kesiswaan, Tata Tertib &amp; Ekstrakurikuler
            </h1>
          </header>
        </ScrollReveal>

        {/* Bilah 4 Tab Kesiswaan */}
        <ScrollReveal variant="fade-up" delay={80} duration={500}>
          <div
            role="tablist"
            aria-label="Kategori Kesiswaan"
            className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-2xl bg-white border border-slate-200/85 p-1.5 shadow-xs"
          >
            {KESISWAAN_TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.key)}
                  className={
                    isActive
                      ? "rounded-xl bg-[#1A235C] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs transition-all duration-200 cursor-pointer"
                      : "rounded-xl px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 cursor-pointer"
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Konten Tab Aktif */}
        <div key={activeTab}>
          {/* TAB 1: Tata Tertib */}
          {activeTab === "tata-tertib" && (
            <div role="tabpanel">
              <ScrollReveal variant="fade-up" delay={0} duration={500}>
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Tata Tertib &amp; Norma Kedisiplinan Siswa
                  </h2>
                </div>
              </ScrollReveal>

              {/* Grid 3 Kartu Tata Tertib */}
              <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
                {DISCIPLINE_RULES.map((group, index) => (
                  <ScrollReveal
                    key={group.id}
                    variant="fade-up"
                    delay={index * 90}
                    duration={550}
                    className="h-full"
                  >
                    <div className="h-full rounded-2xl bg-white border border-slate-200/85 p-6 shadow-xs hover:border-blue-200 hover:shadow-sm transition-all flex flex-col">
                      <span className="inline-flex w-fit rounded-md bg-blue-50 px-3 py-1 text-xs font-bold text-[#1A235C]">
                        {group.badge}
                      </span>

                      <ul className="mt-5 space-y-3.5">
                        {group.items.map((rule) => (
                          <li key={rule} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5"
                              strokeWidth={1.75}
                            />
                            <span className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                              {rule}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Banner Callout Kuning Lembut */}
              <ScrollReveal variant="fade-up" delay={140} duration={550}>
                <div className="mt-6 rounded-2xl bg-[#FFFDF2] border border-amber-200/90 px-5 sm:px-6 py-4 sm:py-5 shadow-2xs">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-amber-900">
                    <AlertTriangle
                      className="h-4 w-4 text-amber-600 shrink-0"
                      strokeWidth={1.75}
                    />
                    <h3>Pembinaan Disiplin Positif &amp; Pendampingan Siswa</h3>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-amber-900/80">
                    Pembinaan kedisiplinan di SD Swasta My Dolphin Christian
                    School mengedepankan pendekatan edukatif, kasih Kristiani,
                    dan bebas hukuman fisik. Pelanggaran ringan dibina melalui
                    teguran ramah dan refleksi bersama wali kelas, sedangkan
                    pelanggaran berulang ditindaklanjuti melalui komunikasi
                    serta pendampingan bersama orang tua/wali murid demi tumbuh
                    kembang karakter terbaik siswa.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          )}

          {/* TAB 2: Prestasi — Galeri 4 Kolom Rekam Jejak Prestasi Siswa */}
          {activeTab === "prestasi" && (
            <div role="tabpanel">
              <ScrollReveal variant="fade-up" delay={0} duration={500}>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Trophy className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                        Rekam Jejak Prestasi Siswa
                      </h2>
                      <p className="mt-0.5 text-xs sm:text-sm text-slate-500">
                        Menampilkan sebagian prestasi unggulan siswa — arsip
                        dokumentasi lengkap tersedia di Instagram resmi sekolah.
                      </p>
                    </div>
                  </div>

                  <span className="rounded-xl bg-blue-50 border border-blue-100 px-3.5 py-1.5 text-xs font-bold text-[#1A235C] tabular-nums">
                    {ACHIEVEMENTS_LIST.length} Prestasi Tercatat
                  </span>
                </div>
              </ScrollReveal>

              {/* Galeri Grid 4 Kolom (8 Kartu per Halaman) */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
                {paginatedAchievements.map((item, index) => (
                  <ScrollReveal
                    key={`${item.id}-p${achievementPage}`}
                    variant="fade-up"
                    delay={index * 60}
                    duration={480}
                    className="h-full"
                  >
                    <article
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedAchievement(item)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setSelectedAchievement(item);
                        }
                      }}
                      className="h-full group cursor-pointer rounded-2xl overflow-hidden bg-white border border-slate-200/85 shadow-xs hover:border-blue-200 hover:shadow-md transition-all flex flex-col focus:outline-none focus:ring-2 focus:ring-[#1A235C]/25"
                    >
                      {/* Area Foto / Poster Fallback + Badges */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#0D1A4B] via-[#1A2D78] to-[#11215B]">
                        {item.imageUrl ? (
                          <>
                            <Image
                              src={item.imageUrl}
                              alt={item.title}
                              fill
                              unoptimized
                              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20" />
                          </>
                        ) : (
                          <>
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:24px_24px]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-amber-400/15 blur-2xl"
                            />
                            <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-4 text-center">
                              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 border border-white/20 p-2 shadow-sm transition-transform duration-300 group-hover:scale-105">
                                <Image
                                  src="/images/P1RB.png"
                                  alt="Logo SD My Dolphin Christian School"
                                  width={36}
                                  height={36}
                                  unoptimized
                                  className="h-full w-full object-contain"
                                />
                              </div>
                              <p className="mt-2.5 text-[10px] font-bold tracking-widest uppercase text-amber-300">
                                {item.rank}
                              </p>
                              <p className="mt-0.5 text-[10px] font-medium text-blue-100/80">
                                SD Swasta My Dolphin
                              </p>
                            </div>
                          </>
                        )}

                        {/* Badge Peringkat & Tahun (Kiri Atas) */}
                        <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
                          <span
                            className={`rounded-md px-2 py-0.5 text-[11px] font-extrabold shadow-xs ${getRankBadgeClass(
                              item.rank
                            )}`}
                          >
                            {item.rank}
                          </span>
                          <span className="rounded-md bg-slate-950/75 px-2 py-0.5 text-[11px] font-bold text-white backdrop-blur-xs tabular-nums">
                            {item.year}
                          </span>
                        </div>

                        {/* Badge Kategori (Kiri Bawah) */}
                        <span className="absolute bottom-3 left-3 z-20 rounded-md bg-[#1A235C]/90 border border-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-blue-100 backdrop-blur-xs">
                          {item.category}
                        </span>
                      </div>

                      {/* Isi Kartu: Judul & 3 Baris Metadata Berikon */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <h3 className="text-sm font-extrabold text-slate-900 leading-snug line-clamp-2 group-hover:text-[#1A235C] transition-colors">
                          {item.title}
                        </h3>

                        <ul className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-[11.5px] text-slate-600">
                          <li className="flex items-center gap-2 min-w-0">
                            <UserRound
                              className="h-3.5 w-3.5 text-[#1A235C] shrink-0"
                              strokeWidth={1.75}
                            />
                            <span className="truncate font-semibold text-slate-700">
                              {item.studentName}
                            </span>
                          </li>
                          <li className="flex items-center gap-2 min-w-0">
                            <Building2
                              className="h-3.5 w-3.5 text-slate-400 shrink-0"
                              strokeWidth={1.75}
                            />
                            <span className="truncate">{item.organizer}</span>
                          </li>
                          <li className="flex items-center gap-2 min-w-0">
                            <MapPin
                              className="h-3.5 w-3.5 text-emerald-600 shrink-0"
                              strokeWidth={1.75}
                            />
                            <span className="truncate font-medium text-emerald-700">
                              {item.level}
                            </span>
                          </li>
                        </ul>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>

              {/* Bar Paginasi Bawah (8 Kartu per Halaman) */}
              <ScrollReveal variant="fade-up" delay={120} duration={500}>
                <div className="mt-6 rounded-2xl bg-white border border-slate-200/85 px-4 sm:px-5 py-3.5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
                  <p className="text-xs sm:text-[13px] text-slate-500 text-center sm:text-left">
                    Menampilkan{" "}
                    <span className="font-bold text-slate-800 tabular-nums">
                      {achievementStart}–{achievementEnd}
                    </span>{" "}
                    dari{" "}
                    <span className="font-bold text-slate-800 tabular-nums">
                      {ACHIEVEMENTS_LIST.length}
                    </span>{" "}
                    prestasi siswa • Halaman{" "}
                    <span className="font-bold text-slate-800 tabular-nums">
                      {achievementPage}
                    </span>{" "}
                    dari{" "}
                    <span className="font-bold text-slate-800 tabular-nums">
                      {totalPrestasiPages}
                    </span>
                  </p>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={achievementPage <= 1}
                      onClick={() =>
                        setAchievementPage((prev) => Math.max(1, prev - 1))
                      }
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                      <ChevronLeft
                        className="h-3.5 w-3.5"
                        strokeWidth={1.75}
                      />
                      <span>Sebelumnya</span>
                    </button>

                    {Array.from(
                      { length: totalPrestasiPages },
                      (_, idx) => idx + 1
                    ).map((pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => setAchievementPage(pageNum)}
                        aria-current={
                          achievementPage === pageNum ? "page" : undefined
                        }
                        className={
                          achievementPage === pageNum
                            ? "h-8 min-w-8 px-2 rounded-lg text-xs font-bold bg-[#1A235C] text-white transition cursor-pointer tabular-nums"
                            : "h-8 min-w-8 px-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer tabular-nums"
                        }
                      >
                        {pageNum}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={achievementPage >= totalPrestasiPages}
                      onClick={() =>
                        setAchievementPage((prev) =>
                          Math.min(totalPrestasiPages, prev + 1)
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                      <span>Berikutnya</span>
                      <ChevronRight
                        className="h-3.5 w-3.5"
                        strokeWidth={1.75}
                      />
                    </button>
                  </div>
                </div>
              </ScrollReveal>

              {/* Banner CTA Instagram Dokumentasi Prestasi Lainnya */}
              <ScrollReveal variant="fade-up" delay={140} duration={550}>
                <div className="mt-6 relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#132052] via-[#1A235C] to-[#26357E] p-6 sm:p-7 text-white shadow-md shadow-[#1A235C]/15 border border-white/10">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-14 -right-14 h-52 w-52 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] opacity-25 blur-2xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-16 -left-16 h-52 w-52 rounded-full bg-sky-400 opacity-25 blur-2xl"
                  />

                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                    {/* Sisi Kiri */}
                    <div className="flex items-start sm:items-center gap-4">
                      <div className="h-13 w-13 sm:h-14 sm:w-14 rounded-2xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[2px] shrink-0 shadow-md">
                        <div className="h-full w-full rounded-[14px] bg-white/10 backdrop-blur-xs flex items-center justify-center">
                          <InstagramIcon className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
                        </div>
                      </div>

                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 border border-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-blue-100">
                          <Sparkles
                            className="h-3 w-3 text-amber-300"
                            strokeWidth={1.75}
                          />
                          <span>Dokumentasi Prestasi Lainnya</span>
                        </span>
                        <h3 className="mt-1.5 text-base sm:text-lg font-extrabold text-white leading-snug">
                          Ingin Melihat Lebih Banyak Prestasi Siswa Kami?
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-blue-100/85 leading-relaxed max-w-2xl">
                          Prestasi yang ditampilkan di halaman ini hanyalah
                          sebagian dari pencapaian siswa kami. Kunjungi
                          Instagram resmi{" "}
                          <span className="font-bold text-white">
                            @mydolphinchristianschool_
                          </span>{" "}
                          untuk melihat dokumentasi lomba, piala, dan kegiatan
                          terbaru lainnya.
                        </p>
                      </div>
                    </div>

                    {/* Sisi Kanan — Tombol CTA */}
                    <div className="shrink-0">
                      <a
                        href="https://www.instagram.com/mydolphinchristianschool_"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3 text-xs sm:text-sm font-extrabold text-[#1A235C] shadow-sm hover:bg-blue-50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                      >
                        <InstagramIcon className="h-4 w-4 text-[#DD2A7B] shrink-0" />
                        <span>Lihat Lebih Banyak di Instagram</span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0"
                          strokeWidth={1.75}
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          )}

          {/* TAB 3: Karakter 5S */}
          {activeTab === "karakter" && (
            <div role="tabpanel">
              <ScrollReveal variant="fade-up" delay={0} duration={500}>
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <HeartHandshake className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Pembiasaan Budaya 5S &amp; Karakter Kristiani
                  </h2>
                </div>
              </ScrollReveal>

              {/* Grid 5 Kartu Pilar 5S */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
                {KARAKTER_5S_ITEMS.map((pillar, index) => (
                  <ScrollReveal
                    key={pillar.title}
                    variant="fade-up"
                    delay={index * 65}
                    duration={500}
                    className="h-full"
                  >
                    <div className="h-full rounded-2xl bg-white border border-slate-200/85 p-5 shadow-xs hover:border-blue-200 hover:shadow-sm transition-all flex flex-col">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 border border-blue-100 text-xs font-extrabold text-[#1A235C] tabular-nums">
                        {pillar.letter}
                      </span>
                      <h3 className="mt-3.5 text-base font-extrabold text-slate-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Kartu Program Pembiasaan Harian */}
              <ScrollReveal variant="fade-up" delay={140} duration={550}>
                <div className="mt-5 rounded-2xl bg-white border border-slate-200/85 p-6 shadow-xs">
                  <span className="inline-flex w-fit rounded-md bg-emerald-50 border border-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    Program Pembiasaan Harian &amp; Rohani
                  </span>
                  <h3 className="mt-3 text-base sm:text-lg font-extrabold text-slate-900">
                    Membentuk Pribadi Takut akan Tuhan, Disiplin &amp; Peduli
                    Sesama
                  </h3>

                  <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {DAILY_HABITUATION_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <span className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          )}

          {/* TAB 4: Ekstrakurikuler — Cabang Kegiatan Ekstrakurikuler */}
          {activeTab === "ekskul" && (
            <div role="tabpanel">
              <ScrollReveal variant="fade-up" delay={0} duration={500}>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                        Cabang Kegiatan Ekstrakurikuler
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                        Wadah pengembangan minat, bakat, teknologi, seni, dan
                        olahraga siswa SD Swasta My Dolphin.
                      </p>
                    </div>
                  </div>

                  <span className="rounded-xl bg-blue-50 border border-blue-100 px-3.5 py-1.5 text-xs font-bold text-[#1A235C] tabular-nums">
                    {EXTRACURRICULARS_LIST.length} Cabang Ekskul
                  </span>
                </div>
              </ScrollReveal>

              {/* Grid 3 Kolom (6 Kartu per Halaman) */}
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                {paginatedEkskul.map((item, index) => {
                  const ItemIcon = EKSKUL_ICON_MAP[item.icon];
                  const themeStyle = EKSKUL_THEME_STYLES[item.theme];
                  return (
                    <ScrollReveal
                      key={`${item.id}-p${ekskulPage}`}
                      variant="fade-up"
                      delay={index * 70}
                      duration={480}
                      className="h-full"
                    >
                      <article className="h-full rounded-2xl bg-white border border-slate-200/85 p-5 sm:p-6 shadow-xs hover:border-[#1A235C]/45 hover:shadow-md transition-all flex flex-col justify-between">
                        <div>
                          {/* Baris Atas: Kotak Ikon/Logo Bertema + Badge Kategori */}
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={`h-11 w-11 rounded-xl border flex items-center justify-center shrink-0 overflow-hidden ${themeStyle.iconBox}`}
                            >
                              {item.logoUrl ? (
                                <Image
                                  src={item.logoUrl}
                                  alt={`Logo ${item.name}`}
                                  width={36}
                                  height={36}
                                  unoptimized
                                  className="h-full w-full object-contain p-1"
                                />
                              ) : (
                                <ItemIcon
                                  className="h-5 w-5"
                                  strokeWidth={1.75}
                                />
                              )}
                            </span>

                            <span
                              className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold whitespace-nowrap ${themeStyle.badge}`}
                            >
                              {item.category}
                            </span>
                          </div>

                          {/* Nama Cabang Ekskul */}
                          <h3 className="mt-4 text-base font-extrabold text-slate-900 leading-snug">
                            {item.name}
                          </h3>
                        </div>

                        {/* 4 Baris Detail Berikon */}
                        <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2.5 text-xs">
                          <li className="flex items-start gap-2.5 text-slate-600">
                            <UserRound
                              className="h-4 w-4 text-slate-400 shrink-0 mt-0.5"
                              strokeWidth={1.75}
                            />
                            <span className="leading-snug">{item.advisor}</span>
                          </li>
                          <li className="flex items-start gap-2.5 text-slate-600">
                            <Clock
                              className="h-4 w-4 text-slate-400 shrink-0 mt-0.5"
                              strokeWidth={1.75}
                            />
                            <span className="leading-snug tabular-nums">
                              {item.schedule}
                            </span>
                          </li>
                          <li className="flex items-start gap-2.5 text-slate-600">
                            <MapPin
                              className="h-4 w-4 text-slate-400 shrink-0 mt-0.5"
                              strokeWidth={1.75}
                            />
                            <span className="leading-snug">
                              {item.location}
                            </span>
                          </li>
                          <li className="flex items-start gap-2.5 text-emerald-700 font-semibold">
                            <Award
                              className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                              strokeWidth={1.75}
                            />
                            <span className="leading-snug">
                              {item.achievement}
                            </span>
                          </li>
                        </ul>
                      </article>
                    </ScrollReveal>
                  );
                })}
              </div>

              {/* Bar Paginasi Bawah (6 Kartu per Halaman) */}
              <ScrollReveal variant="fade-up" delay={120} duration={500}>
                <div className="mt-6 rounded-2xl bg-white border border-slate-200/85 px-4 sm:px-5 py-3.5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
                  <p className="text-xs sm:text-[13px] text-slate-500 text-center sm:text-left">
                    Menampilkan{" "}
                    <span className="font-bold text-slate-800 tabular-nums">
                      {ekskulStart}–{ekskulEnd}
                    </span>{" "}
                    dari{" "}
                    <span className="font-bold text-slate-800 tabular-nums">
                      {EXTRACURRICULARS_LIST.length}
                    </span>{" "}
                    cabang ekstrakurikuler • Halaman{" "}
                    <span className="font-bold text-slate-800 tabular-nums">
                      {ekskulPage}
                    </span>{" "}
                    dari{" "}
                    <span className="font-bold text-slate-800 tabular-nums">
                      {totalEkskulPages}
                    </span>
                  </p>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={ekskulPage <= 1}
                      onClick={() =>
                        setEkskulPage((prev) => Math.max(1, prev - 1))
                      }
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                      <ChevronLeft
                        className="h-3.5 w-3.5"
                        strokeWidth={1.75}
                      />
                      <span>Sebelumnya</span>
                    </button>

                    {Array.from(
                      { length: totalEkskulPages },
                      (_, idx) => idx + 1
                    ).map((pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => setEkskulPage(pageNum)}
                        aria-current={
                          ekskulPage === pageNum ? "page" : undefined
                        }
                        className={
                          ekskulPage === pageNum
                            ? "h-8 min-w-8 px-2 rounded-lg text-xs font-bold bg-[#1A235C] text-white transition cursor-pointer tabular-nums"
                            : "h-8 min-w-8 px-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer tabular-nums"
                        }
                      >
                        {pageNum}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={ekskulPage >= totalEkskulPages}
                      onClick={() =>
                        setEkskulPage((prev) =>
                          Math.min(totalEkskulPages, prev + 1)
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                    >
                      <span>Berikutnya</span>
                      <ChevronRight
                        className="h-3.5 w-3.5"
                        strokeWidth={1.75}
                      />
                    </button>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          )}
        </div>
      </div>

      {/* Modal Detail Prestasi */}
      {selectedAchievement && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedAchievement.title}
          onClick={() => setSelectedAchievement(null)}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-2xl"
          >
            {/* Visual Foto / Poster Utuh (object-contain) */}
            <div className="relative p-3 sm:p-4 bg-slate-100 border-b border-slate-200/80">
              {selectedAchievement.imageUrl ? (
                <Image
                  src={selectedAchievement.imageUrl}
                  alt={selectedAchievement.title}
                  width={1000}
                  height={1250}
                  unoptimized
                  className="object-contain max-h-[60vh] w-full bg-slate-100 rounded-xl"
                />
              ) : (
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#0D1A4B] via-[#1A2D78] to-[#11215B]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px]"
                  />
                  <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-6 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 border border-white/20 p-2.5 shadow-md">
                      <Image
                        src="/images/P1RB.png"
                        alt="Logo SD My Dolphin Christian School"
                        width={48}
                        height={48}
                        unoptimized
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <p className="mt-3 text-xs font-extrabold tracking-widest uppercase text-amber-300">
                      {selectedAchievement.rank} • {selectedAchievement.year}
                    </p>
                    <p className="mt-1 text-xs text-blue-100/80">
                      SD Swasta My Dolphin Christian School
                    </p>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setSelectedAchievement(null)}
                aria-label="Tutup detail prestasi"
                className="absolute top-5 right-5 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/75 text-white border border-white/20 hover:bg-slate-900 transition cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Konten Detail Modal */}
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-1.5 mb-3">
                <span
                  className={`rounded-md px-2.5 py-1 text-xs font-extrabold ${getRankBadgeClass(
                    selectedAchievement.rank
                  )}`}
                >
                  {selectedAchievement.rank}
                </span>
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 tabular-nums">
                  {selectedAchievement.year}
                </span>
                <span className="rounded-md bg-blue-50 border border-blue-100 px-2.5 py-1 text-xs font-semibold text-[#1A235C]">
                  {selectedAchievement.category}
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
                {selectedAchievement.title}
              </h3>

              <dl className="mt-4 divide-y divide-slate-100 text-xs sm:text-[13px]">
                <div className="py-2.5 flex items-start justify-between gap-4">
                  <dt className="inline-flex items-center gap-2 text-slate-500 shrink-0">
                    <UserRound
                      className="h-4 w-4 text-[#1A235C]"
                      strokeWidth={1.75}
                    />
                    <span>Peraih Prestasi</span>
                  </dt>
                  <dd className="font-bold text-slate-900 text-right">
                    {selectedAchievement.studentName}
                  </dd>
                </div>

                <div className="py-2.5 flex items-start justify-between gap-4">
                  <dt className="inline-flex items-center gap-2 text-slate-500 shrink-0">
                    <Building2
                      className="h-4 w-4 text-slate-400"
                      strokeWidth={1.75}
                    />
                    <span>Penyelenggara</span>
                  </dt>
                  <dd className="font-semibold text-slate-800 text-right">
                    {selectedAchievement.organizer}
                  </dd>
                </div>

                <div className="py-2.5 flex items-start justify-between gap-4">
                  <dt className="inline-flex items-center gap-2 text-slate-500 shrink-0">
                    <MapPin
                      className="h-4 w-4 text-emerald-600"
                      strokeWidth={1.75}
                    />
                    <span>Tingkat</span>
                  </dt>
                  <dd className="font-bold text-emerald-700 text-right">
                    {selectedAchievement.level}
                  </dd>
                </div>

                <div className="py-2.5 flex items-start justify-between gap-4">
                  <dt className="inline-flex items-center gap-2 text-slate-500 shrink-0">
                    <CalendarDays
                      className="h-4 w-4 text-[#1A235C]"
                      strokeWidth={1.75}
                    />
                    <span>Tahun &amp; Kategori</span>
                  </dt>
                  <dd className="font-semibold text-slate-800 text-right tabular-nums">
                    {selectedAchievement.year} • {selectedAchievement.category}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <a
                  href="https://www.instagram.com/mydolphinchristianschool_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A235C] hover:underline"
                >
                  <span>Lihat Dokumentasi di Instagram</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedAchievement(null)}
                  className="rounded-xl bg-[#1A235C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#13204F] transition cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
