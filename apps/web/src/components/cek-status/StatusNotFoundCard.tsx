import Link from "next/link";
import { ArrowRight, Search, SearchX } from "lucide-react";
import type { SpmbTabKey } from "@spmb/shared";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface StatusNotFoundCardProps {
  lastSearchedQuery: string;
  onClearSearch: () => void;
  onSwitchTab?: (tab: SpmbTabKey) => void;
}

export function StatusNotFoundCard({
  lastSearchedQuery,
  onClearSearch,
  onSwitchTab,
}: StatusNotFoundCardProps) {
  return (
    <ScrollReveal variant="fade-up" delay={0} duration={450}>
      <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center sm:p-10">
        <SearchX
          className="mx-auto h-10 w-10 text-slate-400"
          strokeWidth={1.75}
        />
        <h2 className="mt-4 text-base font-extrabold text-slate-900 sm:text-lg">
          Data Pendaftaran Tidak Ditemukan
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm">
          Pencarian untuk{" "}
          <span className="font-semibold text-slate-700">
            &ldquo;{lastSearchedQuery}&rdquo;
          </span>{" "}
          belum ditemukan. Pastikan penulisan nomor registrasi (contoh:{" "}
          <span className="font-mono font-semibold text-slate-700">
            SPMB-2026-00101
          </span>
          ), nama lengkap calon siswa, atau nomor WhatsApp sudah benar.
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onClearSearch}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 transition-colors hover:border-[#1A235C]/40 hover:bg-slate-50 hover:text-[#1A235C] sm:text-sm"
          >
            <Search className="h-4 w-4" strokeWidth={2} />
            <span>Coba Cari Lagi</span>
          </button>

          {onSwitchTab ? (
            <button
              type="button"
              onClick={() => onSwitchTab("daftar")}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1A235C] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#131b49] sm:text-sm"
            >
              <span>Belum Mendaftar? Daftar SPMB</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>
          ) : (
            <Link
              href="/spmb?tab=daftar"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1A235C] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#131b49] sm:text-sm"
            >
              <span>Belum Mendaftar? Daftar SPMB</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          )}
        </div>
      </div>
    </ScrollReveal>
  );
}
