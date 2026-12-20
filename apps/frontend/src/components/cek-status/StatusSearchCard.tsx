"use client";

import type { FormEvent, RefObject } from "react";
import { Search, SearchCheck, X } from "lucide-react";
import type { SerializedRegistration } from "@spmb/shared";

interface StatusSearchCardProps {
  embedded: boolean;
  query: string;
  isSearching: boolean;
  hasSearched: boolean;
  activeRegNo?: string;
  latestLocalRecord: SerializedRegistration | null;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onQueryChange: (val: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onQuickPick: (regNo: string) => void;
  onClear: () => void;
}

export function StatusSearchCard({
  embedded,
  query,
  isSearching,
  latestLocalRecord,
  searchInputRef,
  onQueryChange,
  onSubmit,
  onQuickPick,
  onClear,
}: StatusSearchCardProps) {
  return (
    <div
      className={`${
        embedded ? "mt-5" : "mt-5"
      } rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5 print:hidden`}
    >
      <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            strokeWidth={2}
          />
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Masukkan No. Registrasi, Nama Siswa, atau No. WhatsApp..."
            aria-label="Cari Nomor Registrasi SPMB, Nama Calon Siswa, atau Nomor WhatsApp"
            className="h-11 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/15 focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={onClear}
              aria-label="Bersihkan pencarian"
              className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSearching}
          className="inline-flex h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#003696] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#002875] disabled:opacity-60 sm:w-auto"
        >
          <SearchCheck className="h-4 w-4" strokeWidth={2} />
          <span>{isSearching ? "Mencari..." : "Cek Status"}</span>
        </button>
      </form>

      {latestLocalRecord ? (
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onQuickPick(latestLocalRecord.registrationNumber)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#EEF4FF] px-3 py-1.5 text-xs font-semibold text-[#003696] transition-colors hover:bg-[#E1ECFF]"
          >
            <span>
              Pendaftaran terakhir Anda ({latestLocalRecord.registrationNumber})
            </span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
