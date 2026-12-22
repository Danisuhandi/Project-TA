"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2, X } from "lucide-react";
import { ToggleSwitch } from "@/components/ui/ToggleSwitch";
import {
  validateAcademicFile,
  type SerializedAcademicDocument,
} from "@spmb/shared";
import {
  DocumentFileUploadBox,
  type UploadedAcademicFileMeta,
} from "./DocumentFileUploadBox";

interface AdminDocumentFormModalProps {
  initial: SerializedAcademicDocument | null;
  onClose: () => void;
  onSaved: (item: SerializedAcademicDocument, isNew: boolean) => void;
}

const INPUT_CLASS =
  "h-10 w-full rounded-xl bg-[#F5F7FB] px-3.5 text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#003696]/20 focus:outline-none";

export function AdminDocumentFormModal({
  initial,
  onClose,
  onSaved,
}: AdminDocumentFormModalProps) {
  const isEdit = Boolean(initial);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState(
    initial?.category ?? "Kalender Akademik"
  );
  const [academicYear, setAcademicYear] = useState(
    initial?.academicYear ?? "TA 2026/2027"
  );
  const [semester, setSemester] = useState(
    initial?.semester ?? "Semester I & II"
  );
  const [pageCountLabel, setPageCountLabel] = useState(
    initial?.pageCountLabel ?? "1 Halaman"
  );
  const [isPublished, setIsPublished] = useState(initial?.isPublished ?? true);
  const [fileMeta, setFileMeta] = useState<UploadedAcademicFileMeta | null>(
    initial?.objectKey &&
      initial.fileName &&
      initial.contentType &&
      initial.fileSize
      ? {
          objectKey: initial.objectKey,
          fileName: initial.fileName,
          contentType: initial.contentType,
          fileSize: initial.fileSize,
        }
      : null
  );

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [orphanKeys, setOrphanKeys] = useState<string[]>([]);

  const cleanupTempFiles = useCallback(
    async (keys: string[]) => {
      const tempOnly = keys.filter((key) => key !== initial?.objectKey);
      if (tempOnly.length === 0) return;
      await Promise.allSettled(
        tempOnly.map((objectKey) =>
          fetch("/api/admin/academic-documents/upload", {
            method: "DELETE",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ objectKey }),
          })
        )
      );
    },
    [initial]
  );

  const handleRequestClose = useCallback(() => {
    if (saving || uploading) return;
    const toRemove = [...orphanKeys];
    if (fileMeta?.objectKey && fileMeta.objectKey !== initial?.objectKey) {
      toRemove.push(fileMeta.objectKey);
    }
    void cleanupTempFiles(Array.from(new Set(toRemove)));
    onClose();
  }, [
    cleanupTempFiles,
    fileMeta,
    initial,
    onClose,
    orphanKeys,
    saving,
    uploading,
  ]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") handleRequestClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleRequestClose]);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const validationError = validateAcademicFile({
      type: file.type,
      size: file.size,
    });
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setUploading(true);
    setErrorMsg(null);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/academic-documents/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as UploadedAcademicFileMeta & {
        error?: string;
      };
      if (!res.ok || !data.objectKey) {
        setErrorMsg(data.error ?? "Gagal mengunggah file.");
        return;
      }

      if (fileMeta?.objectKey && fileMeta.objectKey !== initial?.objectKey) {
        setOrphanKeys((prev) => [...prev, fileMeta.objectKey]);
      }

      setFileMeta({
        objectKey: data.objectKey,
        fileName: data.fileName,
        contentType: data.contentType,
        fileSize: data.fileSize,
      });
    } catch {
      setErrorMsg("Terjadi gangguan jaringan saat mengunggah file.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setErrorMsg(null);

    try {
      const endpoint = initial
        ? `/api/admin/academic-documents/${initial.id}`
        : "/api/admin/academic-documents";
      const method = initial ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          academicYear,
          semester,
          pageCountLabel,
          isPublished,
          objectKey: fileMeta?.objectKey ?? null,
          fileName: fileMeta?.fileName ?? null,
          contentType: fileMeta?.contentType ?? null,
          fileSize: fileMeta?.fileSize ?? null,
        }),
      });

      const data = (await res.json()) as {
        item?: SerializedAcademicDocument;
        error?: string;
      };
      if (!res.ok || !data.item) {
        setErrorMsg(data.error ?? "Gagal menyimpan dokumen.");
        return;
      }

      if (orphanKeys.length > 0) {
        void cleanupTempFiles(orphanKeys);
      }

      onSaved(data.item, !isEdit);
      onClose();
    } catch {
      setErrorMsg("Gagal terhubung ke server.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      onClick={handleRequestClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[2px]"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between bg-[#003696] px-5 py-4 text-white">
          <h3 className="text-base font-bold">
            {isEdit ? "Edit Dokumen Akademik" : "Tambah Dokumen Akademik"}
          </h3>
          <button
            type="button"
            onClick={handleRequestClose}
            aria-label="Tutup modal"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-blue-100 hover:bg-white/15"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Judul Dokumen / Informasi
            </label>
            <input
              type="text"
              required
              minLength={3}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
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
                onChange={(e) => setCategory(e.target.value)}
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
                onChange={(e) => setAcademicYear(e.target.value)}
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
                onChange={(e) => setSemester(e.target.value)}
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
                onChange={(e) => setPageCountLabel(e.target.value)}
                placeholder="1 Halaman"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <DocumentFileUploadBox
            fileMeta={fileMeta}
            uploading={uploading}
            onFileChange={handleFileChange}
            onRemove={() => {
              if (
                fileMeta?.objectKey &&
                fileMeta.objectKey !== initial?.objectKey
              ) {
                setOrphanKeys((prev) => [...prev, fileMeta.objectKey]);
              }
              setFileMeta(null);
            }}
          />

          <ToggleSwitch
            checked={isPublished}
            onChange={setIsPublished}
            label="Tampilkan di halaman publik Akademik"
          />

          {errorMsg ? (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700">
              {errorMsg}
            </p>
          ) : null}
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-100 px-5 py-3.5">
          <button
            type="button"
            onClick={handleRequestClose}
            className="h-9 cursor-pointer rounded-xl bg-[#F5F7FB] px-4 text-xs font-semibold text-slate-700 hover:bg-slate-200/70"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={saving || uploading}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[#003696] px-5 text-xs font-semibold text-white hover:bg-[#002875] disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
            <span>{isEdit ? "Simpan Perubahan" : "Simpan Dokumen"}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
