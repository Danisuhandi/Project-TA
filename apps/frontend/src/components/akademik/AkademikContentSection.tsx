"use client";

import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { PageSectionHeader } from "@/components/shared/PageSectionHeader";
import { CalendarDocumentCard } from "./CalendarDocumentCard";
import { DocumentViewerModal } from "./DocumentViewerModal";
import {
  CALENDAR_DOCUMENTS,
  type CalendarDocument,
} from "./data/calendar-data";

export function AkademikContentSection() {
  const [selectedDoc, setSelectedDoc] = useState<CalendarDocument | null>(null);

  return (
    <section className="min-h-[calc(100vh-200px)] overflow-x-clip bg-[#F5F7FB] py-8 sm:py-10">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <PageSectionHeader
          badgeLabel="Akademik"
          badgeIcon={CalendarDays}
          title="Kalender Akademik"
          rightSlot={
            <span className="inline-flex rounded-xl bg-white/15 px-3 py-1.5 text-xs font-semibold text-white tabular-nums">
              {CALENDAR_DOCUMENTS.length} Dokumen
            </span>
          }
        />

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {CALENDAR_DOCUMENTS.map((doc, index) => (
            <CalendarDocumentCard
              key={doc.id}
              doc={doc}
              index={index}
              onOpen={setSelectedDoc}
            />
          ))}
        </div>
      </div>

      {selectedDoc ? (
        <DocumentViewerModal
          doc={selectedDoc}
          onClose={() => setSelectedDoc(null)}
        />
      ) : null}
    </section>
  );
}
