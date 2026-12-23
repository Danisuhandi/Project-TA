"use client";

import { MessageCircle, Printer, X } from "lucide-react";
import type { AdminRegistrationDetail } from "@spmb/shared";
import {
  buildWhatsAppDraftMessage,
  formatWhatsAppLink,
} from "../utils/admin-utils";
import { printRegistrationSheet } from "./print-registration";

interface RegistrationDetailHeaderProps {
  detail: AdminRegistrationDetail | null;
  academicYear?: string;
  onClose: () => void;
}

export function RegistrationDetailHeader({
  detail,
  academicYear,
  onClose,
}: RegistrationDetailHeaderProps) {
  const pasFotoUrl = detail?.adminDocuments.find(
    (doc) => doc.key === "pasFoto" && doc.signedUrl
  )?.signedUrl;

  return (
    <div className="flex items-center justify-between gap-3 bg-[#003696] px-5 py-4 text-white">
      <div className="flex min-w-0 items-center gap-3">
        {pasFotoUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={pasFotoUrl}
            alt={detail?.namaLengkap ?? "Pas Foto"}
            className="h-10 w-10 shrink-0 rounded-xl bg-white object-cover"
          />
        ) : null}
        <div className="min-w-0">
          <p className="font-mono text-xs text-blue-200">
            {detail?.registrationNumber ?? "Memuat..."}
          </p>
          <h2 className="truncate text-base font-bold sm:text-lg">
            {detail?.namaLengkap ?? "Detail Pendaftar"}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {detail ? (
          <>
            <button
              type="button"
              onClick={() => printRegistrationSheet(detail, academicYear)}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-xl bg-white/15 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/25"
            >
              <Printer className="h-3.5 w-3.5" strokeWidth={2} />
              <span className="hidden sm:inline">Cetak</span>
            </button>

            <a
              href={formatWhatsAppLink(
                detail.noHpWhatsapp ?? detail.whatsapp,
                buildWhatsAppDraftMessage(detail)
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </>
        ) : null}

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-blue-100 hover:bg-white/15"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
