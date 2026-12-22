"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { FileText } from "lucide-react";
import { PageSectionHeader } from "@/components/shared/PageSectionHeader";
import { CalendarDocumentCard } from "./CalendarDocumentCard";
import {
  FALLBACK_CALENDAR_DOCUMENTS,
  type CalendarDocument,
} from "./data/calendar-data";

const DocumentViewerModal = dynamic(
  () => import("./DocumentViewerModal").then((m) => m.DocumentViewerModal),
  { ssr: false }
);

export function AkademikContentSection() {
  const [documents, setDocuments] = useState<CalendarDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoc, setSelectedDoc] = useState<CalendarDocument | null>(null);

  useEffect(() => {
    let active = true;

    async function loadDocuments() {
      try {
        const res = await fetch("/api/academic-documents");
        if (!res.ok) {
          if (active) setDocuments([...FALLBACK_CALENDAR_DOCUMENTS]);
          return;
        }
        const data = (await res.json()) as { items?: CalendarDocument[] };
        if (active && Array.isArray(data.items)) {
          setDocuments(data.items);
        }
      } catch {
        if (active) setDocuments([...FALLBACK_CALENDAR_DOCUMENTS]);
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadDocuments();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="min-h-[calc(100vh-200px)] overflow-x-clip bg-[#F5F7FB] py-6 sm:py-8">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <PageSectionHeader
          badgeLabel="Akademik"
          title="Kalender & Informasi Akademik"
          rightSlot={
            loading ? null : (
              <span className="inline-flex rounded-lg border border-slate-200/80 bg-white px-3 py-1 text-xs font-semibold text-slate-600 tabular-nums">
                {documents.length} Dokumen
              </span>
            )
          }
        />

        {loading ? (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="h-48 animate-pulse rounded-2xl bg-white" />
            <div className="h-48 animate-pulse rounded-2xl bg-white" />
          </div>
        ) : documents.length === 0 ? (
          <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-xs">
            <FileText className="h-9 w-9 text-slate-300" strokeWidth={1.75} />
            <p className="mt-3 text-sm font-semibold text-slate-700">
              Belum ada dokumen akademik yang dipublikasikan
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {documents.map((doc, index) => (
              <CalendarDocumentCard
                key={doc.id}
                doc={doc}
                index={index}
                onOpen={setSelectedDoc}
              />
            ))}
          </div>
        )}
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
