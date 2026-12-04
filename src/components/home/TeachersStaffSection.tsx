"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, UserRound, Users } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface TeacherStaffItem {
  id: string;
  name: string;
  role: string;
  shortBadge: string;
  photoUrl?: string;
}

export const TEACHERS_DATA: TeacherStaffItem[] = [
  {
    id: "guru-1",
    name: "Maria Magdalena, S.Pd.",
    role: "Wali Kelas I",
    shortBadge: "Kelas I",
  },
  {
    id: "guru-2",
    name: "Esther Natalia, S.Pd.",
    role: "Wali Kelas II",
    shortBadge: "Kelas II",
  },
  {
    id: "guru-3",
    name: "Daniel Pratama, S.Pd.",
    role: "Wali Kelas III",
    shortBadge: "Kelas III",
  },
  {
    id: "guru-4",
    name: "Grace Yosephine, S.Pd.",
    role: "Wali Kelas IV",
    shortBadge: "Kelas IV",
  },
  {
    id: "guru-5",
    name: "Samuel Wijaya, S.Pd.",
    role: "Wali Kelas V",
    shortBadge: "Kelas V",
  },
  {
    id: "guru-6",
    name: "Ruth Damayanti, S.Pd.",
    role: "Wali Kelas VI",
    shortBadge: "Kelas VI",
  },
  {
    id: "guru-7",
    name: "Pdt. Yohanes Lukas, S.Th.",
    role: "Guru Agama Kristen",
    shortBadge: "Agama Kristen",
  },
  {
    id: "guru-8",
    name: "Clarissa Putri, S.S.",
    role: "Guru Bahasa Inggris",
    shortBadge: "B. Inggris",
  },
  {
    id: "guru-9",
    name: "Andreas Kurniawan, S.Or.",
    role: "Guru PJOK",
    shortBadge: "PJOK",
  },
  {
    id: "staf-1",
    name: "Veronika Santi, A.Md.",
    role: "Tata Usaha & Admin SPMB",
    shortBadge: "Tata Usaha",
  },
];

function TeacherCard({
  item,
  fullWidth = false,
}: {
  item: TeacherStaffItem;
  fullWidth?: boolean;
}) {
  return (
    <div
      className={`${
        fullWidth ? "w-full" : "w-[155px] shrink-0 sm:w-[168px]"
      } flex flex-col rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-2xs transition-all hover:border-blue-200 hover:shadow-md`}
    >
      <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-b from-[#1B3180] to-[#2544B0]">
        {item.photoUrl ? (
          <Image
            src={item.photoUrl}
            alt={item.name}
            fill
            unoptimized
            className="object-cover"
          />
        ) : (
          <>
            <UserRound
              className="h-14 w-14 text-white/80"
              strokeWidth={1.75}
            />
            <div className="absolute right-2 bottom-2 left-2 flex justify-center">
              <span className="truncate rounded-md border border-white/20 bg-white/15 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-xs">
                {item.shortBadge}
              </span>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-center px-1 pt-2.5 pb-1 text-center">
        <p className="line-clamp-2 text-xs font-bold leading-snug text-slate-900">
          {item.name}
        </p>
        <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-500">
          {item.role}
        </p>
      </div>
    </div>
  );
}

export function TeachersStaffSection() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [directoryOpen, setDirectoryOpen] = useState(false);

  const handleScroll = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;
    container.scrollBy({
      left: direction === "left" ? -360 : 360,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="guru-staf"
      className="w-full scroll-mt-24 bg-[#F4F6F9] pb-12 sm:pb-16"
    >
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        {/* Header Section */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Dewan Guru &amp; Staf Sekolah
          </h2>

          <button
            type="button"
            onClick={() => setDirectoryOpen(true)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 transition-colors hover:text-[#1B3180] sm:text-sm"
          >
            <span>Lihat Direktori Guru &amp; Staf</span>
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Deretan Kartu Horizontal + Panah Navigasi */}
        <div className="group relative">
          <button
            type="button"
            onClick={() => handleScroll("left")}
            aria-label="Geser daftar guru ke kiri"
            className="absolute top-1/2 -left-4 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-md transition-colors hover:text-[#1B3180] md:flex"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
          </button>

          <div
            ref={scrollContainerRef}
            className="flex items-stretch gap-4 overflow-x-auto pb-3 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {TEACHERS_DATA.map((item) => (
              <TeacherCard key={item.id} item={item} />
            ))}
          </div>

          <button
            type="button"
            onClick={() => handleScroll("right")}
            aria-label="Geser daftar guru ke kanan"
            className="absolute top-1/2 -right-4 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-md transition-colors hover:text-[#1B3180] md:flex"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Modal Direktori Lengkap Guru & Staf */}
      <Dialog open={directoryOpen} onOpenChange={setDirectoryOpen}>
        <DialogContent className="max-h-[86vh] max-w-4xl overflow-y-auto border border-slate-200 bg-white p-0 sm:max-w-4xl">
          <DialogHeader className="border-b border-slate-200 px-6 py-4 pr-12">
            <DialogTitle className="flex items-center gap-2 text-lg font-bold text-[#16286B]">
              <Users className="h-5 w-5 text-blue-700" strokeWidth={1.75} />
              <span>Direktori Dewan Guru &amp; Staf Sekolah</span>
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Tenaga pendidik dan staf administrasi SD My Dolphin Christian
              School Bandar Lampung.
            </DialogDescription>
          </DialogHeader>

          <div className="bg-[#F4F6F9] p-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {TEACHERS_DATA.map((item) => (
                <TeacherCard key={item.id} item={item} fullWidth />
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
