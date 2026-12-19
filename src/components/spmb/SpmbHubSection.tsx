"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { GraduationCap } from "lucide-react";
import { AlurSyaratSection } from "@/components/alur-syarat/AlurSyaratSection";
import { CekStatusSection } from "@/components/cek-status/CekStatusSection";
import { DaftarSPMBSection } from "@/components/daftar/DaftarSPMBSection";
import { Badge } from "@/components/ui/badge";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export type SpmbTabKey = "alur-syarat" | "daftar" | "cek-status";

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

  const handleInnerSwitchTab = (nextTab: SpmbTabKey) => {
    router.replace(`/spmb?tab=${nextTab}`, { scroll: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="min-h-[calc(100vh-200px)] overflow-x-clip bg-[#FAFAFB] py-8 sm:py-10">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Header Ringkas Halaman SPMB */}
        <div className="print:hidden">
          <ScrollReveal variant="fade-up" delay={0} duration={420}>
            <header className="text-left">
              <Badge variant="subtle" className="px-3 py-1 text-xs font-semibold">
                <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>SPMB Online</span>
              </Badge>

              <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                {SPMB_SECTION_TITLES[activeTab]}
              </h1>
            </header>
          </ScrollReveal>
        </div>

        {/* Konten Seksi Aktif */}
        <div key={activeTab}>
          {activeTab === "alur-syarat" ? (
            <AlurSyaratSection embedded onSwitchTab={handleInnerSwitchTab} />
          ) : null}

          {activeTab === "daftar" ? (
            <DaftarSPMBSection embedded onSwitchTab={handleInnerSwitchTab} />
          ) : null}

          {activeTab === "cek-status" ? (
            <CekStatusSection embedded onSwitchTab={handleInnerSwitchTab} />
          ) : null}
        </div>
      </div>
    </section>
  );
}
