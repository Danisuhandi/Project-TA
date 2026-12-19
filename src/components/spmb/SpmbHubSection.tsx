"use client";

import { useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  FileCheck2,
  GraduationCap,
  SearchCheck,
  UserPlus,
} from "lucide-react";
import { AlurSyaratSection } from "@/components/alur-syarat/AlurSyaratSection";
import { CekStatusSection } from "@/components/cek-status/CekStatusSection";
import { DaftarSPMBSection } from "@/components/daftar/DaftarSPMBSection";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export type SpmbTabKey = "alur-syarat" | "daftar" | "cek-status";

const SPMB_TABS: readonly {
  key: SpmbTabKey;
  label: string;
  icon: typeof FileCheck2;
}[] = [
  { key: "alur-syarat", label: "Alur & Syarat", icon: FileCheck2 },
  { key: "daftar", label: "Daftar SPMB", icon: UserPlus },
  { key: "cek-status", label: "Cek Status", icon: SearchCheck },
];

function parseTabParam(rawTab: string | null): SpmbTabKey {
  if (rawTab === "daftar") return "daftar";
  if (rawTab === "cek-status") return "cek-status";
  return "alur-syarat";
}

export function SpmbHubSection() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabBarRef = useRef<HTMLDivElement | null>(null);

  const urlTab = parseTabParam(searchParams.get("tab"));
  const [activeTab, setActiveTab] = useState<SpmbTabKey>(urlTab);
  const [syncedUrlTab, setSyncedUrlTab] = useState<SpmbTabKey>(urlTab);

  if (urlTab !== syncedUrlTab) {
    setSyncedUrlTab(urlTab);
    setActiveTab(urlTab);
  }

  const handleTabChange = (
    nextTab: SpmbTabKey,
    shouldScrollToTabBar = false
  ) => {
    setActiveTab(nextTab);
    setSyncedUrlTab(nextTab);
    router.replace(`/spmb?tab=${nextTab}`, { scroll: false });

    if (shouldScrollToTabBar && tabBarRef.current) {
      const top =
        tabBarRef.current.getBoundingClientRect().top + window.scrollY - 104;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  };

  const handleInnerSwitchTab = (nextTab: SpmbTabKey) => {
    handleTabChange(nextTab, true);
  };

  return (
    <section className="overflow-x-clip bg-[#F8FAFC] min-h-[calc(100vh-200px)] py-8 sm:py-12">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Header Halaman SPMB */}
        <div className="print:hidden">
          <ScrollReveal variant="fade-up" delay={0} duration={500}>
            <header className="text-left">
              <div className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1A235C]">
                <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Layanan Penerimaan Murid Baru</span>
              </div>

              <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                Sistem Penerimaan Murid Baru (SPMB)
              </h1>

              <p className="mt-1.5 max-w-2xl text-sm text-slate-500 leading-relaxed">
                Pelajari alur &amp; persyaratan, lengkapi formulir pendaftaran
                online, dan pantau status verifikasi berkas dalam satu halaman
                terpadu.
              </p>
            </header>
          </ScrollReveal>

          {/* Bilah 3 Tab Interaktif */}
          <div ref={tabBarRef}>
            <ScrollReveal variant="fade-up" delay={80} duration={500}>
              <div
                role="tablist"
                aria-label="Navigasi layanan SPMB"
                className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-2xl border border-slate-200/85 bg-white p-1.5 shadow-xs"
              >
                {SPMB_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.key;

                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleTabChange(tab.key, false)}
                      className={
                        isActive
                          ? "inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#1A235C] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all duration-200 sm:px-5 sm:text-sm"
                          : "inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-slate-900 sm:px-5 sm:text-sm"
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Konten Tab Aktif */}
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
