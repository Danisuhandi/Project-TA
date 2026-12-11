"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Building2,
  CheckCircle2,
  Compass,
  FileText,
  FolderClock,
  GraduationCap,
  Landmark,
  Network,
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

const MISSION_ITEMS: readonly string[] = [
  "Meningkatkan profesionalisme dan kompetensi pendidik serta tenaga kependidikan secara berkelanjutan.",
  "Menumbuhkan semangat berinovasi, berpikir kritis, dan berprestasi di bidang akademik maupun non-akademik.",
  "Melaksanakan pembelajaran aktif, kreatif, dan bimbingan belajar yang efektif serta ramah anak.",
  "Membentuk karakter siswa yang beriman, berbudi pekerti luhur, disiplin, dan berlandaskan kasih Kristiani.",
  "Menjaga keharmonisan serta menumbuhkembangkan budaya dan nilai kebangsaan di lingkungan sekolah.",
  "Memelihara lingkungan sekolah yang bersih, aman, nyaman, dan mendukung tumbuh kembang peserta didik.",
  "Meningkatkan literasi digital dan pemanfaatan teknologi informasi bagi guru maupun siswa sejak usia dini.",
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
                    “Terwujudnya Generasi Unggul, Berkarakter Kristiani, Cerdas,
                    dan Adaptif Terhadap Perkembangan Teknologi”
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-100 flex items-center gap-2.5 text-xs text-slate-500">
                  <GraduationCap
                    className="h-4 w-4 text-[#16265C] shrink-0"
                    strokeWidth={1.75}
                  />
                  <span>
                    Landasan penyelenggaraan pendidikan dasar berkarakter
                    Kristiani dan berdaya saing digital.
                  </span>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-xs">
                <span className="inline-flex items-center rounded-md bg-emerald-50 border border-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                  Misi Strategis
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
