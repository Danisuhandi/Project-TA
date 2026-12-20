import type { AcademicPreviewMode } from "@spmb/shared";

export type PreviewMode = AcademicPreviewMode;

export interface CalendarDocument {
  id: string;
  title: string;
  category?: string;
  academicYear: string;
  semester: string;
  pageCountLabel: string;
  previewMode: PreviewMode;
  fileUrl: string | null;
  fileName?: string | null;
}

export const FALLBACK_CALENDAR_DOCUMENTS: readonly CalendarDocument[] = [
  {
    id: "kalender-akademik-ganjil-genap-2026-2027",
    title: "Kalender Akademik Semester Ganjil & Genap",
    category: "Kalender Akademik",
    academicYear: "TA 2026/2027",
    semester: "Semester I & II",
    pageCountLabel: "1 Halaman",
    previewMode: "placeholder",
    fileUrl: null,
  },
  {
    id: "kalender-kegiatan-sekolah-2026-2027",
    title: "Kalender Kegiatan Rohani, Budaya 5S & Kokurikuler",
    category: "Kalender Akademik",
    academicYear: "TA 2026/2027",
    semester: "Semester I & II",
    pageCountLabel: "1 Halaman",
    previewMode: "placeholder",
    fileUrl: null,
  },
];
