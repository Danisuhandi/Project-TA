"use client";

import { useSearchParams } from "next/navigation";
import { Building2 } from "lucide-react";
import { PageSectionHeader } from "@/components/shared/PageSectionHeader";
import { FasilitasTab } from "./FasilitasTab";
import { GuruStaffTab } from "./GuruStaffTab";
import { IdentitasTab } from "./IdentitasTab";
import { StrukturTab } from "./StrukturTab";
import { VisiMisiTab } from "./VisiMisiTab";

type ProfilTabKey =
  | "visi-misi"
  | "struktur"
  | "guru-staff"
  | "identitas"
  | "fasilitas";

const PROFIL_SECTION_TITLES: Record<ProfilTabKey, string> = {
  "visi-misi": "Visi & Misi",
  struktur: "Struktur Organisasi",
  "guru-staff": "Dewan Guru",
  identitas: "Identitas Sekolah",
  fasilitas: "Fasilitas Sekolah",
};

function parseProfilTab(rawTab: string | null): ProfilTabKey {
  if (
    rawTab === "visi-misi" ||
    rawTab === "struktur" ||
    rawTab === "guru-staff" ||
    rawTab === "identitas" ||
    rawTab === "fasilitas"
  ) {
    return rawTab;
  }
  return "visi-misi";
}

export function ProfilContentSection() {
  const searchParams = useSearchParams();
  const activeTab = parseProfilTab(searchParams.get("tab"));

  return (
    <section className="min-h-[calc(100vh-200px)] overflow-x-clip bg-[#F5F7FB] py-8 sm:py-10">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <PageSectionHeader
          badgeLabel="Profil Sekolah"
          badgeIcon={Building2}
          title={PROFIL_SECTION_TITLES[activeTab]}
        />

        <div key={activeTab} className="mt-6">
          {activeTab === "visi-misi" ? <VisiMisiTab /> : null}
          {activeTab === "struktur" ? <StrukturTab /> : null}
          {activeTab === "guru-staff" ? <GuruStaffTab /> : null}
          {activeTab === "identitas" ? <IdentitasTab /> : null}
          {activeTab === "fasilitas" ? <FasilitasTab /> : null}
        </div>
      </div>
    </section>
  );
}
