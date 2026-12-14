"use client";

import { useState } from "react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  Armchair,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Droplets,
  Heart,
  HeartHandshake,
  Layers,
  Monitor,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
  Sprout,
  Target,
  Trophy,
  Users,
  Waves,
  X,
  Zap,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type ProfilTabKey =
  | "visi-misi"
  | "struktur"
  | "guru-staff"
  | "identitas"
  | "fasilitas";

type FacilityIconKey =
  | "building"
  | "monitor"
  | "book"
  | "trophy"
  | "waves"
  | "heart"
  | "sparkles"
  | "briefcase"
  | "users"
  | "sofa"
  | "sprout"
  | "droplets"
  | "zap";

interface FacilityItem {
  id: string;
  title: string;
  badge: string;
  icon: FacilityIconKey;
}

const FACILITIES_PER_PAGE = 6;

const FACILITIES_LIST: readonly FacilityItem[] = [
  {
    id: "ruang-belajar",
    title: "Ruang Belajar Kondusif & Nyaman",
    badge: "Prasarana Utama",
    icon: "building",
  },
  {
    id: "lab-komputer",
    title: "Laboratorium Komputer (TIK & Koding)",
    badge: "Pembelajaran TIK",
    icon: "monitor",
  },
  {
    id: "taman-baca",
    title: "Taman Baca & Sudut Literasi",
    badge: "Sarana Literasi",
    icon: "book",
  },
  {
    id: "lapangan-bermain",
    title: "Lapangan Bermain & Area Olahraga",
    badge: "Aktivitas Jasmani",
    icon: "trophy",
  },
  {
    id: "kolam-renang",
    title: "Kolam Renang Sekolah",
    badge: "Olahraga Renang",
    icon: "waves",
  },
  {
    id: "uks-p3k",
    title: "Ruang Unit Kesehatan Sekolah (UKS) & P3K",
    badge: "Layanan Kesehatan",
    icon: "heart",
  },
  {
    id: "ruang-serbaguna",
    title: "Ruang Serba Guna & Bina Karakter",
    badge: "Kegiatan Bersama",
    icon: "sparkles",
  },
  {
    id: "ruang-kepsek",
    title: "Ruang Kepala Sekolah",
    badge: "Ruang Pimpinan",
    icon: "briefcase",
  },
  {
    id: "ruang-guru",
    title: "Ruang Dewan Guru",
    badge: "Ruang Pendidik",
    icon: "users",
  },
  {
    id: "ruang-tunggu",
    title: "Ruang Tunggu Orang Tua & Tamu",
    badge: "Layanan Tamu",
    icon: "sofa",
  },
  {
    id: "taman-edukasi",
    title: "Taman Tanaman Hias, Buah & Apotek Hidup",
    badge: "Sumber Belajar",
    icon: "sprout",
  },
  {
    id: "toilet-wastafel",
    title: "Toilet Bersih & Fasilitas Cuci Tangan Air Mengalir",
    badge: "Sanitasi & Higienis",
    icon: "droplets",
  },
  {
    id: "listrik-air",
    title: "Instalasi Listrik & Sumber Air Bersih",
    badge: "Utilitas Sekolah",
    icon: "zap",
  },
];

const FACILITY_ICON_MAP: Record<FacilityIconKey, LucideIcon> = {
  building: Building2,
  monitor: Monitor,
  book: BookOpen,
  trophy: Trophy,
  waves: Waves,
  heart: Heart,
  sparkles: Sparkles,
  briefcase: Briefcase,
  users: Users,
  sofa: Armchair,
  sprout: Sprout,
  droplets: Droplets,
  zap: Zap,
};

interface SchoolIdentityItem {
  label: string;
  value: string;
  isBadge?: boolean;
  isMono?: boolean;
  href?: string;
}

const IDENTITY_LEFT_ITEMS: readonly SchoolIdentityItem[] = [
  { label: "Nama Sekolah", value: "SD Swasta My Dolphin Christian School" },
  { label: "NPSN / Status", value: "10814985 / Swasta", isMono: true },
  {
    label: "Peringkat Akreditasi",
    value: "Terakreditasi B (Baik)",
    isBadge: true,
  },
  { label: "Kepala Sekolah", value: "Ermina Deasya Zwesty, S.Pd., M.Pd." },
  { label: "NUPTK Kepala Sekolah", value: "4743753655300062", isMono: true },
  {
    label: "Kurikulum & Pendekatan",
    value: "Kurikulum Merdeka (Deep Learning)",
  },
];

const IDENTITY_RIGHT_ITEMS: readonly SchoolIdentityItem[] = [
  {
    label: "Alamat Sekolah",
    value:
      "Jl. Selat Malaka III Gg. Selat Sunda IV No. 9, Kec. Panjang, Kota Bandar Lampung",
  },
  { label: "Kecamatan / Kota", value: "Kecamatan Panjang, Kota Bandar Lampung" },
  { label: "Provinsi", value: "Provinsi Lampung" },
  { label: "Kontak / WhatsApp", value: "0812-7249-733 (Ms. Dea)" },
  {
    label: "Media Sosial Resmi",
    value: "@mydolphinchristianschool_",
    href: "https://www.instagram.com/mydolphinchristianschool_",
  },
  { label: "Motto Sekolah", value: "Let’s Open Your Mind With Us" },
];

interface StaffMember {
  id: string;
  name: string;
  role: string;
  education: string;
  nuptk?: string;
  category: "Guru";
  photo: string;
}

const ITEMS_PER_PAGE = 9;

const STAFF_DIRECTORY: readonly StaffMember[] = [
  {
    id: "staff-1",
    name: "Ermina Deasya Zwesty, S.Pd., M.Pd.",
    role: "Kepala Sekolah SD",
    education: "S2 Pendidikan",
    nuptk: "NUPTK. 4743753655300062",
    category: "Guru",
    photo: "/images/P4.jpg",
  },
  {
    id: "staff-2",
    name: "Edgy Christinaningrat, S.IP.,MM",
    role: "Guru & Tim Pengembang KSP",
    education: "S2 Manajemen",
    nuptk: "NUPTK. 8252756656210003",
    category: "Guru",
    photo: "/images/P5.jpeg",
  },
  {
    id: "staff-3",
    name: "Febriany, S.Pd.",
    role: "Tenaga Pendidik SD",
    education: "S1 Pendidikan",
    nuptk: "Status: Aktif • SD My Dolphin",
    category: "Guru",
    photo: "/images/P6.jpg",
  },
  {
    id: "staff-4",
    name: "Aditya Pratama Sihotang",
    role: "Tenaga Pendidik SD",
    education: "Tenaga Pendidik SD Swasta My Dolphin",
    nuptk: "Status: Aktif • SD My Dolphin",
    category: "Guru",
    photo: "/images/P7.jpeg",
  },
  {
    id: "staff-5",
    name: "Jessica",
    role: "Tenaga Pendidik SD",
    education: "Tenaga Pendidik SD Swasta My Dolphin",
    nuptk: "Status: Aktif • SD My Dolphin",
    category: "Guru",
    photo: "/images/P8.jpg",
  },
];

const PROFIL_TABS: readonly { key: ProfilTabKey; label: string }[] = [
  { key: "visi-misi", label: "Visi Misi" },
  { key: "struktur", label: "Struktur Organisasi" },
  { key: "guru-staff", label: "Dewan Guru" },
  { key: "identitas", label: "Identitas Sekolah" },
  { key: "fasilitas", label: "Fasilitas" },
];

const VISION_PILLARS: readonly {
  title: string;
  subtitle: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Takut akan Tuhan",
    subtitle: "Karakter Kristiani & Budi Pekerti",
    icon: HeartHandshake,
  },
  {
    title: "Penguasaan IPTEK",
    subtitle: "Literasi, Numerasi & Koding AI",
    icon: Cpu,
  },
  {
    title: "Seni & Budaya",
    subtitle: "Kreativitas & Kearifan Lokal",
    icon: Palette,
  },
];

const MISSION_ITEMS: readonly string[] = [
  "Mewujudkan peserta didik yang memiliki kompetensi sesuai standar kompetensi yang tercantum dalam standar isi pendidikan dasar.",
  "Mewujudkan lulusan yang takut akan Tuhan, cerdas, jujur, bijaksana, sehat jasmani, kreatif, dan inovatif.",
  "Mewujudkan pendidik dan tenaga kependidikan yang memiliki kompetensi dan berkualifikasi standar.",
  "Mewujudkan prasarana dan sarana pendidikan standar yang mendukung proses pembelajaran.",
  "Mewujudkan manajemen sekolah yang efektif dan efisien.",
  "Mewujudkan standar penilaian sesuai standar kompetensi lulusan.",
];

const EDUCATION_GOALS: readonly { number: string; text: string }[] = [
  {
    number: "01",
    text: "Mewujudkan kemampuan berpikir kritis, kreatif, dan praktis.",
  },
  {
    number: "02",
    text: "Membangun kesadaran diri, manajemen diri, dan kesadaran sosial.",
  },
  {
    number: "03",
    text: "Mengembangkan kemampuan memaknai pengalaman, menemukan nilai, dan bertindak kreatif.",
  },
  {
    number: "04",
    text: "Mewujudkan jiwa optimisme, daya juang, dan kebiasaan hidup sehat.",
  },
  {
    number: "05",
    text: "Mengembangkan pribadi yang menghargai keberagaman SARA, peduli KLMTD, dan lingkungan.",
  },
  {
    number: "06",
    text: "Mengembangkan pribadi yang bersyukur dan beriman teguh kepada Tuhan.",
  },
  {
    number: "07",
    text: "Mewujudkan kemandirian, kejujuran, disiplin, dan tanggung jawab.",
  },
  {
    number: "08",
    text: "Membangun komunikasi dan kolaborasi dalam suasana persaudaraan sejati.",
  },
];

interface OrgLeaderData {
  badge: string;
  name: string;
  identity: string;
  photo: string;
}

interface OrgCommitteeData {
  badge: string;
  name: string;
  subtitle: string;
  photo?: string;
}

interface OrgStaffItem {
  id: string;
  name: string;
  photo: string;
  badge: string;
  identity: string;
}

interface OrgUnitItem {
  badge: string;
  title: string;
  highlighted: boolean;
}

interface OrgStudentsData {
  badge: string;
  title: string;
  subtitle: string;
}

const ORG_LEADER: OrgLeaderData = {
  badge: "KEPALA SEKOLAH",
  name: "Ermina Deasya Zwesty, S.Pd., M.Pd.",
  identity: "NUPTK. 4743753655300062",
  photo: "/images/P4.jpg",
};

const ORG_COMMITTEE: OrgCommitteeData = {
  badge: "KETUA KOMITE SEKOLAH",
  name: "Diana",
  subtitle: "Mitra Strategis & Pengawas Internal Sekolah",
};

const ORG_STAFF: readonly OrgStaffItem[] = [
  {
    id: "org-guru-1",
    name: "Edgy Christinaningrat, S.IP.,MM",
    photo: "/images/P5.jpeg",
    badge: "Guru & Tim Pengembang KSP",
    identity: "NUPTK. 8252756656210003",
  },
  {
    id: "org-guru-2",
    name: "Febriany, S.Pd.",
    photo: "/images/P6.jpg",
    badge: "Tenaga Pendidik SD",
    identity: "SD Swasta My Dolphin",
  },
  {
    id: "org-guru-3",
    name: "Aditya Pratama Sihotang",
    photo: "/images/P7.jpeg",
    badge: "Tenaga Pendidik SD",
    identity: "SD Swasta My Dolphin",
  },
  {
    id: "org-guru-4",
    name: "Jessica",
    photo: "/images/P8.jpg",
    badge: "Tenaga Pendidik SD",
    identity: "SD Swasta My Dolphin",
  },
];

const ORG_UNITS: readonly OrgUnitItem[] = [
  {
    badge: "Unit Penunjang Akademik",
    title: "Laboratorium Komputer & Taman Baca",
    highlighted: false,
  },
  {
    badge: "Unsur Pelaksana Pendidik",
    title: "Dewan Guru Kelas, Mapel & Koding AI",
    highlighted: true,
  },
  {
    badge: "Unit Pembinaan Karakter",
    title: "Pembina Ekstrakurikuler & Budaya 5S",
    highlighted: false,
  },
];

const ORG_STUDENTS: OrgStudentsData = {
  badge: "SUBJEK PENDIDIKAN",
  title: "Peserta Didik SD Swasta My Dolphin Christian School",
  subtitle: "19 Siswa Aktif • Kelas I – VI (Fase A, B & C)",
};

function IdentityDetailRow({ item }: { item: SchoolIdentityItem }) {
  return (
    <div className="py-4 flex items-start justify-between gap-4 hover:bg-slate-50/60 transition-colors">
      <dt className="text-xs sm:text-[13px] font-medium text-slate-500 shrink-0">
        {item.label}
      </dt>
      <dd className="max-w-[62%] text-right">
        {item.isBadge ? (
          <span className="inline-flex rounded-md bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
            {item.value}
          </span>
        ) : item.href ? (
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-[13px] font-bold text-[#1A235C] hover:underline"
          >
            {item.value}
          </a>
        ) : item.isMono ? (
          <span className="text-xs sm:text-[13px] font-bold font-mono text-[#1A235C]">
            {item.value}
          </span>
        ) : (
          <span className="block text-xs sm:text-[13px] font-bold text-slate-900 leading-relaxed">
            {item.value}
          </span>
        )}
      </dd>
    </div>
  );
}

function OrgVerticalConnector({
  withNode = true,
  compact = false,
}: {
  withNode?: boolean;
  compact?: boolean;
}) {
  if (!withNode) {
    return (
      <div
        aria-hidden="true"
        className={`flex justify-center ${compact ? "h-6" : "h-8"}`}
      >
        <div className="h-full w-px bg-slate-300" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex flex-col items-center justify-center"
    >
      <div className={compact ? "h-3 w-px bg-slate-300" : "h-4 w-px bg-slate-300"} />
      <div className="flex h-5 w-3.5 items-center justify-center rounded-full border border-slate-200/90 bg-white">
        <span className="h-2 w-0.5 rounded-full bg-[#1A235C]" />
      </div>
      <div className={compact ? "h-3 w-px bg-slate-300" : "h-4 w-px bg-slate-300"} />
    </div>
  );
}

function OrgTreeBranch({
  columns,
  direction,
}: {
  columns: 3 | 4;
  direction: "split" | "merge";
}) {
  const indices = Array.from({ length: columns }, (_, i) => i);
  const gridColsClass = columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  const barVerticalPos = direction === "split" ? "top-0" : "bottom-0";

  return (
    <div
      aria-hidden="true"
      className={`hidden lg:grid ${gridColsClass} gap-5`}
    >
      {indices.map((idx) => {
        const isFirst = idx === 0;
        const isLast = idx === columns - 1;
        const barHorizontalClass = isFirst
          ? "left-1/2 -right-5"
          : isLast
            ? "-left-5 right-1/2"
            : "-left-5 -right-5";

        return (
          <div key={idx} className="relative h-7">
            <div
              className={`absolute ${barVerticalPos} ${barHorizontalClass} h-px bg-slate-300`}
            />
            <div className="mx-auto h-full w-px bg-slate-300" />
          </div>
        );
      })}
    </div>
  );
}

function SectionHeading({
  icon: Icon,
  title,
}: {
  icon: LucideIcon;
  title: string;
}) {
  return (
    <div className="mt-8 flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#16265C] text-white shrink-0">
        <Icon className="h-4 w-4" strokeWidth={1.75} />
      </span>
      <h2 className="text-lg sm:text-xl font-bold text-slate-900">{title}</h2>
    </div>
  );
}

export function ProfilContentSection() {
  const [activeTab, setActiveTab] = useState<ProfilTabKey>("visi-misi");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [facilityPage, setFacilityPage] = useState<number>(1);

  const totalFacilityPages = Math.ceil(
    FACILITIES_LIST.length / FACILITIES_PER_PAGE
  );
  const facilityOffset = (facilityPage - 1) * FACILITIES_PER_PAGE;
  const paginatedFacilities = FACILITIES_LIST.slice(
    facilityOffset,
    facilityOffset + FACILITIES_PER_PAGE
  );
  const facilityStart = facilityOffset + 1;
  const facilityEnd = Math.min(
    facilityOffset + FACILITIES_PER_PAGE,
    FACILITIES_LIST.length
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredStaff = STAFF_DIRECTORY.filter((item) => {
    if (!normalizedQuery) return true;

    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.role.toLowerCase().includes(normalizedQuery) ||
      item.education.toLowerCase().includes(normalizedQuery) ||
      (item.nuptk?.toLowerCase().includes(normalizedQuery) ?? false)
    );
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStaff.length / ITEMS_PER_PAGE)
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startOffset = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
  const paginatedStaff = filteredStaff.slice(
    startOffset,
    startOffset + ITEMS_PER_PAGE
  );
  const startIndex = filteredStaff.length === 0 ? 0 : startOffset + 1;
  const endIndex = Math.min(
    startOffset + ITEMS_PER_PAGE,
    filteredStaff.length
  );

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleResetSearch = () => {
    setSearchQuery("");
    setCurrentPage(1);
  };

  return (
    <section className="overflow-x-clip bg-[#F8FAFC] min-h-[calc(100vh-200px)] py-10 sm:py-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Halaman Profil (Rata Kiri) */}
        <ScrollReveal variant="fade-up" delay={0} duration={500}>
          <header className="text-left">
            <div className="inline-flex items-center gap-2 rounded-lg bg-blue-50 border border-blue-100 px-3 py-1.5 text-xs font-semibold text-[#16265C]">
              <Building2 className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Profil Lembaga Pendidikan</span>
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl md:text-[34px] font-extrabold tracking-tight text-slate-900">
              Profil Resmi SD My Dolphin Christian School
            </h1>
          </header>
        </ScrollReveal>

        {/* Bar Navigasi Tab Kategori */}
        <ScrollReveal variant="fade-up" delay={80} duration={500}>
          <div
            role="tablist"
            aria-label="Kategori Profil Sekolah"
            className="mt-6 inline-flex flex-wrap items-center gap-1.5 rounded-2xl bg-white p-1.5 border border-slate-200/90 shadow-xs"
          >
            {PROFIL_TABS.map((tab) => {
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
                      ? "rounded-xl bg-[#16265C] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs transition-all duration-200 cursor-pointer"
                      : "rounded-xl px-4 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200 cursor-pointer"
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Pembungkus Konten Tab Aktif (Memicu Animasi Masuk saat Berpindah Tab) */}
        <div key={activeTab}>
        {/* Konten Tab 1: Visi Misi */}
        {activeTab === "visi-misi" && (
          <div role="tabpanel">
            <ScrollReveal variant="fade-up" delay={0} duration={500}>
              <SectionHeading
                icon={Compass}
                title="Visi & Misi SD My Dolphin Christian School"
              />
            </ScrollReveal>

            <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              <ScrollReveal
                variant="fade-right"
                delay={80}
                duration={600}
                className="h-full"
              >
                <div className="h-full rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-xs flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center rounded-md bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-bold text-[#16265C]">
                      Visi Sekolah
                    </span>
                    <p className="mt-4 text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
                      “Terwujudnya lulusan yang berlandaskan takut akan Tuhan,
                      IPTEK, dan seni budaya.”
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <p className="text-[11px] font-bold tracking-wider uppercase text-slate-400">
                      MOTTO SEKOLAH
                    </p>
                    <p className="mt-1 text-sm font-semibold italic text-[#13286E]">
                      “Let&rsquo;s Open Your Mind With Us”
                    </p>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {VISION_PILLARS.map((pillar) => {
                        const PillarIcon = pillar.icon;
                        return (
                          <div
                            key={pillar.title}
                            className="rounded-xl bg-slate-50 border border-slate-200/70 p-3"
                          >
                            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 border border-blue-100 text-[#13286E]">
                              <PillarIcon
                                className="h-3.5 w-3.5"
                                strokeWidth={1.75}
                              />
                            </div>
                            <p className="mt-2 text-xs font-bold text-slate-900 leading-snug">
                              {pillar.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                              {pillar.subtitle}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal
                variant="fade-left"
                delay={140}
                duration={600}
                className="h-full"
              >
                <div className="h-full rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-xs">
                  <span className="inline-flex items-center rounded-md bg-emerald-50 border border-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    Misi Sekolah
                  </span>

                  <ul className="mt-5 space-y-3.5">
                    {MISSION_ITEMS.map((mission) => (
                      <li key={mission} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <span className="text-xs sm:text-[13.5px] text-slate-600 leading-relaxed">
                          {mission}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>

            {/* Seksi Bawah: Tujuan Satuan Pendidikan (8 Fokus Utama) */}
            <ScrollReveal variant="fade-up" delay={100} duration={600}>
              <div className="mt-6 rounded-2xl bg-white border border-slate-200/85 shadow-xs p-6 sm:p-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-semibold text-[#13286E]">
                    <Target className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Tujuan Satuan Pendidikan</span>
                  </span>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Disusun berdasarkan prinsip SMART dan selaras dengan 8
                    Dimensi Profil Lulusan Kurikulum Merdeka.
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                  {EDUCATION_GOALS.map((goal, index) => (
                    <ScrollReveal
                      key={goal.number}
                      variant="fade-up"
                      delay={index * 45}
                      duration={480}
                      className="h-full"
                    >
                      <div className="h-full rounded-xl border border-slate-200/75 bg-slate-50/60 px-4 py-3 flex items-start gap-3">
                        <span className="inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-md bg-[#16265C] text-[11px] font-bold text-white tabular-nums mt-0.5">
                          {goal.number}
                        </span>
                        <p className="text-xs sm:text-[13.5px] text-slate-700 leading-relaxed">
                          {goal.text}
                        </p>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        )}

        {/* Konten Tab 2: Struktur Organisasi (Bagan 5 Tingkat) */}
        {activeTab === "struktur" && (
          <div role="tabpanel">
            <ScrollReveal variant="fade-up" delay={0} duration={500}>
              <div className="mt-8 flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1A235C] text-white">
                  <Layers className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Struktur Organisasi Sekolah
                </h2>
              </div>
            </ScrollReveal>

            <div className="mt-5 rounded-2xl bg-white border border-slate-200/85 shadow-xs px-4 py-8 sm:px-8 sm:py-12">
              {/* Tingkat 1: Kepala Sekolah */}
              <ScrollReveal variant="zoom-in" delay={60} duration={550}>
                <div className="w-full max-w-[420px] mx-auto rounded-2xl bg-[#1A235C] px-6 py-7 text-center shadow-lg shadow-[#1A235C]/15">
                  <div className="relative h-24 w-24 mx-auto overflow-hidden rounded-full ring-4 ring-white shadow-md">
                    <Image
                      src={ORG_LEADER.photo}
                      alt={ORG_LEADER.name}
                      fill
                      unoptimized
                      className="object-cover object-top"
                    />
                  </div>
                  <span className="mt-4 inline-flex rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-bold tracking-wider uppercase text-blue-100">
                    {ORG_LEADER.badge}
                  </span>
                  <h3 className="mt-2.5 text-lg font-extrabold text-white">
                    {ORG_LEADER.name}
                  </h3>
                  <p className="mt-1 text-xs font-mono tracking-wide text-blue-200/85">
                    {ORG_LEADER.identity}
                  </p>
                </div>
              </ScrollReveal>

              {/* Penghubung Tingkat 1 -> Tingkat 2 */}
              <OrgVerticalConnector />

              {/* Tingkat 2: Ketua Komite Sekolah */}
              <ScrollReveal variant="fade-up" delay={120} duration={550}>
                <div className="w-full max-w-[360px] mx-auto rounded-2xl bg-[#F4F8FF] border border-blue-200/90 px-6 py-6 text-center">
                  {ORG_COMMITTEE.photo ? (
                    <div className="relative h-20 w-20 mx-auto overflow-hidden rounded-full border-2 border-[#1A235C]/20 shadow-xs">
                      <Image
                        src={ORG_COMMITTEE.photo}
                        alt={ORG_COMMITTEE.name}
                        fill
                        unoptimized
                        className="object-cover object-top"
                      />
                    </div>
                  ) : (
                    <div className="h-20 w-20 rounded-full bg-white border-2 border-[#1A235C]/20 mx-auto flex items-center justify-center shadow-xs">
                      <Users
                        className="h-8 w-8 text-[#1A235C]"
                        strokeWidth={1.75}
                      />
                    </div>
                  )}
                  <span className="mt-3.5 inline-flex rounded-full bg-blue-100/90 px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-[#1A235C]">
                    {ORG_COMMITTEE.badge}
                  </span>
                  <h3 className="mt-2 text-base font-extrabold text-slate-900">
                    {ORG_COMMITTEE.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {ORG_COMMITTEE.subtitle}
                  </p>
                </div>
              </ScrollReveal>

              {/* Penghubung Tingkat 2 -> Tingkat 3 (Cabang 4 Kolom di Desktop) */}
              <OrgVerticalConnector compact />
              <OrgTreeBranch columns={4} direction="split" />

              {/* Tingkat 3: Jajaran Dewan Guru & Staf (4 Kartu) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {ORG_STAFF.map((staff, index) => (
                  <ScrollReveal
                    key={staff.id}
                    variant="fade-up"
                    delay={index * 80}
                    duration={550}
                    className="h-full"
                  >
                    <div className="h-full rounded-2xl bg-white border border-slate-200/90 px-4 py-6 text-center shadow-xs hover:border-blue-200 hover:shadow-sm transition-all flex flex-col items-center">
                      <div className="relative h-20 w-20 mx-auto overflow-hidden rounded-full ring-2 ring-[#1A235C]/25">
                        <Image
                          src={staff.photo}
                          alt={staff.name}
                          fill
                          unoptimized
                          className="object-cover object-top"
                        />
                      </div>
                      <span className="mt-3.5 inline-flex rounded-md bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-[#1A235C]">
                        {staff.badge}
                      </span>
                      <h3 className="mt-2 text-sm font-extrabold text-slate-900 leading-snug">
                        {staff.name}
                      </h3>
                      <p className="mt-1 text-[11px] font-mono text-slate-500">
                        {staff.identity}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Penghubung Tingkat 3 -> Tingkat 4 (Gabung 4 Kolom -> Node -> Cabang 3 Kolom di Desktop) */}
              <OrgTreeBranch columns={4} direction="merge" />
              <OrgVerticalConnector compact />
              <OrgTreeBranch columns={3} direction="split" />

              {/* Tingkat 4: 3 Unit Pelaksana Sekolah */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {ORG_UNITS.map((unit, index) => (
                  <ScrollReveal
                    key={unit.title}
                    variant="fade-up"
                    delay={index * 90}
                    duration={550}
                    className="h-full"
                  >
                    <div
                      className={
                        unit.highlighted
                          ? "h-full rounded-2xl bg-[#F4F8FF] border border-blue-200/90 px-5 py-6 text-center"
                          : "h-full rounded-2xl bg-white border border-slate-200/90 px-5 py-6 text-center"
                      }
                    >
                      <span
                        className={
                          unit.highlighted
                            ? "inline-flex rounded-md bg-[#1A235C] px-3 py-1 text-[11px] font-semibold text-white"
                            : "inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600"
                        }
                      >
                        {unit.badge}
                      </span>
                      <h3 className="mt-2.5 text-sm sm:text-[15px] font-extrabold text-slate-900">
                        {unit.title}
                      </h3>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Penghubung Tingkat 4 -> Tingkat 5 */}
              <OrgVerticalConnector withNode={false} />

              {/* Tingkat 5: Subjek Pendidikan */}
              <ScrollReveal variant="zoom-in" delay={100} duration={550}>
                <div className="w-full max-w-[540px] mx-auto rounded-2xl bg-[#F0FDF7] border border-emerald-200/90 px-6 py-6 text-center">
                  <span className="inline-flex rounded-full bg-emerald-100/90 px-3 py-1 text-[11px] font-bold tracking-wider uppercase text-emerald-700">
                    {ORG_STUDENTS.badge}
                  </span>
                  <h3 className="mt-2.5 text-base sm:text-lg font-extrabold text-slate-900">
                    {ORG_STUDENTS.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">
                    {ORG_STUDENTS.subtitle}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        )}

        {/* Konten Tab 3: Dewan Guru (Direktori Interaktif) */}
        {activeTab === "guru-staff" && (
          <div role="tabpanel">
            {/* Header Seksi Tab */}
            <ScrollReveal variant="fade-up" delay={0} duration={500}>
              <div className="mt-8 flex items-center gap-3.5">
                <span className="h-10 w-10 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Users className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                    Dewan Guru
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    {STAFF_DIRECTORY.length} Pendidik Aktif • SD Swasta My
                    Dolphin Christian School
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Bar Pencarian & Indikator Jumlah Guru */}
            <ScrollReveal variant="fade-up" delay={80} duration={500}>
              <div className="mt-5 rounded-2xl bg-white border border-slate-200/85 p-3 sm:p-3.5 shadow-xs flex flex-col md:flex-row items-stretch md:items-center gap-3">
                <div className="relative flex-1">
                  <Search
                    className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.75}
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    placeholder="Cari nama guru, NUPTK, atau jabatan..."
                    aria-label="Cari dewan guru"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-9 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-[#1A235C] focus:outline-none focus:ring-2 focus:ring-[#1A235C]/10 transition"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => handleSearchChange("")}
                      aria-label="Hapus pencarian"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  )}
                </div>

                <span className="shrink-0 rounded-xl bg-[#1A235C] px-4 py-2 text-center text-xs sm:text-[13px] font-bold text-white tabular-nums">
                  Total {filteredStaff.length} Guru
                </span>
              </div>
            </ScrollReveal>

            {/* Grid Kartu 3 Kolom atau State Kosong */}
            {paginatedStaff.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paginatedStaff.map((member, index) => (
                  <ScrollReveal
                    key={member.id}
                    variant="fade-up"
                    delay={Math.min(index * 55, 220)}
                    duration={450}
                    className="h-full"
                  >
                    <div className="h-full rounded-2xl bg-white border border-slate-200/85 p-4 sm:p-5 shadow-xs hover:border-blue-200 hover:shadow-sm transition-all flex items-start gap-4">
                      <div className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-full overflow-hidden ring-2 ring-slate-100 shrink-0">
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          unoptimized
                          className="object-cover object-top"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm sm:text-[15px] font-extrabold text-slate-900 leading-snug">
                            {member.name}
                          </h3>
                          <span className="shrink-0 rounded-md px-2.5 py-0.5 text-[11px] font-semibold bg-blue-50 text-[#1A235C]">
                            {member.category}
                          </span>
                        </div>

                        <p className="mt-0.5 text-xs font-semibold text-slate-700 leading-snug">
                          {member.role}
                        </p>
                        <p className="mt-1 text-xs text-slate-500 leading-snug">
                          {member.education}
                        </p>
                        {member.nuptk && (
                          <p className="mt-1.5 text-[11px] font-mono tracking-wide text-slate-400 truncate">
                            {member.nuptk}
                          </p>
                        )}
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-2xl bg-white border border-dashed border-slate-200 py-12 px-6 text-center flex flex-col items-center justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <Users className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <p className="mt-3.5 text-sm font-bold text-slate-800">
                  Data dewan guru tidak ditemukan
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Coba gunakan kata kunci pencarian yang lain.
                </p>
                <button
                  type="button"
                  onClick={handleResetSearch}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#1A235C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#13204F] transition cursor-pointer"
                >
                  Reset Pencarian
                </button>
              </div>
            )}

            {/* Bar Paginasi Bawah */}
            <ScrollReveal variant="fade-up" delay={120} duration={500}>
              <div className="mt-6 rounded-2xl bg-white border border-slate-200/85 px-4 sm:px-5 py-3.5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs sm:text-[13px] text-slate-500 text-center sm:text-left">
                  {filteredStaff.length === 0 ? (
                    "Menampilkan 0 dewan guru"
                  ) : (
                    <>
                      Menampilkan{" "}
                      <span className="font-bold text-slate-800 tabular-nums">
                        {startIndex}–{endIndex}
                      </span>{" "}
                      dari{" "}
                      <span className="font-bold text-slate-800 tabular-nums">
                        {filteredStaff.length}
                      </span>{" "}
                      dewan guru • Halaman{" "}
                      <span className="font-bold text-slate-800 tabular-nums">
                        {safeCurrentPage}
                      </span>{" "}
                      dari{" "}
                      <span className="font-bold text-slate-800 tabular-nums">
                        {totalPages}
                      </span>
                    </>
                  )}
                </p>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={safeCurrentPage <= 1}
                    onClick={() =>
                      setCurrentPage((prev) => Math.max(1, prev - 1))
                    }
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Sebelumnya</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                    (pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => setCurrentPage(pageNum)}
                        aria-current={
                          safeCurrentPage === pageNum ? "page" : undefined
                        }
                        className={
                          safeCurrentPage === pageNum
                            ? "h-8 min-w-8 px-2 rounded-lg text-xs font-bold bg-[#1A235C] text-white transition cursor-pointer tabular-nums"
                            : "h-8 min-w-8 px-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer tabular-nums"
                        }
                      >
                        {pageNum}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    disabled={safeCurrentPage >= totalPages}
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    }
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                  >
                    <span>Berikutnya</span>
                    <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        )}

        {/* Konten Tab 4: Identitas Sekolah */}
        {activeTab === "identitas" && (
          <div role="tabpanel">
            {/* Header Seksi Tab */}
            <ScrollReveal variant="fade-up" delay={0} duration={500}>
              <div className="mt-8 flex items-center gap-3">
                <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Identitas Resmi Sekolah
                </h2>
              </div>
            </ScrollReveal>

            {/* Kartu Ringkasan Atas */}
            <ScrollReveal variant="fade-up" delay={80} duration={550}>
              <div className="mt-5 rounded-2xl bg-white border border-slate-200/85 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
                <div className="h-16 w-16 sm:h-[72px] sm:w-[72px] rounded-2xl bg-white border border-slate-200/85 p-2 flex items-center justify-center shrink-0 shadow-2xs">
                  <Image
                    src="/images/P1RB.png"
                    alt="Logo SD My Dolphin Christian School"
                    width={56}
                    height={56}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                </div>

                <div>
                  <span className="inline-flex rounded-md bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase text-[#1A235C]">
                    TERAKREDITASI B
                  </span>
                  <h3 className="mt-1.5 text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                    SD Swasta My Dolphin Christian School
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-[13px] font-mono text-slate-500">
                    NPSN: 10814985 • Jenjang Sekolah Dasar (SD) Swasta
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Kartu Tabel Detail 2 Kolom */}
            <ScrollReveal variant="fade-up" delay={140} duration={600}>
              <div className="mt-5 rounded-2xl bg-white border border-slate-200/85 px-5 py-3 sm:px-8 sm:py-5 shadow-xs">
                <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
                  <dl className="divide-y divide-slate-100">
                    {IDENTITY_LEFT_ITEMS.map((item) => (
                      <IdentityDetailRow key={item.label} item={item} />
                    ))}
                  </dl>

                  <dl className="divide-y divide-slate-100 border-t border-slate-100 lg:border-t-0">
                    {IDENTITY_RIGHT_ITEMS.map((item) => (
                      <IdentityDetailRow key={item.label} item={item} />
                    ))}
                  </dl>
                </div>
              </div>
            </ScrollReveal>
          </div>
        )}

        {/* Konten Tab 5: Fasilitas & Sarana Sekolah */}
        {activeTab === "fasilitas" && (
          <div role="tabpanel">
            {/* Header Seksi Tab */}
            <ScrollReveal variant="fade-up" delay={0} duration={500}>
              <div className="mt-8 flex items-center gap-3">
                <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <Building2 className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Fasilitas &amp; Sarana Sekolah
                </h2>
              </div>
            </ScrollReveal>

            {/* Grid Kartu 3 Kolom (6 Kartu per Halaman) */}
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {paginatedFacilities.map((facility, index) => {
                const FacilityIcon = FACILITY_ICON_MAP[facility.icon];
                return (
                  <ScrollReveal
                    key={`${facility.id}-p${facilityPage}`}
                    variant="fade-up"
                    delay={index * 65}
                    duration={480}
                    className="h-full"
                  >
                    <div className="h-full rounded-2xl bg-white border border-slate-200/85 p-5 sm:p-6 shadow-xs hover:border-blue-200 hover:shadow-sm transition-all flex flex-col justify-between min-h-[132px]">
                      <div className="flex items-center justify-between gap-3">
                        <span className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center text-[#1A235C] shrink-0">
                          <FacilityIcon
                            className="h-5 w-5"
                            strokeWidth={1.75}
                          />
                        </span>
                        <span className="rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1A235C] whitespace-nowrap">
                          {facility.badge}
                        </span>
                      </div>

                      <div className="mt-5">
                        <h3 className="text-sm sm:text-[15px] font-extrabold text-slate-900 leading-snug">
                          {facility.title}
                        </h3>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Bar Paginasi Bawah */}
            <ScrollReveal variant="fade-up" delay={120} duration={500}>
              <div className="mt-6 rounded-2xl bg-white border border-slate-200/85 px-4 sm:px-5 py-3.5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs sm:text-[13px] text-slate-500 text-center sm:text-left">
                  Menampilkan{" "}
                  <span className="font-bold text-slate-800 tabular-nums">
                    {facilityStart}–{facilityEnd}
                  </span>{" "}
                  dari{" "}
                  <span className="font-bold text-slate-800 tabular-nums">
                    {FACILITIES_LIST.length}
                  </span>{" "}
                  fasilitas sarana • Halaman{" "}
                  <span className="font-bold text-slate-800 tabular-nums">
                    {facilityPage}
                  </span>{" "}
                  dari{" "}
                  <span className="font-bold text-slate-800 tabular-nums">
                    {totalFacilityPages}
                  </span>
                </p>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={facilityPage <= 1}
                    onClick={() =>
                      setFacilityPage((prev) => Math.max(1, prev - 1))
                    }
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Sebelumnya</span>
                  </button>

                  {Array.from(
                    { length: totalFacilityPages },
                    (_, idx) => idx + 1
                  ).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setFacilityPage(pageNum)}
                      aria-current={
                        facilityPage === pageNum ? "page" : undefined
                      }
                      className={
                        facilityPage === pageNum
                          ? "h-8 min-w-8 px-2 rounded-lg text-xs font-bold bg-[#1A235C] text-white transition cursor-pointer tabular-nums"
                          : "h-8 min-w-8 px-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition cursor-pointer tabular-nums"
                      }
                    >
                      {pageNum}
                    </button>
                  ))}

                  <button
                    type="button"
                    disabled={facilityPage >= totalFacilityPages}
                    onClick={() =>
                      setFacilityPage((prev) =>
                        Math.min(totalFacilityPages, prev + 1)
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition cursor-pointer"
                  >
                    <span>Berikutnya</span>
                    <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        )}
        </div>
      </div>
    </section>
  );
}
