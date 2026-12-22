"use client";

import { Eye, Trash2 } from "lucide-react";
import type { AdminRegistrationListItem } from "@spmb/shared";
import { STATUS_BADGE_STYLE, STATUS_LABEL_SHORT } from "../utils/admin-utils";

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
        <div key={item.id} className="space-y-2.5 p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-bold text-[#003696]">
                {item.registrationNumber}
              </p>
              <p className="truncate text-sm font-bold text-slate-900">
                {item.namaLengkap}
              </p>
            </div>
            <span
              className={`shrink-0 rounded-lg px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE_STYLE[item.statusCode]}`}
            >
              {STATUS_LABEL_SHORT[item.statusCode]}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span>{item.jenisPendaftaran}</span>
            <span>{item.noHpWhatsapp}</span>
            <span className="font-semibold text-slate-700">
              Berkas {item.verifiedDocsCount}/{item.uploadedDocsCount}
            </span>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onSelect(item.id)}
              className="inline-flex h-9 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#003696] text-xs font-semibold text-white"
            >
              <Eye className="h-3.5 w-3.5" strokeWidth={2} />
              <span>Periksa</span>
            </button>

            {canDelete ? (
              <button
                type="button"
                onClick={() => onDelete(item)}
                aria-label={`Hapus ${item.namaLengkap}`}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-rose-50 text-rose-600"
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
