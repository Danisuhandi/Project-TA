"use client";

import Image from "next/image";
import { FileText, Trash2, Upload } from "lucide-react";
import type { UploadFieldKey } from "@spmb/shared";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { formatFileSize, UPLOAD_FIELDS_META } from "./data/daftar-constants";
import { FieldError } from "./DaftarFormField";
import type { UploadsMap } from "./types";

interface Step3DocumentUploadsProps {
  uploads: UploadsMap;
  errors: Record<string, string>;
  dragOverKey: UploadFieldKey | null;
  setDragOverKey: (key: UploadFieldKey | null) => void;
  onFileAssign: (key: UploadFieldKey, file: File | null) => void;
  onFileRemove: (key: UploadFieldKey) => void;
}

export function Step3DocumentUploads({
  uploads,
  errors,
  dragOverKey,
  setDragOverKey,
  onFileAssign,
  onFileRemove,
}: Step3DocumentUploadsProps) {
  return (
    <div>
      <SectionHeading
        icon={Upload}
        title="3. Unggah Berkas Persyaratan"
        subtitle="Unggah foto atau scan dokumen persyaratan dengan jelas (ukuran maksimal 2MB per berkas)."
        bordered
      />

      <div className="mt-6 space-y-4">
        {UPLOAD_FIELDS_META.map((field) => {
          const fileItem = uploads[field.key];
          const isDragging = dragOverKey === field.key;
          const errorMsg = errors[field.key];

          return (
            <div
              key={field.key}
              className={`rounded-2xl border p-4 transition-all ${
                errorMsg
                  ? "border-rose-300 bg-rose-50/20"
                  : isDragging
                    ? "border-[#003696] bg-blue-50/40"
                    : fileItem
                      ? "border-emerald-200 bg-emerald-50/30"
                      : "border-slate-200/90 bg-slate-50/40"
              }`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverKey(field.key);
              }}
              onDragLeave={() => setDragOverKey(null)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverKey(null);
                onFileAssign(field.key, e.dataTransfer.files?.[0] ?? null);
              }}
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 sm:text-sm">
                      {field.label}
                      {field.required ? (
                        <span className="ml-1 text-rose-500">*</span>
                      ) : null}
                    </span>
                    <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                      {field.formatLabel}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {field.subtitle}
                  </p>
                </div>

                {!fileItem ? (
                  <label className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#003696] transition hover:border-blue-200 hover:bg-blue-50">
                    <Upload className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>Pilih File</span>
                    <input
                      type="file"
                      accept={field.accept}
                      onChange={(e) => {
                        onFileAssign(field.key, e.target.files?.[0] ?? null);
                        e.target.value = "";
                      }}
                      className="hidden"
                    />
                  </label>
                ) : null}
              </div>

              {fileItem ? (
                <div className="mt-3.5 flex items-center justify-between gap-3 rounded-xl border border-emerald-200/80 bg-white p-3">
                  <div className="flex min-w-0 items-center gap-3">
                    {fileItem.previewUrl ? (
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                        <Image
                          src={fileItem.previewUrl}
                          alt={fileItem.name}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-[#003696]">
                        <FileText className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900 sm:text-[13px]">
                        {fileItem.name}
                      </p>
                      <p className="mt-0.5 text-[11px] font-medium text-emerald-700 tabular-nums">
                        {formatFileSize(fileItem.size)}, Siap diunggah
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <label className="inline-flex cursor-pointer items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition hover:bg-slate-100">
                      <span>Ganti</span>
                      <input
                        type="file"
                        accept={field.accept}
                        onChange={(e) => {
                          onFileAssign(field.key, e.target.files?.[0] ?? null);
                          e.target.value = "";
                        }}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => onFileRemove(field.key)}
                      aria-label={`Hapus ${field.label}`}
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-rose-200 bg-rose-50 text-rose-600 transition hover:bg-rose-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              ) : (
                <label className="mt-3 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-4 py-5 text-center transition hover:border-[#003696]/50 hover:bg-blue-50/20">
                  <Upload className="h-5 w-5 text-slate-400" strokeWidth={1.75} />
                  <p className="mt-1.5 text-xs font-semibold text-slate-600">
                    Klik untuk memilih berkas atau tarik file ke sini
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {field.formatLabel}
                  </p>
                  <input
                    type="file"
                    accept={field.accept}
                    onChange={(e) => {
                      onFileAssign(field.key, e.target.files?.[0] ?? null);
                      e.target.value = "";
                    }}
                    className="hidden"
                  />
                </label>
              )}

              <FieldError message={errorMsg} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
