"use client";

import { Download, Eye, FileText, FolderClock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import type { CalendarDocument } from "./data/calendar-data";

interface CalendarDocumentCardProps {
  doc: CalendarDocument;
  index: number;
  onOpen: (doc: CalendarDocument) => void;
}

export function CalendarDocumentCard({
  doc,
  index,
  onOpen,
}: CalendarDocumentCardProps) {
  return (
    <ScrollReveal
      variant="fade-up"
      delay={index * 80}
      duration={480}
      className="h-full"
    >
      <Card
        variant="interactive"
        className="flex h-full flex-col justify-between p-5 sm:p-6"
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-100 text-zinc-800">
              <FileText className="h-5 w-5" strokeWidth={1.75} />
            </span>

            <div className="flex flex-wrap items-center justify-end gap-1.5">
              <Badge variant="secondary" className="tabular-nums">
                {doc.pageCountLabel}
              </Badge>
              {doc.previewMode === "placeholder" ? (
                <Badge variant="warning">
                  <FolderClock className="h-3 w-3" strokeWidth={1.75} />
                  <span>Pratinjau Sementara</span>
                </Badge>
              ) : (
                <Badge variant="success">
                  <span>Dokumen Resmi</span>
                </Badge>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold">
            <Badge variant="subtle" className="tabular-nums">
              {doc.academicYear}
            </Badge>
            <Badge variant="secondary">{doc.semester}</Badge>
          </div>

          <h3 className="mt-3 text-base leading-snug font-extrabold text-zinc-950 sm:text-lg">
            {doc.title}
          </h3>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-zinc-100 pt-4">
          <Button type="button" onClick={() => onOpen(doc)} className="flex-1">
            <Eye className="h-4 w-4" strokeWidth={1.75} />
            <span>Lihat Dokumen</span>
          </Button>

          {doc.previewMode !== "placeholder" ? (
            <a
              href={doc.fileUrl}
              download
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 sm:text-[13px]"
            >
              <Download className="h-4 w-4" strokeWidth={1.75} />
              <span>Unduh</span>
            </a>
          ) : (
            <span className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-dashed border-zinc-200 bg-zinc-50 px-3.5 text-xs font-medium text-zinc-400">
              <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Unduh Segera</span>
            </span>
          )}
        </div>
      </Card>
    </ScrollReveal>
  );
}
