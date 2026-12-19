"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Calendar, ChevronRight, Newspaper, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export interface AnnouncementItem {
  id: string;
  title: string;
  category: string;
  date: string;
  isNew?: boolean;
  posterUrl?: string;
  summary: string;
  content: string;
}

export const SCHOOL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: "warta-1",
    category: "Info SPMB",
    date: "4 Desember 2026",
    isNew: true,
    title:
      "Pembukaan Pendaftaran Murid Baru (SPMB) SD My Dolphin Tahun Ajaran 2027/2028",
    summary:
      "Pendaftaran peserta didik baru SD My Dolphin Christian School telah dibuka secara daring melalui portal resmi SPMB.",
    content:
      "Orang tua/wali murid dapat mengisi formulir pendaftaran dan mengunggah berkas persyaratan (Akta Kelahiran, Kartu Keluarga, KTP Orang Tua, dan Pas Foto) langsung dari rumah. Status verifikasi berkas dapat dipantau secara mandiri menggunakan Nomor Registrasi.",
  },
  {
    id: "warta-2",
    category: "Pengumuman",
    date: "1 Desember 2026",
    title:
      "Jadwal Observasi Kesiapan Belajar & Kunjungan Sekolah Calon Siswa Baru",
    summary:
      "Informasi jadwal pengenalan lingkungan sekolah dan observasi kesiapan belajar bagi calon siswa kelas 1.",
    content:
      "SD My Dolphin Christian School mengundang calon peserta didik beserta orang tua untuk mengikuti sesi pengenalan lingkungan kelas dan konsultasi langsung bersama panitia SPMB di sekolah pada hari kerja pukul 08.00 sampai 14.00 WIB.",
  },
  {
    id: "warta-3",
    category: "Akademik",
    date: "28 November 2026",
    title:
      "Program Penguatan Karakter Kristiani, Literasi & Ekstrakurikuler Siswa",
    summary:
      "Pembelajaran holistik yang memadukan Kurikulum Merdeka, pembinaan karakter Kristiani, dan pengembangan bakat.",
    content:
      "Setiap peserta didik dibimbing untuk bertumbuh dalam karakter Kristiani, penguasaan literasi dan numerasi dasar, bahasa Inggris, serta kegiatan ekstrakurikuler seni, olahraga, dan sains.",
  },
];

export function NewsAnnouncementsSection() {
  const [selectedItem, setSelectedItem] = useState<AnnouncementItem | null>(
    null
  );
  const [showAllModal, setShowAllModal] = useState(false);

  return (
    <section
      id="warta-pengumuman"
      className="w-full scroll-mt-24 bg-[#FAFAFB] pb-14 sm:pb-16"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <ScrollReveal variant="fade-up" delay={0}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-extrabold tracking-tight text-zinc-950 sm:text-2xl">
              Warta &amp; Pengumuman Sekolah
            </h2>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowAllModal(true)}
            >
              <span>Lihat Semua Informasi</span>
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </Button>
          </div>
        </ScrollReveal>

        {/* Grid Kartu Pengumuman 3 Kolom */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SCHOOL_ANNOUNCEMENTS.map((item, index) => (
            <ScrollReveal
              key={item.id}
              variant="fade-up"
              delay={index * 100}
              className="h-full"
            >
              <Card
                variant="interactive"
                role="button"
                tabIndex={0}
                onClick={() => setSelectedItem(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedItem(item);
                  }
                }}
                className="group flex h-full cursor-pointer flex-col overflow-hidden focus-visible:ring-2 focus-visible:ring-zinc-900/20 focus-visible:outline-none"
              >
                {/* Area Preview Poster / Pamflet Atas */}
                <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-zinc-100/90 p-3.5">
                  {/* Badge Kiri Atas */}
                  <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
                    <Badge variant="default" className="text-[11px]">
                      {item.category}
                    </Badge>
                    {item.isNew ? (
                      <Badge variant="success" className="text-[10px] uppercase">
                        Terbaru
                      </Badge>
                    ) : null}
                  </div>

                  {/* Tampilan Pamflet / Poster di Tengah */}
                  {item.posterUrl ? (
                    <>
                      <Image
                        src={item.posterUrl}
                        alt=""
                        fill
                        unoptimized
                        className="scale-110 object-cover opacity-20 blur-md"
                      />
                      <div className="relative z-10 aspect-[3/4] h-full overflow-hidden rounded-lg border border-white/80 bg-white shadow-md">
                        <Image
                          src={item.posterUrl}
                          alt={item.title}
                          fill
                          unoptimized
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </>
                  ) : (
                    <div className="relative z-10 flex aspect-[3/4] h-full flex-col justify-between overflow-hidden rounded-lg border border-zinc-200/90 bg-white p-2.5 shadow-sm transition-transform duration-500 group-hover:scale-105">
                      <div className="flex items-center gap-1.5 border-b border-zinc-100 pb-1.5">
                        <Image
                          src="/images/P1RB.png"
                          alt="Logo SD My Dolphin"
                          width={16}
                          height={16}
                          unoptimized
                          className="h-4 w-4 shrink-0 object-contain"
                        />
                        <span className="truncate text-[8px] font-bold tracking-wide text-zinc-900 uppercase">
                          SD My Dolphin
                        </span>
                      </div>

                      <div className="my-auto px-0.5 py-1.5 text-center">
                        <p className="text-[8px] font-semibold tracking-wider text-zinc-500 uppercase">
                          {item.category}
                        </p>
                        <p className="mt-1 line-clamp-3 text-[9px] leading-snug font-bold text-zinc-900">
                          {item.title}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <div className="h-1 w-full rounded-full bg-gradient-to-r from-[#132559] to-[#234396]" />
                        <p className="text-center text-[7px] font-medium text-zinc-400 tabular-nums">
                          {item.date}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Area Isi & Tanggal Bawah */}
                <div className="flex flex-1 flex-col justify-between bg-white p-5">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500 tabular-nums">
                      <Calendar
                        className="h-3.5 w-3.5 text-zinc-400"
                        strokeWidth={1.75}
                      />
                      <span>{item.date}</span>
                    </div>

                    <h3 className="mt-2.5 line-clamp-2 text-sm leading-snug font-bold text-zinc-950 transition-colors group-hover:text-[#162B66] sm:text-[15px]">
                      {item.title}
                    </h3>
                  </div>

                  <div className="mt-5 pt-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 transition-colors group-hover:text-[#162B66]">
                      <span>Baca Selengkapnya</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        strokeWidth={1.75}
                      />
                    </span>
                  </div>
                </div>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Modal Daftar Lengkap Warta & Pengumuman (Shadcn Dialog) */}
      <Dialog open={showAllModal} onOpenChange={setShowAllModal}>
        <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto border border-zinc-200 bg-white p-6 sm:max-w-2xl sm:p-7">
          <DialogHeader className="border-b border-zinc-200 pb-4 pr-8">
            <DialogTitle className="flex items-center gap-2.5 text-lg font-bold text-zinc-950">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700">
                <Newspaper className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span>Semua Warta &amp; Pengumuman Sekolah</span>
            </DialogTitle>
            <DialogDescription className="text-xs text-zinc-500">
              Informasi terbaru SD My Dolphin Christian School
            </DialogDescription>
          </DialogHeader>

          <div className="mt-2 space-y-3">
            {SCHOOL_ANNOUNCEMENTS.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Badge variant="default" className="text-[11px]">
                      {item.category}
                    </Badge>
                    {item.isNew ? (
                      <Badge variant="success" className="text-[10px] uppercase">
                        Terbaru
                      </Badge>
                    ) : null}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-500 tabular-nums">
                    <Calendar
                      className="h-3.5 w-3.5 text-zinc-400"
                      strokeWidth={1.75}
                    />
                    {item.date}
                  </span>
                </div>

                <h4 className="mt-2.5 text-sm font-bold text-zinc-950">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  {item.summary}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setShowAllModal(false);
                    setSelectedItem(item);
                  }}
                  className="mt-3 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-zinc-900 hover:underline"
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-end">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowAllModal(false)}
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Tutup</span>
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Modal Detail Pengumuman (Shadcn Dialog) */}
      <Dialog
        open={selectedItem !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedItem(null);
        }}
      >
        <DialogContent className="max-w-lg border border-zinc-200 bg-white p-6 sm:max-w-lg sm:p-7">
          {selectedItem ? (
            <>
              <DialogHeader className="pr-8">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="default" className="text-[11px]">
                    {selectedItem.category}
                  </Badge>
                  {selectedItem.isNew ? (
                    <Badge variant="success" className="text-[10px] uppercase">
                      Terbaru
                    </Badge>
                  ) : null}
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-500 tabular-nums">
                    <Calendar
                      className="h-3.5 w-3.5 text-zinc-400"
                      strokeWidth={1.75}
                    />
                    {selectedItem.date}
                  </span>
                </div>

                <DialogTitle className="mt-3 text-lg leading-snug font-bold text-zinc-950">
                  {selectedItem.title}
                </DialogTitle>
                <DialogDescription className="mt-2 text-sm leading-relaxed font-medium text-zinc-700">
                  {selectedItem.summary}
                </DialogDescription>
              </DialogHeader>

              <p className="text-sm leading-relaxed text-zinc-600">
                {selectedItem.content}
              </p>

              <div className="mt-4 flex justify-end border-t border-zinc-100 pt-4">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setSelectedItem(null)}
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Tutup</span>
                </Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
