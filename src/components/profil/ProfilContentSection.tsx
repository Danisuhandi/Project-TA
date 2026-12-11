"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  FileText,
  FolderClock,
  HeartHandshake,
  Landmark,
  Network,
  Palette,
  Target,
  Users,
} from "lucide-react";

type ProfilTabKey =
  | "visi-misi"
  | "struktur"
  | "guru-staff"
  | "identitas"
  | "fasilitas";

type EmptyStateTabKey = Exclude<ProfilTabKey, "visi-misi">;

const PROFIL_TABS: readonly { key: ProfilTabKey; label: string }[] = [
  { key: "visi-misi", label: "Visi Misi" },
  { key: "struktur", label: "Struktur Organisasi" },
  { key: "guru-staff", label: "Guru & Staff" },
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

const EMPTY_STATE_TABS: Record<
  EmptyStateTabKey,
  {
    icon: LucideIcon;
    sectionTitle: string;
    emptyTitle: string;
  }
> = {
  struktur: {
    icon: Network,
    sectionTitle: "Struktur Organisasi SD My Dolphin Christian School",
    emptyTitle: "Data Struktur Organisasi Belum Tersedia",
  },
  "guru-staff": {
    icon: Users,
    sectionTitle: "Direktori Pendidik & Tenaga Kependidikan",
    emptyTitle: "Data Guru & Staff Belum Tersedia",
  },
  identitas: {
    icon: FileText,
    sectionTitle: "Identitas & Legalitas Satuan Pendidikan",
    emptyTitle: "Data Identitas Sekolah Belum Tersedia",
  },
  fasilitas: {
    icon: Landmark,
    sectionTitle: "Sarana & Prasarana Pembelajaran",
    emptyTitle: "Data Fasilitas Sekolah Belum Tersedia",
  },
};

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
  const activeEmptyTab =
    activeTab === "visi-misi" ? null : EMPTY_STATE_TABS[activeTab];

  return (
    <section className="bg-[#F8FAFC] min-h-[calc(100vh-200px)] py-10 sm:py-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Halaman Profil (Rata Kiri) */}
        <header className="text-left">
          <div className="inline-flex items-center gap-2 rounded-lg bg-blue-50 border border-blue-100 px-3 py-1.5 text-xs font-semibold text-[#16265C]">
            <Building2 className="w-3.5 h-3.5" strokeWidth={1.75} />
            <span>Profil Lembaga Pendidikan</span>
          </div>

          <h1 className="mt-3 text-2xl sm:text-3xl md:text-[34px] font-extrabold tracking-tight text-slate-900">
            Profil Resmi SD My Dolphin Christian School
          </h1>
        </header>

        {/* Bar Navigasi Tab Kategori */}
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
                    ? "rounded-xl bg-[#16265C] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs transition-all cursor-pointer"
                    : "rounded-xl px-4 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all cursor-pointer"
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Konten Tab 1: Visi Misi */}
        {activeTab === "visi-misi" && (
          <div role="tabpanel">
            <SectionHeading
              icon={Compass}
              title="Visi & Misi SD My Dolphin Christian School"
            />

            <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              <div className="rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-xs flex flex-col justify-between">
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

              <div className="rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-xs">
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
            </div>

            {/* Seksi Bawah: Tujuan Satuan Pendidikan (8 Fokus Utama) */}
            <div className="mt-6 rounded-2xl bg-white border border-slate-200/85 shadow-xs p-6 sm:p-7">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-semibold text-[#13286E]">
                  <Target className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Tujuan Satuan Pendidikan</span>
                </span>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Disusun berdasarkan prinsip SMART dan selaras dengan 8 Dimensi
                  Profil Lulusan Kurikulum Merdeka.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                {EDUCATION_GOALS.map((goal) => (
                  <div
                    key={goal.number}
                    className="rounded-xl border border-slate-200/75 bg-slate-50/60 px-4 py-3 flex items-start gap-3"
                  >
                    <span className="inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-md bg-[#16265C] text-[11px] font-bold text-white tabular-nums mt-0.5">
                      {goal.number}
                    </span>
                    <p className="text-xs sm:text-[13.5px] text-slate-700 leading-relaxed">
                      {goal.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Konten Tab 2–5: Wadah Kosong Bersih (Menunggu Konfirmasi Data Resmi Sekolah) */}
        {activeEmptyTab && (
          <div role="tabpanel">
            <SectionHeading
              icon={activeEmptyTab.icon}
              title={activeEmptyTab.sectionTitle}
            />

            <div className="mt-5 rounded-2xl bg-white border border-dashed border-slate-300/90 px-6 py-14 sm:py-16 flex flex-col items-center justify-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <FolderClock className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <h3 className="mt-4 text-sm sm:text-base font-bold text-slate-800">
                {activeEmptyTab.emptyTitle}
              </h3>
              <p className="mt-1.5 max-w-md text-xs sm:text-sm text-slate-500 leading-relaxed">
                Informasi resmi pada bagian ini sedang dalam tahap pendataan dan
                konfirmasi bersama pihak SD My Dolphin Christian School.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
