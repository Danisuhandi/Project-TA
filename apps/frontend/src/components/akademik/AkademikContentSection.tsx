"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { PageSectionHeader } from "@/components/shared/PageSectionHeader";
import { CalendarDocumentCard } from "./CalendarDocumentCard";
import {
  CALENDAR_DOCUMENTS,
  type CalendarDocument,
} from "./data/calendar-data";

const DocumentViewerModal = dynamic(
  () => import("./DocumentViewerModal").then((m) => m.DocumentViewerModal),
  { ssr: false }
);

export function AkademikContentSection() {
  const [selectedDoc, setSelectedDoc] = useState<CalendarDocument | null>(null);

  return (
    <section className="min-h-[calc(100vh-200px)] overflow-x-clip bg-[#F5F7FB] py-6 sm:py-8">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <PageSectionHeader
          badgeLabel="Akademik"
          title="Kalender Akademik"
          rightSlot={
            <span className="inline-flex rounded-lg border border-slate-200/80 bg-white px-3 py-1 text-xs font-semibold text-slate-600 tabular-nums">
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
