"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Download,
  ExternalLink,
  FileText,
  FolderClock,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { SchoolLetterhead } from "@/components/shared/SchoolLetterhead";
import type { CalendarDocument } from "./data/calendar-data";

const MIN_ZOOM = 50;
const MAX_ZOOM = 175;
const ZOOM_STEP = 25;

interface DocumentViewerModalProps {
  doc: CalendarDocument;
  onClose: () => void;
}

export function DocumentViewerModal({
  doc,
  onClose,
}: DocumentViewerModalProps) {
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/80 p-3 sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-2xl"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 bg-[#003696] px-4 py-4 text-white sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-zinc-200">
              <FileText className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div className="min-w-0">
              <h3 className="truncate text-sm font-extrabold text-white sm:text-base">
                {doc.title}
              </h3>
              <p className="text-[11px] text-zinc-400 tabular-nums sm:text-xs">
                {doc.academicYear}, {doc.semester} ({doc.pageCountLabel})
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {doc.previewMode !== "placeholder" && doc.fileUrl ? (
              <a
                href={doc.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={doc.fileName ?? undefined}
                className="hidden items-center gap-1.5 rounded-lg border border-white/20 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/25 sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Unduh</span>
              </a>
            ) : null}

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela dokumen"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2.5 sm:px-6">
          <span className="text-xs font-semibold text-slate-600">
            {doc.previewMode === "placeholder"
              ? "Pratinjau Kanvas Dokumen Resmi"
              : doc.previewMode === "pdf"
                ? "Pratinjau Dokumen PDF"
                : "Pratinjau Gambar Dokumen"}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z - ZOOM_STEP))}
              disabled={zoom <= MIN_ZOOM}
              aria-label="Perkecil tampilan"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ZoomOut className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <span className="min-w-[54px] text-center text-xs font-bold text-slate-800 tabular-nums">
              {zoom}%
            </span>

            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z + ZOOM_STEP))}
              disabled={zoom >= MAX_ZOOM}
              aria-label="Perbesar tampilan"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ZoomIn className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={() => setZoom(100)}
              aria-label="Reset zoom ke 100%"
              className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span className="hidden sm:inline">Reset</span>
            </button>

            {doc.previewMode !== "placeholder" && doc.fileUrl ? (
              <a
                href={doc.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-1 inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-[#003696] transition hover:bg-blue-50"
              >
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span className="hidden sm:inline">Tab Baru</span>
              </a>
            ) : null}
          </div>
        </div>

        <div className="flex flex-1 items-start justify-center overflow-auto bg-slate-200/75 p-4 sm:p-8">
          {doc.previewMode === "pdf" && doc.fileUrl ? (
            <div
              style={{ width: `${Math.round((760 * zoom) / 100)}px` }}
              className="max-w-none shrink-0 overflow-hidden rounded-sm border border-slate-200 bg-white shadow-lg"
            >
              <iframe
                src={doc.fileUrl}
                title={doc.title}
                className="h-[72vh] min-h-[600px] w-full bg-white"
              />
            </div>
          ) : doc.previewMode === "image" && doc.fileUrl ? (
            <div
              style={{ width: `${Math.round((760 * zoom) / 100)}px` }}
              className="max-w-none shrink-0 rounded-sm border border-slate-200 bg-white p-3 shadow-lg sm:p-4"
            >
              <Image
                src={doc.fileUrl}
                alt={doc.title}
                width={1200}
                height={1600}
                unoptimized
                className="h-auto w-full object-contain"
              />
            </div>
          ) : (
            <div
              style={{ width: `${Math.round((720 * zoom) / 100)}px` }}
              className="flex min-h-[620px] max-w-none shrink-0 flex-col justify-between rounded-sm border border-slate-200 bg-white p-8 shadow-lg transition-[width] duration-200 sm:p-12"
            >
              <div>
                <div className="border-b-2 border-[#003696] pb-4">
                  <SchoolLetterhead
                    size="md"
                    eyebrow="YAYASAN PENDIDIKAN MY DOLPHIN"
                  />
                </div>

                <div className="mt-8 text-center">
                  <Badge variant="subtle" className="tracking-wider uppercase">
                    {doc.academicYear}, {doc.semester}
                  </Badge>
                  <h4 className="mt-3 text-lg font-extrabold text-zinc-950 sm:text-xl">
                    {doc.title}
                  </h4>
                </div>

                <div className="mt-8 flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/75 px-6 py-14 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-[#003696] shadow-2xs">
                    <FolderClock className="h-6 w-6" strokeWidth={1.75} />
                  </div>
                  <p className="mt-4 text-sm font-bold text-slate-800">
                    Lampiran Dokumen Asli Sedang Dalam Tahap Unggah
                  </p>
                  <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-500">
                    Pratinjau ini menampilkan lembar dokumen resmi sekolah.
                    Berkas asli dalam format gambar atau PDF akan langsung
                    tampil pada kanvas ini setelah diserahkan oleh Bidang
                    Kurikulum SD Swasta My Dolphin Christian School.
                  </p>
                </div>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-4 text-[11px] text-slate-400">
                <span>SD Swasta My Dolphin Christian School</span>
                <span className="tabular-nums">
                  {doc.pageCountLabel}, {doc.academicYear}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
