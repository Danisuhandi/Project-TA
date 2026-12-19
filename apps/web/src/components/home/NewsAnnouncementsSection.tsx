"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { AnnouncementCard } from "./AnnouncementCard";
import { AnnouncementModals } from "./AnnouncementModals";
import {
  SCHOOL_ANNOUNCEMENTS,
  type AnnouncementItem,
} from "./data/announcements-data";

export { SCHOOL_ANNOUNCEMENTS, type AnnouncementItem };

export function NewsAnnouncementsSection() {
  const [selectedItem, setSelectedItem] = useState<AnnouncementItem | null>(
    null
  );
  const [showAllModal, setShowAllModal] = useState(false);

  return (
    <section
      id="warta-pengumuman"
      className="w-full scroll-mt-24 bg-[#F5F7FB] pb-12 sm:pb-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal variant="fade-up" delay={0}>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#003696] uppercase">
                Informasi Terkini
              </p>
              <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Warta &amp; Pengumuman
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowAllModal(true)}
              className="group inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#003696] transition-colors hover:text-[#002875] sm:text-sm"
            >
              <span>Lihat Semua</span>
              <ChevronRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={2.2}
              />
            </button>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {SCHOOL_ANNOUNCEMENTS.map((item, index) => (
            <AnnouncementCard
              key={item.id}
              item={item}
              index={index}
              onSelect={setSelectedItem}
            />
          ))}
        </div>
      </div>

      <AnnouncementModals
        showAllModal={showAllModal}
        onShowAllChange={setShowAllModal}
        selectedItem={selectedItem}
        onSelectItem={setSelectedItem}
      />
    </section>
  );
}
