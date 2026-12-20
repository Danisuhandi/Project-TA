"use client";

import { useState } from "react";
import { Loader2, MessageCircle, Save, X } from "lucide-react";
import type {
  AdminRegistrationDetail,
  RegistrationStatusCode,
} from "@spmb/shared";
import {
  formatWhatsAppLink,
  getInitials,
  STATUS_BADGE_STYLE,
  STATUS_DOT_STYLE,
} from "./admin-utils";
import {
  RegistrationParentTab,
  RegistrationStudentTab,
} from "./RegistrationProfileTabs";
import {
  type DocReviewMap,
  RegistrationVerificationTab,
} from "./RegistrationVerificationTab";

interface RegistrationDetailModalProps {
  detail: AdminRegistrationDetail | null;
  loading: boolean;
  onClose: () => void;
  onSaved: (updated: AdminRegistrationDetail) => void;
}

type DetailTabKey = "verifikasi" | "siswa" | "ortu";

function buildInitialDocReviews(detail: AdminRegistrationDetail): DocReviewMap {
  const initial = {} as DocReviewMap;
  detail.adminDocuments.forEach((doc) => {
    initial[doc.key] = {
      status: doc.statusCode ?? "MENUNGGU_CEK_ADMIN",
      note: doc.note ?? "",
    };
  });
  return initial;
}

function RegistrationDetailContent({
  detail,
  activeTab,
  onClose,
  onSaved,
}: {
  detail: AdminRegistrationDetail;
  activeTab: DetailTabKey;
  onClose: () => void;
  onSaved: (updated: AdminRegistrationDetail) => void;
}) {
  const [status, setStatus] = useState<RegistrationStatusCode>(
    detail.statusCode
  );
  const [nis, setNis] = useState(detail.rawNis ?? "");
  const [entryDate, setEntryDate] = useState(detail.rawEntryDate ?? "");
  const [committeeNote, setCommitteeNote] = useState(detail.committeeNote ?? "");
  const [docReviews, setDocReviews] = useState<DocReviewMap>(() =>
    buildInitialDocReviews(detail)
  );
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSave = async () => {
    setSaving(true);
    setErrorMsg(null);

    try {
      const documentsPayload = detail.adminDocuments
        .filter((doc) => doc.objectKey !== null)
        .map((doc) => ({
          key: doc.key,
          status: docReviews[doc.key]?.status ?? "MENUNGGU_CEK_ADMIN",
          note: docReviews[doc.key]?.note ?? "",
        }));

      const res = await fetch(`/api/admin/registrations/${detail.id}`, {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          status,
          nis,
          entryDate,
          committeeNote,
          documents: documentsPayload,
        }),
      });

      const data = (await res.json()) as {
        registration?: AdminRegistrationDetail;
        error?: string;
      };

      if (!res.ok || !data.registration) {
        setErrorMsg(data.error ?? "Gagal menyimpan verifikasi.");
        return;
      }

      onSaved(data.registration);
    } catch {
      setErrorMsg("Terjadi kesalahan jaringan saat menyimpan.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="flex-1 overflow-y-auto p-5">
        {activeTab === "verifikasi" ? (
          <RegistrationVerificationTab
            detail={detail}
            status={status}
            nis={nis}
            entryDate={entryDate}
            committeeNote={committeeNote}
            docReviews={docReviews}
            errorMsg={errorMsg}
            onStatusChange={setStatus}
            onNisChange={setNis}
            onEntryDateChange={setEntryDate}
            onCommitteeNoteChange={setCommitteeNote}
            onDocReviewChange={(key, next) =>
              setDocReviews((prev) => ({ ...prev, [key]: next }))
            }
          />
        ) : activeTab === "siswa" ? (
          <RegistrationStudentTab detail={detail} />
        ) : (
          <RegistrationParentTab detail={detail} />
        )}
      </div>

      {activeTab === "verifikasi" ? (
        <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 bg-[#F8FAFE] px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="h-9 cursor-pointer rounded-xl bg-white px-4 text-xs font-bold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
          >
            Tutup
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#003696] to-[#0B4EC2] px-5 text-xs font-bold text-white shadow-sm transition hover:brightness-110 disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            <span>{saving ? "Menyimpan..." : "Simpan Verifikasi"}</span>
          </button>
        </div>
      ) : null}
    </>
  );
}

export function RegistrationDetailModal({
  detail,
  loading,
  onClose,
  onSaved,
}: RegistrationDetailModalProps) {
  const [activeTab, setActiveTab] = useState<DetailTabKey>("verifikasi");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-xs sm:p-5">
      <div className="flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200/60">
        {/* Header Modal */}
        <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#003696] via-[#0645B4] to-[#00276E] px-5 py-4 text-white">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-xs font-extrabold text-white ring-1 ring-white/20">
              {detail ? getInitials(detail.namaLengkap) : "..."}
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[11px] text-sky-200">
                {detail?.registrationNumber ?? "Memuat..."}
              </p>
              <h2 className="truncate text-base font-extrabold sm:text-lg">
                {detail?.namaLengkap ?? "Detail Pendaftar"}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {detail ? (
              <a
                href={formatWhatsAppLink(detail.noHpWhatsapp ?? detail.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-xl bg-emerald-500 px-3 text-xs font-bold text-white shadow-xs transition hover:bg-emerald-600"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
            ) : null}

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup detail"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl text-sky-100 hover:bg-white/15"
            >
              <X className="h-4.5 w-4.5" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-[#F8FAFE] px-5 py-2.5">
          <div className="flex items-center gap-1 rounded-xl bg-slate-200/60 p-1">
            {(
              [
                ["verifikasi", "Berkas & Verifikasi"],
                ["siswa", "Biodata Siswa"],
                ["ortu", "Orang Tua / Wali"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`h-7.5 cursor-pointer rounded-lg px-3 text-xs font-bold transition ${
                  activeTab === key
                    ? "bg-white text-[#003696] shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {detail ? (
            <span
              className={`hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold sm:inline-flex ${STATUS_BADGE_STYLE[detail.statusCode]}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT_STYLE[detail.statusCode]}`}
              />
              <span>{detail.status}</span>
            </span>
          ) : null}
        </div>

        {/* Body & Footer */}
        {loading || !detail ? (
          <div className="flex flex-1 items-center justify-center py-16 text-sm text-slate-400">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Memuat detail pendaftar...
          </div>
        ) : (
          <RegistrationDetailContent
            key={detail.id}
            detail={detail}
            activeTab={activeTab}
            onClose={onClose}
            onSaved={onSaved}
          />
        )}
      </div>
    </div>
  );
}
