"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { PageSectionHeader } from "@/components/shared/PageSectionHeader";
import {
  ACHIEVEMENTS_LIST,
  type AchievementItem,
} from "./data/achievements-data";
import { EXTRACURRICULARS_LIST } from "./data/extracurriculars-data";
import { EkskulTab } from "./EkskulTab";
import { KarakterTab } from "./KarakterTab";
import { PrestasiTab } from "./PrestasiTab";
import { TataTertibTab } from "./TataTertibTab";

const AchievementDetailModal = dynamic(
  () =>
    import("./AchievementDetailModal").then((m) => m.AchievementDetailModal),
  { ssr: false }
);

type KesiswaanTab = "tata-tertib" | "prestasi" | "karakter" | "ekskul";

const KESISWAAN_SECTION_TITLES: Record<KesiswaanTab, string> = {
  "tata-tertib": "Tata Tertib Siswa",
  prestasi: "Prestasi Siswa",
  karakter: "Budaya 5S & Karakter",
  ekskul: "Ekstrakurikuler",
};

function parseKesiswaanTab(rawTab: string | null): KesiswaanTab {
  if (
    rawTab === "tata-tertib" ||
    rawTab === "prestasi" ||
    rawTab === "karakter" ||
    rawTab === "ekskul"
  ) {
    return rawTab;
  }
  return "tata-tertib";
}

export function KesiswaanContentSection() {
  const searchParams = useSearchParams();
  const activeTab = parseKesiswaanTab(searchParams.get("tab"));
  const [selectedAchievement, setSelectedAchievement] =
    useState<AchievementItem | null>(null);

  const countBadge =
    activeTab === "prestasi" ? (
      <span className="inline-flex rounded-lg border border-slate-200/80 bg-white px-3 py-1 text-xs font-semibold text-slate-600 tabular-nums">
        {ACHIEVEMENTS_LIST.length} Prestasi
      </span>
    ) : activeTab === "ekskul" ? (
      <span className="inline-flex rounded-lg border border-slate-200/80 bg-white px-3 py-1 text-xs font-semibold text-slate-600 tabular-nums">
        {EXTRACURRICULARS_LIST.length} Ekskul
      </span>
    ) : null;

  return (
    <section className="min-h-[calc(100vh-200px)] overflow-x-clip bg-[#F5F7FB] py-6 sm:py-8">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <PageSectionHeader
          badgeLabel="Kesiswaan"
          title={KESISWAAN_SECTION_TITLES[activeTab]}
          rightSlot={countBadge}
        />

        <div key={activeTab} className="mt-6">
          {activeTab === "tata-tertib" ? <TataTertibTab /> : null}
          {activeTab === "prestasi" ? (
            <PrestasiTab onSelectAchievement={setSelectedAchievement} />
          ) : null}
          {activeTab === "karakter" ? <KarakterTab /> : null}
          {activeTab === "ekskul" ? <EkskulTab /> : null}
        </div>
      </div>

      {selectedAchievement ? (
        <AchievementDetailModal
          achievement={selectedAchievement}
          onClose={() => setSelectedAchievement(null)}
        />
      ) : null}
    </section>
  );
}
