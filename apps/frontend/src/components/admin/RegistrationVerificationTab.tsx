"use client";

import { CheckCircle2, ExternalLink } from "lucide-react";
import type {
  AdminRegistrationDetail,
  DocumentStatusCode,
  RegistrationStatusCode,
  UploadFieldKey,
} from "@spmb/shared";
import { DOC_STATUS_OPTIONS } from "./admin-utils";

export type DocReviewMap = Record<
  UploadFieldKey,
  { status: DocumentStatusCode; note: string }
>;

interface RegistrationVerificationTabProps {
  detail: AdminRegistrationDetail;
  status: RegistrationStatusCode;
  nis: string;
  entryDate: string;
  committeeNote: string;
  docReviews: DocReviewMap;
  errorMsg: string | null;
  onStatusChange: (value: RegistrationStatusCode) => void;
  onNisChange: (value: string) => void;
  onEntryDateChange: (value: string) => void;
  onCommitteeNoteChange: (value: string) => void;
  onDocReviewChange: (
    key: UploadFieldKey,
    next: { status: DocumentStatusCode; note: string }
  ) => void;
}

export function RegistrationVerificationTab({
  detail,
  status,
  nis,
  entryDate,
  committeeNote,
  docReviews,
  errorMsg,
  onStatusChange,
  onNisChange,
  onEntryDateChange,
  onCommitteeNoteChange,
  onDocReviewChange,
}: RegistrationVerificationTabProps) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* Daftar Berkas dari Neon Object Storage */}
      <div className="space-y-3 lg:col-span-7">
        <h3 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
          Berkas Persyaratan
        </h3>

        {detail.adminDocuments.map((doc) => {
          const review = docReviews[doc.key];
          return (
            <div
              key={doc.key}
              className="rounded-xl border border-slate-200/80 bg-[#F8FAFD] p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900">{doc.label}</p>
                  <p className="truncate text-[11px] text-slate-500">
                    {doc.fileName ?? "Belum diunggah"}
                  </p>
                </div>

                {doc.signedUrl ? (
                  <a
                    href={doc.signedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#003696] shadow-xs ring-1 ring-slate-200 hover:bg-blue-50"
                  >
                    <span>Lihat</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ) : null}
              </div>

              {doc.objectKey ? (
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <select
                    value={review?.status ?? "MENUNGGU_CEK_ADMIN"}
                    onChange={(e) =>
                      onDocReviewChange(doc.key, {
                        status: e.target.value as DocumentStatusCode,
                        note: review?.note ?? "",
                      })
                    }
                    className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-800 focus:border-[#003696] focus:outline-none"
                  >
                    {DOC_STATUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <input
                    type="text"
                    value={review?.note ?? ""}
                    onChange={(e) =>
                      onDocReviewChange(doc.key, {
                        status: review?.status ?? "MENUNGGU_CEK_ADMIN",
                        note: e.target.value,
                      })
                    }
                    placeholder="Catatan berkas (opsional)"
                    className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#003696] focus:outline-none"
                  />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Keputusan Verifikasi Panitia */}
      <div className="space-y-3.5 rounded-xl bg-[#F5F8FF] p-4 lg:col-span-5">
        <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#003696] uppercase">
          <CheckCircle2 className="h-4 w-4" />
          <span>Keputusan Verifikasi</span>
        </h3>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Status Pendaftaran
          </label>
          <select
            value={status}
            onChange={(e) =>
              onStatusChange(e.target.value as RegistrationStatusCode)
            }
            className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-900 focus:border-[#003696] focus:outline-none"
          >
            <option value="MENUNGGU_VERIFIKASI">Menunggu Verifikasi</option>
            <option value="PERLU_REVISI_BERKAS">Perlu Revisi Berkas</option>
            <option value="DITERIMA">Diterima</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              NIS (Opsional)
            </label>
            <input
              type="text"
              value={nis}
              onChange={(e) => onNisChange(e.target.value)}
              placeholder="Mis. 2027001"
              className="h-9 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-[#003696] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Tanggal Masuk
            </label>
            <input
              type="text"
              value={entryDate}
              onChange={(e) => onEntryDateChange(e.target.value)}
              placeholder="13 Juli 2027"
              className="h-9 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-[#003696] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Catatan Panitia (tampil di Cek Status)
          </label>
          <textarea
            rows={4}
            value={committeeNote}
            onChange={(e) => onCommitteeNoteChange(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-900 focus:border-[#003696] focus:outline-none"
          />
        </div>

        {errorMsg ? (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-700">
            {errorMsg}
          </p>
        ) : null}
      </div>
    </div>
  );
}
