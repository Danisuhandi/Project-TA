"use client";

const INPUT_CLASS =
  "h-10 w-full rounded-xl bg-[#F5F7FB] px-3.5 text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none";

interface DocumentMetadataFieldsProps {
  title: string;
  category: string;
  academicYear: string;
  semester: string;
  pageCountLabel: string;
  onTitleChange: (val: string) => void;
  onCategoryChange: (val: string) => void;
  onAcademicYearChange: (val: string) => void;
  onSemesterChange: (val: string) => void;
  onPageCountLabelChange: (val: string) => void;
}

export function DocumentMetadataFields({
  title,
  category,
  academicYear,
  semester,
  pageCountLabel,
  onTitleChange,
  onCategoryChange,
  onAcademicYearChange,
  onSemesterChange,
  onPageCountLabelChange,
}: DocumentMetadataFieldsProps) {
  return (
    <>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-700">
          Judul Dokumen / Informasi
        </label>
        <input
          type="text"
          required
          minLength={3}
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Mis. Kalender Akademik Semester Ganjil & Genap"
          className={INPUT_CLASS}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Kategori
          </label>
          <input
            type="text"
            required
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
            placeholder="Kalender Akademik"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Tahun Ajaran
          </label>
          <input
            type="text"
            required
            value={academicYear}
            onChange={(e) => onAcademicYearChange(e.target.value)}
            placeholder="TA 2026/2027"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Semester / Periode
          </label>
          <input
            type="text"
            required
            value={semester}
            onChange={(e) => onSemesterChange(e.target.value)}
            placeholder="Semester I & II"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Keterangan Halaman
          </label>
          <input
            type="text"
            required
            value={pageCountLabel}
            onChange={(e) => onPageCountLabelChange(e.target.value)}
            placeholder="1 Halaman"
            className={INPUT_CLASS}
          />
        </div>
      </div>
    </>
  );
}
