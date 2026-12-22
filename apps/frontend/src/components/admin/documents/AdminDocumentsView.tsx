"use client";

import { useState } from "react";
import { ExternalLink, FileText, Pencil, Plus, Trash2 } from "lucide-react";
import type { SerializedAcademicDocument } from "@spmb/shared";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { AdminDocumentFormModal } from "./AdminDocumentFormModal";
import { AdminPageBanner } from "../layout/AdminPageBanner";

interface AdminDocumentsViewProps {
  documents: SerializedAcademicDocument[];
  loading: boolean;
  onSaved: (item: SerializedAcademicDocument, isNew: boolean) => void;
  onDeleted: (id: string) => void;
}

export function AdminDocumentsView({
  documents,
  loading,
  onSaved,
  onDeleted,
}: AdminDocumentsViewProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<SerializedAcademicDocument | null>(
    null
  );
  const [deleteTarget, setDeleteTarget] =
    useState<SerializedAcademicDocument | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const openCreate = () => {
    setActionError(null);
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (doc: SerializedAcademicDocument) => {
    setActionError(null);
    setEditing(doc);
    setModalOpen(true);
  };

  const handleTogglePublish = async (doc: SerializedAcademicDocument) => {
    setActionError(null);
    setBusyId(doc.id);
    try {
      const res = await fetch(`/api/admin/academic-documents/${doc.id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ isPublished: !doc.isPublished }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        item?: SerializedAcademicDocument;
        error?: string;
      };
      if (res.ok && data.item) {
        onSaved(data.item, false);
      } else {
        setActionError(data.error ?? "Gagal mengubah status publikasi dokumen.");
      }
    } catch {
      setActionError("Gagal terhubung ke server.");
    } finally {
      setBusyId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setActionError(null);
    const target = deleteTarget;
    setBusyId(target.id);
    try {
      const res = await fetch(`/api/admin/academic-documents/${target.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        onDeleted(target.id);
        setDeleteTarget(null);
      } else {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setActionError(data.error ?? "Gagal menghapus dokumen akademik.");
        setDeleteTarget(null);
      }
    } catch {
      setActionError("Gagal terhubung ke server saat menghapus dokumen.");
      setDeleteTarget(null);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <AdminPageBanner
        title="Dokumen Akademik"
        subtitle="Tambah, unggah, dan kelola file kalender akademik serta informasi untuk halaman publik."
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-white px-3.5 text-xs font-semibold text-[#003696] transition-colors hover:bg-blue-50"
          >
            <Plus className="h-4 w-4" strokeWidth={2.2} />
            <span>Tambah Dokumen</span>
          </button>
        }
      />

      {actionError ? (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
        >
          {actionError}
        </div>
      ) : null}

      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs">
        {loading ? (
          <div className="py-16 text-center text-sm text-slate-400">
            Memuat daftar dokumen...
          </div>
        ) : documents.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <FileText className="h-9 w-9 text-slate-300" strokeWidth={1.75} />
            <p className="mt-2.5 text-sm font-medium text-slate-600">
              Belum ada dokumen akademik
            </p>
            <button
              type="button"
              onClick={openCreate}
              className="mt-4 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#003696] px-4 text-xs font-semibold text-white hover:bg-[#002875]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Tambah Dokumen Pertama</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200/80 bg-[#F8FAFC] text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  <th className="px-5 py-3.5">Dokumen</th>
                  <th className="px-4 py-3.5">Periode</th>
                  <th className="px-4 py-3.5">File Lampiran</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {documents.map((doc) => (
                  <tr
                    key={doc.id}
                    className="transition-colors hover:bg-slate-50"
                  >
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-900">
                        {doc.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {doc.category} • {doc.pageCountLabel}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-xs font-semibold text-slate-800">
                        {doc.academicYear}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {doc.semester}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      {doc.fileUrl && doc.fileName ? (
                        <a
                          href={doc.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex max-w-[200px] items-center gap-1.5 text-xs font-semibold text-[#003696] hover:underline"
                        >
                          <span className="truncate">{doc.fileName}</span>
                          <ExternalLink className="h-3 w-3 shrink-0" />
                        </a>
                      ) : (
                        <span className="text-xs text-amber-700">
                          Belum diunggah
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        disabled={busyId === doc.id}
                        onClick={() => void handleTogglePublish(doc)}
                        className={`cursor-pointer rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors disabled:opacity-50 ${
                          doc.isPublished
                            ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {doc.isPublished ? "Tayang" : "Draft"}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(doc)}
                          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#003696] hover:bg-[#003696] hover:text-white"
                        >
                          <Pencil className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>Edit</span>
                        </button>

                        <button
                          type="button"
                          disabled={busyId === doc.id}
                          onClick={() => setDeleteTarget(doc)}
                          aria-label={`Hapus ${doc.title}`}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-rose-50 text-rose-600 transition-colors hover:bg-rose-600 hover:text-white disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {modalOpen ? (
        <AdminDocumentFormModal
          key={editing?.id ?? "new"}
          initial={editing}
          onClose={() => setModalOpen(false)}
          onSaved={onSaved}
        />
      ) : null}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Dokumen Akademik?"
        description={
          deleteTarget
            ? `Dokumen "${deleteTarget.title}" beserta file lampirannya akan dihapus permanen dan tidak lagi tampil di halaman publik.`
            : ""
        }
        confirmLabel="Hapus Permanen"
        loading={Boolean(deleteTarget && busyId === deleteTarget.id)}
        onConfirm={() => void confirmDelete()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
