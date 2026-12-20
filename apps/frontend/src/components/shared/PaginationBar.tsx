"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationBarProps {
  currentPage: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  totalItems: number;
  itemLabel: string;
  onPageChange: (page: number) => void;
  ariaLabel?: string;
}

export function PaginationBar({
  currentPage,
  totalPages,
  startIndex,
  endIndex,
  totalItems,
  itemLabel,
  onPageChange,
  ariaLabel = "Navigasi halaman",
}: PaginationBarProps) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label={ariaLabel}
      className="mt-7 flex flex-col items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-white px-4 py-3.5 shadow-2xs sm:flex-row sm:px-5"
    >
      <p className="text-xs font-medium text-zinc-500 tabular-nums">
        Menampilkan{" "}
        <span className="font-bold text-zinc-900">
          {startIndex + 1}-{endIndex}
        </span>{" "}
        dari <span className="font-bold text-zinc-900">{totalItems}</span>{" "}
        {itemLabel}
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50 hover:text-zinc-950 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" strokeWidth={2} />
          <span className="hidden sm:inline">Sebelumnya</span>
        </button>

        {Array.from({ length: totalPages }, (_, index) => index + 1).map(
          (page) => {
            const isActive = page === currentPage;
            return (
              <button
                key={page}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => onPageChange(page)}
                className={
                  isActive
                    ? "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-[#1A235C] text-xs font-bold text-white tabular-nums"
                    : "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-xs font-semibold text-zinc-600 tabular-nums transition hover:bg-zinc-50 hover:text-zinc-950"
                }
              >
                {page}
              </button>
            );
          }
        )}

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50 hover:text-zinc-950 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="hidden sm:inline">Berikutnya</span>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
        </button>
      </div>
    </nav>
  );
}
