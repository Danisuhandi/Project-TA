"use client";

import { Eye, Trash2 } from "lucide-react";
import type { AdminRegistrationListItem } from "@spmb/shared";
import {
  getInitials,
  STATUS_BADGE_STYLE,
  STATUS_DOT_STYLE,
  STATUS_LABEL_SHORT,
} from "./admin-utils";

interface RegistrationMobileListProps {
  items: AdminRegistrationListItem[];
  canDelete: boolean;
  onSelect: (id: string) => void;
  onDelete: (item: AdminRegistrationListItem) => void;
}

export function RegistrationMobileList({
  items,
  canDelete,
  onSelect,
  onDelete,
}: RegistrationMobileListProps) {
  return (
    <div className="divide-y divide-slate-100 md:hidden">
      {items.map((item) => (
        <div key={item.id} className="space-y-3 p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#003696]/10 text-xs font-extrabold text-[#003696]">
                {getInitials(item.namaLengkap)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-900">
                  {item.namaLengkap}
                </p>
                <p className="font-mono text-[11px] font-semibold text-[#003696]">
                  {item.registrationNumber}
                </p>
              </div>
            </div>
            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE_STYLE[item.statusCode]}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT_STYLE[item.statusCode]}`}
              />
              <span>{STATUS_LABEL_SHORT[item.statusCode]}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span>{item.jenisPendaftaran}</span>
            <span>•</span>
            <span>{item.noHpWhatsapp}</span>
            <span>•</span>
            <span className="font-bold text-slate-700">
              Berkas {item.verifiedDocsCount}/{item.uploadedDocsCount}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelect(item.id)}
              className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#003696] text-xs font-bold text-white shadow-2xs"
            >
              <Eye className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Periksa &amp; Verifikasi</span>
            </button>

            {canDelete ? (
              <button
                type="button"
                onClick={() => onDelete(item)}
                aria-label={`Hapus ${item.namaLengkap}`}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-rose-50 text-rose-600"
              >
                <Trash2 className="h-4 w-4" strokeWidth={2} />
              </button>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
