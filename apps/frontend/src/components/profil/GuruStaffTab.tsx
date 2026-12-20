"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, Users, X } from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { PaginationBar } from "@/components/shared/PaginationBar";
import {
  STAFF_DIRECTORY,
  STAFF_ITEMS_PER_PAGE,
} from "./data/staff-org-data";

export function GuruStaffTab() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredStaff = STAFF_DIRECTORY.filter((item) => {
    if (!normalizedQuery) return true;
    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.role.toLowerCase().includes(normalizedQuery) ||
      item.education.toLowerCase().includes(normalizedQuery) ||
      (item.nuptk?.toLowerCase().includes(normalizedQuery) ?? false)
    );
  });

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStaff.length / STAFF_ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * STAFF_ITEMS_PER_PAGE;
  const endIndex = Math.min(
    startIndex + STAFF_ITEMS_PER_PAGE,
    filteredStaff.length
  );
  const paginatedStaff = filteredStaff.slice(startIndex, endIndex);

  return (
    <div>
      <ScrollReveal variant="fade-up" delay={40} duration={420}>
        <div className="flex flex-col items-stretch gap-3 rounded-2xl border border-slate-200/85 bg-white p-3 shadow-xs sm:p-3.5 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              strokeWidth={1.75}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Cari nama guru, NUPTK, atau jabatan..."
              aria-label="Cari dewan guru"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pr-9 pl-10 text-sm text-slate-800 placeholder:text-slate-400 transition focus:border-[#003696] focus:bg-white focus:ring-2 focus:ring-[#003696]/10 focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                aria-label="Hapus pencarian"
                className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            ) : null}
          </div>

          <span className="shrink-0 rounded-xl bg-[#003696] px-4 py-2 text-center text-xs font-bold text-white tabular-nums sm:text-[13px]">
            Total {filteredStaff.length} Guru
          </span>
        </div>
      </ScrollReveal>

      {paginatedStaff.length > 0 ? (
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {paginatedStaff.map((member, index) => (
            <ScrollReveal
              key={member.id}
              variant="fade-up"
              delay={Math.min(index * 55, 220)}
              duration={450}
              className="h-full"
            >
              <div className="flex h-full items-start gap-4 rounded-2xl border border-slate-200/85 bg-white p-4 shadow-xs transition-all hover:border-blue-200 hover:shadow-sm sm:p-5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-slate-100 sm:h-16 sm:w-16">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm leading-snug font-extrabold text-slate-900 sm:text-[15px]">
                      {member.name}
                    </h3>
                    <span className="shrink-0 rounded-md bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#003696]">
                      {member.category}
                    </span>
                  </div>

                  <p className="mt-0.5 text-xs leading-snug font-semibold text-slate-700">
                    {member.role}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-500">
                    {member.education}
                  </p>
                  {member.nuptk ? (
                    <p className="mt-1.5 truncate font-mono text-[11px] tracking-wide text-slate-400">
                      {member.nuptk}
                    </p>
                  ) : null}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      ) : (
        <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
            <Users className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <p className="mt-3.5 text-sm font-bold text-slate-800">
            Data dewan guru tidak ditemukan
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Coba gunakan kata kunci pencarian yang lain.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setCurrentPage(1);
            }}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#003696] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#13204F]"
          >
            Reset Pencarian
          </button>
        </div>
      )}

      <PaginationBar
        currentPage={safePage}
        totalPages={totalPages}
        startIndex={startIndex}
        endIndex={endIndex}
        totalItems={filteredStaff.length}
        itemLabel="dewan guru"
        onPageChange={setCurrentPage}
        ariaLabel="Navigasi halaman dewan guru"
      />
    </div>
  );
}
