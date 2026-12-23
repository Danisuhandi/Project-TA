"use client";

import type { FormEvent, RefObject } from "react";
import { KeyRound, Search, SearchCheck, X } from "lucide-react";
import type { SerializedRegistration } from "@spmb/shared";

interface StatusSearchCardProps {
  embedded: boolean;
  query: string;
  verifyCode: string;
  isSearching: boolean;
  searchError: string | null;
  latestLocalRecord: SerializedRegistration | null;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onQueryChange: (val: string) => void;
  onVerifyChange: (val: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onQuickPick: (rec: SerializedRegistration) => void;
  onClear: () => void;
}

export function StatusSearchCard({
  query,
  verifyCode,
  isSearching,
  searchError,
  latestLocalRecord,
  searchInputRef,
  onQueryChange,
  onVerifyChange,
  onSubmit,
  onQuickPick,
  onClear,
}: StatusSearchCardProps) {
  return (
    <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5 print:hidden">
      <form
        onSubmit={onSubmit}
        className="grid grid-cols-1 gap-3 md:grid-cols-12"
      >
        <div className="relative md:col-span-6">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            strokeWidth={2}
          />
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="No. Registrasi, Nama Siswa, atau No. WhatsApp..."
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

        <div className="relative md:col-span-4">
          <KeyRound
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            strokeWidth={2}
          />
          <input
            type="text"
            value={verifyCode}
            onChange={(event) => onVerifyChange(event.target.value)}
            placeholder="4 digit akhir WA / YYYY-MM-DD"
            aria-label="Kode verifikasi: 4 digit terakhir nomor WhatsApp atau Tanggal Lahir"
            className="h-11 w-full rounded-xl border border-slate-200 bg-[#F5F7FB] pr-3 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/15 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isSearching}
          className="inline-flex h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#003696] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#002875] disabled:opacity-60 md:col-span-2"
        >
          <SearchCheck className="h-4 w-4" strokeWidth={2} />
          <span>{isSearching ? "Mencari..." : "Cek Status"}</span>
        </button>
      </form>

      {searchError ? (
        <p
          role="alert"
          className="mt-2.5 text-xs font-medium text-rose-600"
        >
          {searchError}
        </p>
      ) : (
        <p className="mt-2.5 text-[11px] text-slate-500">
          Untuk privasi data anak, verifikasi dengan 4 digit terakhir nomor
          WhatsApp terdaftar atau tanggal lahir (contoh: 2020-05-14).
        </p>
      )}

      {latestLocalRecord ? (
        <div className="mt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onQuickPick(latestLocalRecord)}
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
