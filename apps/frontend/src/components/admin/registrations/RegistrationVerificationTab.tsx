"use client";

import { useState } from "react";
import { CheckCheck, ExternalLink, Eye } from "lucide-react";
import {
  UPLOAD_FIELD_RULES,
  type AdminRegistrationDetail,
  type DocumentStatusCode,
  type RegistrationStatusCode,
  type UploadFieldKey,
} from "@spmb/shared";
import {
  CustomSelect,
  type CustomSelectOption,
} from "@/components/ui/CustomSelect";
import { DOC_STATUS_OPTIONS } from "../utils/admin-utils";

const REGISTRATION_STATUS_OPTIONS: readonly CustomSelectOption<RegistrationStatusCode>[] =
  [
    { value: "MENUNGGU_VERIFIKASI", label: "Menunggu Verifikasi" },
    { value: "PERLU_REVISI_BERKAS", label: "Perlu Revisi Berkas" },
    { value: "DITERIMA", label: "Diterima" },
  ];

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
  onVerifyAllDocs: () => void;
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
  onVerifyAllDocs,
}: RegistrationVerificationTabProps) {
  const [previewKey, setPreviewKey] = useState<UploadFieldKey | null>(null);
  const hasUploadedDocs = detail.adminDocuments.some(
    (doc) => doc.objectKey !== null
  );

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-7">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Berkas Persyaratan
          </h3>

          {hasUploadedDocs ? (
            <button
              type="button"
              onClick={onVerifyAllDocs}
              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-semibold text-[#003696] transition-colors hover:border-[#003696] hover:bg-[#003696] hover:text-white"
            >
              <CheckCheck className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Validasi Semua</span>
            </button>
          ) : null}
        </div>

        {detail.adminDocuments.map((doc) => {
          const review = docReviews[doc.key];
          const isRequired = doc.required ?? UPLOAD_FIELD_RULES[doc.key].required;
          const isImage = /\.(png|jpe?g|webp)$/i.test(doc.fileName ?? "");
          const showInlinePreview = previewKey === doc.key && doc.signedUrl;

          return (
            <div
              key={doc.key}
              className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-semibold text-slate-900">
                      {doc.label}
                    </p>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-[10px] font-medium ${
                        isRequired
                          ? "bg-white text-slate-600 ring-1 ring-slate-200/80"
                          : "bg-slate-200/70 text-slate-500"
                      }`}
                    >
                      {isRequired ? "Wajib" : "Opsional"}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-500">
                    {doc.fileName ?? "Belum diunggah"}
                  </p>
                </div>

                {doc.signedUrl ? (
                  <div className="flex items-center gap-1.5">
                    {isImage ? (
                      <button
                        type="button"
                        onClick={() =>
                          setPreviewKey((prev) =>
                            prev === doc.key ? null : doc.key
                          )
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:text-[#003696]"
                      >
                        <Eye className="h-3 w-3" />
                        <span>{showInlinePreview ? "Tutup" : "Pratinjau"}</span>
                      </button>
                    ) : null}

                    <a
                      href={doc.signedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#003696] transition-colors hover:border-[#003696] hover:bg-[#003696] hover:text-white"
                    >
                      <span>Buka</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                ) : null}
              </div>

              {showInlinePreview && doc.signedUrl ? (
                <div className="mt-3 overflow-hidden rounded-lg border border-slate-200/80 bg-white p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={doc.signedUrl}
                    alt={doc.label}
                    className="mx-auto max-h-60 rounded-md object-contain"
                  />
                </div>
              ) : null}

              {doc.objectKey ? (
                <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <CustomSelect
                    size="sm"
                    value={review?.status ?? "MENUNGGU_CEK_ADMIN"}
                    options={DOC_STATUS_OPTIONS}
                    onChange={(nextStatus) =>
                      onDocReviewChange(doc.key, {
                        status: nextStatus,
                        note: review?.note ?? "",
                      })
                    }
                    ariaLabel={`Status ${doc.label}`}
                  />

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
                    className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#003696] focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
                  />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="space-y-3.5 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4 lg:col-span-5">
        <h3 className="text-xs font-semibold tracking-wider text-[#003696] uppercase">
          Keputusan Verifikasi
        </h3>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Status Pendaftaran
          </label>
          <CustomSelect
            value={status}
            options={REGISTRATION_STATUS_OPTIONS}
            onChange={onStatusChange}
            ariaLabel="Status pendaftaran"
          />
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
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-[#003696] focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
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
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-900 focus:border-[#003696] focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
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
            className="w-full rounded-lg border border-slate-200 bg-white p-3 text-xs leading-relaxed text-slate-900 focus:border-[#003696] focus:ring-2 focus:ring-[#003696]/20 focus:outline-none"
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
