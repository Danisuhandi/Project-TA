"use client";

import { FileText, Loader2, Trash2, Upload } from "lucide-react";

export interface UploadedAcademicFileMeta {
  objectKey: string;
  fileName: string;
  contentType: string;
  fileSize: number;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

interface DocumentFileUploadBoxProps {
  fileMeta: UploadedAcademicFileMeta | null;
  uploading: boolean;
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onRemove: () => void;
}

export function DocumentFileUploadBox({
  fileMeta,
  uploading,
  onFileChange,
  onRemove,
}: DocumentFileUploadBoxProps) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
        File Lampiran (PDF, JPG, PNG, WEBP — maks. 10MB)
      </label>

      {fileMeta ? (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <FileText className="h-4.5 w-4.5 shrink-0 text-[#003696]" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900">
                {fileMeta.fileName}
              </p>
              <p className="text-[11px] text-slate-500">
                {formatBytes(fileMeta.fileSize)}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <label className="inline-flex h-8 cursor-pointer items-center rounded-lg bg-white px-2.5 text-xs font-semibold text-[#003696] ring-1 ring-slate-200 hover:bg-blue-50">
              <span>{uploading ? "Mengunggah..." : "Ganti"}</span>
              <input
                type="file"
                accept=".pdf,image/jpeg,image/png,image/webp"
                onChange={onFileChange}
                disabled={uploading}
                className="hidden"
              />
            </label>
            <button
              type="button"
              onClick={onRemove}
              aria-label="Hapus lampiran"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      ) : (
        <label className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] px-4 py-6 text-center transition-colors hover:border-[#003696] hover:bg-blue-50/30">
          {uploading ? (
            <Loader2 className="h-5 w-5 animate-spin text-[#003696]" />
          ) : (
            <Upload className="h-5 w-5 text-[#003696]" />
          )}
          <span className="text-xs font-semibold text-slate-700">
            {uploading ? "Mengunggah file..." : "Pilih File PDF atau Gambar"}
          </span>
          <span className="text-[11px] text-slate-400">
            Opsional — bisa disimpan dulu dan diunggah nanti
          </span>
          <input
            type="file"
            accept=".pdf,image/jpeg,image/png,image/webp"
            onChange={onFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>
      )}
    </div>
  );
}
