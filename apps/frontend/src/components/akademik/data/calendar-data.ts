export type PreviewMode = "placeholder" | "image" | "pdf";

export interface CalendarDocument {
  id: string;
  title: string;
  academicYear: string;
  semester: string;
  pageCountLabel: string;
  previewMode: PreviewMode;
  fileUrl: string;
}

export const CALENDAR_DOCUMENTS: readonly CalendarDocument[] = [
  {
    id: "kalender-akademik-ganjil-genap-2026-2027",
    title: "Kalender Akademik Semester Ganjil & Genap",
    academicYear: "TA 2026/2027",
    semester: "Semester I & II",
    pageCountLabel: "1 Halaman",
    previewMode: "placeholder",
    fileUrl: "/documents/kalender-akademik-2026-2027.pdf",
  },
  {
    id: "kalender-kegiatan-sekolah-2026-2027",
    title: "Kalender Kegiatan Rohani, Budaya 5S & Kokurikuler",
    academicYear: "TA 2026/2027",
    semester: "Semester I & II",
    pageCountLabel: "1 Halaman",
    previewMode: "placeholder",
    fileUrl: "/documents/kalender-kegiatan-2026-2027.pdf",
  },
];
