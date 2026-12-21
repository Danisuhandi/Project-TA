"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { GraduationCap } from "lucide-react";
import type { SpmbTabKey } from "@spmb/shared";
import { AlurSyaratSection } from "@/components/alur-syarat/AlurSyaratSection";
import { CekStatusSection } from "@/components/cek-status/CekStatusSection";
import { DaftarSPMBSection } from "@/components/daftar/DaftarSPMBSection";
import { PageSectionHeader } from "@/components/shared/PageSectionHeader";
import { useSiteSettings } from "@/lib/use-site-settings";

export type { SpmbTabKey };

const SPMB_SECTION_TITLES: Record<SpmbTabKey, string> = {
  "alur-syarat": "Alur & Syarat SPMB",
  daftar: "Formulir Pendaftaran SPMB",
  "cek-status": "Cek Status Pendaftaran",
};

function parseTabParam(rawTab: string | null): SpmbTabKey {
  if (rawTab === "daftar") return "daftar";
  if (rawTab === "cek-status") return "cek-status";
  return "alur-syarat";
}

export function SpmbHubSection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeTab = parseTabParam(searchParams.get("tab"));
  const { settings } = useSiteSettings();

  const handleInnerSwitchTab = (nextTab: SpmbTabKey) => {
    router.replace(`/spmb?tab=${nextTab}`, { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="min-h-[calc(100vh-200px)] overflow-x-clip bg-[#F5F7FB] py-8 sm:py-10">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="print:hidden">
          <PageSectionHeader
            badgeLabel={`SPMB Online · TA ${settings.academicYear} · ${settings.registrationWave}`}
            badgeIcon={GraduationCap}
            title={SPMB_SECTION_TITLES[activeTab]}
          />
        </div>

        <div key={activeTab}>
          {activeTab === "alur-syarat" ? (
            <AlurSyaratSection embedded onSwitchTab={handleInnerSwitchTab} />
          ) : null}

          {activeTab === "daftar" ? (
            <DaftarSPMBSection
              embedded
              settings={settings}
              onSwitchTab={handleInnerSwitchTab}
            />
          ) : null}

          {activeTab === "cek-status" ? (
            <CekStatusSection
              embedded
              settings={settings}
              onSwitchTab={handleInnerSwitchTab}
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
