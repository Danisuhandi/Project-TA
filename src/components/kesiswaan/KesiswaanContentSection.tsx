"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  HeartHandshake,
  MapPin,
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

const ACHIEVEMENTS_PER_PAGE = 8;

const ACHIEVEMENTS_LIST: readonly AchievementItem[] = [
  {
    id: "prestasi-1",
    rank: "Medali Emas",
    year: "2026",
    category: "Olahraga",
    title: "Kejuaraan Pencak Silat Pelajar (O2SN) Kategori Seni Tunggal SD",
    studentName: "Peserta Didik SD My Dolphin",
    organizer: "Dinas Pendidikan & IPSI Kota Bandar Lampung",
    level: "Tingkat Kota",
  },
  {
    id: "prestasi-2",
    rank: "Juara 1",
    year: "2026",
    category: "Akademik",
    title: "Olimpiade Matematika & Sains Sekolah Dasar",
    studentName: "Peserta Didik SD My Dolphin",
    organizer: "Kompetisi Sains Pelajar Bandar Lampung",
    level: "Tingkat Kota",
  },
  {
    id: "prestasi-3",
    rank: "Juara 1",
    year: "2026",
    category: "Seni Budaya",
    title: "Festival & Lomba Seni Siswa Nasional (FLS2N) Menyanyi Solo",
    studentName: "Peserta Didik SD My Dolphin",
    organizer: "KKG Seni & Dinas Pendidikan Kota Bandar Lampung",
    level: "Tingkat Kecamatan",
  },
  {
    id: "prestasi-4",
    rank: "Juara 2",
    year: "2026",
    category: "Seni Budaya",
    title: "FLS2N Cabang Gambar Bercerita & Seni Rupa Anak",
    studentName: "Peserta Didik SD My Dolphin",
    organizer: "Dinas Pendidikan & Kebudayaan Bandar Lampung",
    level: "Tingkat Kota",
  },
  {
    id: "prestasi-5",
    rank: "Juara 1",
    year: "2025",
    category: "Akademik",
    title: "English Storytelling & Speech Competition Jenjang SD",
    studentName: "Peserta Didik SD My Dolphin",
    organizer: "Forum Literasi Bahasa Inggris Lampung",
    level: "Tingkat Provinsi",
  },
  {
    id: "prestasi-6",
    rank: "Juara 2",
    year: "2025",
    category: "Olahraga",
    title: "Kejuaraan Renang Pelajar Kelompok Umur Sekolah Dasar",
    studentName: "Peserta Didik SD My Dolphin",
    organizer: "PRSI Kota Bandar Lampung",
    level: "Tingkat Kota",
  },
  {
    id: "prestasi-7",
    rank: "Juara 1",
    year: "2025",
    category: "Keagamaan",
    title: "Lomba Cerdas Cermat Alkitab (CCA) & Pujian Anak Kristen",
    studentName: "Tim CCA SD My Dolphin",
    organizer: "Panitia Paskah & Sekolah Minggu Bandar Lampung",
    level: "Tingkat Kota",
  },
  {
    id: "prestasi-8",
    rank: "Juara 3",
    year: "2025",
    category: "Seni Budaya",
    title: "Lomba Musik Ansambel Gitar & Pianika Pelajar SD",
    studentName: "Tim Musik SD My Dolphin",
    organizer: "Festival Seni Pelajar Lampung",
    level: "Tingkat Kota",
  },
  {
    id: "prestasi-9",
    rank: "Juara 2",
    year: "2025",
    category: "Akademik",
    title: "Lomba Bertutur & Cerdas Cermat Literasi Sekolah Dasar",
    studentName: "Peserta Didik SD My Dolphin",
    organizer: "Dinas Perpustakaan Kota Bandar Lampung",
    level: "Tingkat Kota",
  },
  {
    id: "prestasi-10",
    rank: "Medali Perak",
    year: "2025",
    category: "Olahraga",
    title: "Kejuaraan Pencak Silat Pelajar Kategori Tanding Putra/Putri",
    studentName: "Peserta Didik SD My Dolphin",
    organizer: "IPSI Provinsi Lampung",
    level: "Tingkat Provinsi",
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

interface EkskulItem {
  id: string;
  title: string;
  category: string;
  schedule: string;
  description: string;
  icon: LucideIcon;
}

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

const EKSKUL_ITEMS: readonly EkskulItem[] = [
  {
    id: "koding-ai-tik",
    title: "Koding & AI / TIK",
    category: "Teknologi & Digital",
    schedule: "Program Unggulan",
    description:
      "Pengenalan logika pemrograman dasar, literasi komputer, dan kecerdasan artifisial secara menyenangkan di Laboratorium Komputer.",
    icon: Cpu,
  },
  {
    id: "renang",
    title: "Renang",
    category: "Olahraga Air",
    schedule: "Mingguan Terjadwal",
    description:
      "Pelatihan teknik dasar renang, kebugaran jasmani, dan keselamatan air secara terarah bersama pembina di Kolam Renang Sekolah.",
    icon: Waves,
  },
  {
    id: "pramuka",
    title: "Pramuka",
    category: "Kepanduan Wajib",
    schedule: "Hari Kamis",
    description:
      "Pembentukan kemandirian, disiplin, kepemimpinan, kerja sama regu, dan kecintaan terhadap alam serta tanah air.",
    icon: Award,
  },
  {
    id: "seni-budaya-musik",
    title: "Seni Budaya & Musik",
    category: "Seni & Kreativitas",
    schedule: "Minat & Bakat",
    description:
      "Pengembangan bakat seni vokal, gitar, pianika, melukis, dan apresiasi seni budaya untuk persiapan pentas serta FLS2N.",
    icon: Palette,
  },
  {
    id: "olahraga-permainan",
    title: "Olahraga & Permainan",
    category: "Jasmani & Prestasi",
    schedule: "Minat & Bakat",
    description:
      "Pembinaan pencak silat (O2SN), olahraga beregu, dan permainan edukatif untuk melatih sportivitas serta kesehatan tubuh.",
    icon: Trophy,
  },
  {
    id: "klub-literasi",
    title: "Klub Literasi & Taman Baca",
    category: "Akademik & Bahasa",
    schedule: "Penguatan Literasi",
    description:
      "Kegiatan membaca bersama, bercerita (storytelling), menulis kreatif, dan pendampingan lomba bertutur di Taman Baca sekolah.",
    icon: BookOpen,
  },
];

function getRankBadgeClass(rank: string): string {
  const normalized = rank.toLowerCase();
  if (normalized.includes("1") || normalized.includes("emas")) {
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
  const [selectedAchievement, setSelectedAchievement] =
    useState<AchievementItem | null>(null);

  const totalAchievementPages = Math.max(
    1,
    Math.ceil(ACHIEVEMENTS_LIST.length / ACHIEVEMENTS_PER_PAGE)
  );
  const achievementOffset = (achievementPage - 1) * ACHIEVEMENTS_PER_PAGE;
  const paginatedAchievements = ACHIEVEMENTS_LIST.slice(
    achievementOffset,
    achievementOffset + ACHIEVEMENTS_PER_PAGE
  );
  const achievementStart =
    ACHIEVEMENTS_LIST.length === 0 ? 0 : achievementOffset + 1;
  const achievementEnd = Math.min(
    achievementOffset + ACHIEVEMENTS_PER_PAGE,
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
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                        Dokumentasi prestasi akademik, olahraga, seni budaya,
                        dan keagamaan peserta didik.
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
                              className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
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
                      {totalAchievementPages}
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
                      { length: totalAchievementPages },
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
                      disabled={achievementPage >= totalAchievementPages}
                      onClick={() =>
                        setAchievementPage((prev) =>
                          Math.min(totalAchievementPages, prev + 1)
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

          {/* TAB 4: Ekstrakurikuler */}
          {activeTab === "ekskul" && (
            <div role="tabpanel">
              <ScrollReveal variant="fade-up" delay={0} duration={500}>
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Kegiatan Ekstrakurikuler &amp; Pengembangan Bakat
                  </h2>
                </div>
              </ScrollReveal>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                {EKSKUL_ITEMS.map((item, index) => {
                  const ItemIcon = item.icon;
                  return (
                    <ScrollReveal
                      key={item.id}
                      variant="fade-up"
                      delay={index * 75}
                      duration={500}
                      className="h-full"
                    >
                      <article className="h-full rounded-2xl bg-white border border-slate-200/85 p-6 shadow-xs hover:border-blue-200 hover:shadow-sm transition-all flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center text-[#1A235C] shrink-0">
                              <ItemIcon
                                className="h-5 w-5"
                                strokeWidth={1.75}
                              />
                            </span>
                            <span className="rounded-lg bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#1A235C] whitespace-nowrap">
                              {item.schedule}
                            </span>
                          </div>

                          <p className="mt-4 text-[11px] font-bold tracking-wider uppercase text-emerald-700">
                            {item.category}
                          </p>
                          <h3 className="mt-1 text-base font-extrabold text-slate-900 leading-snug">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </article>
                    </ScrollReveal>
                  );
                })}
              </div>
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
            className="w-full max-w-xl rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-2xl"
          >
            {/* Visual Foto / Poster Atas */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#0D1A4B] via-[#1A2D78] to-[#11215B]">
              {selectedAchievement.imageUrl ? (
                <Image
                  src={selectedAchievement.imageUrl}
                  alt={selectedAchievement.title}
                  fill
                  unoptimized
                  className="object-cover object-center"
                />
              ) : (
                <>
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
                </>
              )}

              <button
                type="button"
                onClick={() => setSelectedAchievement(null)}
                aria-label="Tutup detail prestasi"
                className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-slate-950/75 text-white border border-white/20 hover:bg-slate-900 transition cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>

              <div className="absolute bottom-3 left-4 z-20 flex flex-wrap items-center gap-1.5">
                <span
                  className={`rounded-md px-2.5 py-1 text-xs font-extrabold shadow-xs ${getRankBadgeClass(
                    selectedAchievement.rank
                  )}`}
                >
                  {selectedAchievement.rank}
                </span>
                <span className="rounded-md bg-slate-950/75 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-xs tabular-nums">
                  {selectedAchievement.year}
                </span>
                <span className="rounded-md bg-[#1A235C]/90 border border-white/15 px-2.5 py-1 text-xs font-semibold text-blue-100 backdrop-blur-xs">
                  {selectedAchievement.category}
                </span>
              </div>
            </div>

            {/* Konten Detail Modal */}
            <div className="p-5 sm:p-6">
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
