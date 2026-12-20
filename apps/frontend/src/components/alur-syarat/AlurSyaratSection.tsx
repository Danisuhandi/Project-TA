"use client";

import { FileCheck2 } from "lucide-react";
import type { SpmbTabKey } from "@spmb/shared";
import { PageSectionHeader } from "@/components/shared/PageSectionHeader";
import { AdmissionFaqAccordion } from "./AdmissionFaqAccordion";
import { AdmissionStepsGrid } from "./AdmissionStepsGrid";
import { AlurSyaratCtaBanner } from "./AlurSyaratCtaBanner";
import { RequirementsSection } from "./RequirementsSection";

interface AlurSyaratSectionProps {
  embedded?: boolean;
  onSwitchTab?: (tab: SpmbTabKey) => void;
}

export function AlurSyaratSection({
  embedded = false,
  onSwitchTab,
}: AlurSyaratSectionProps) {
  const content = (
    <>
      {!embedded ? (
        <PageSectionHeader
          badgeLabel="Panduan SPMB TA 2026/2027"
          badgeIcon={FileCheck2}
          title="Alur & Syarat Pendaftaran Murid Baru"
          subtitle="Pelajari tahapan pendaftaran, ketentuan usia, serta daftar berkas yang perlu disiapkan sebelum mengisi formulir SPMB online SD Swasta My Dolphin Christian School."
        />
      ) : null}

      <AdmissionStepsGrid embedded={embedded} />
      <RequirementsSection />
      <AdmissionFaqAccordion />
      <AlurSyaratCtaBanner onSwitchTab={onSwitchTab} />
    </>
  );

  if (embedded) return <div>{content}</div>;

  return (
    <section className="min-h-[calc(100vh-200px)] overflow-x-clip bg-[#F8FAFC] py-8 sm:py-12">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {content}
      </div>
    </section>
  );
}
