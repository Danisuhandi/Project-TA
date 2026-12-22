"use client";

import {
  BellRing,
  FileCheck2,
  FileText,
  MessageCircle,
  User,
} from "lucide-react";
import type { SerializedRegistration } from "@spmb/shared";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useSiteSettings } from "@/lib/use-site-settings";
import {
  getDocumentPillClass,
  getStatusStyleConfig,
  maskPhoneNumber,
} from "./cek-status-utils";

interface StatusDetailsGridProps {
  result: SerializedRegistration;
}

export function StatusDetailsGrid({ result }: StatusDetailsGridProps) {
  const { settings } = useSiteSettings();
  const waDigits = settings.whatsappNumber.replace(/\D/g, "") || "628127249733";
  const statusStyle = getStatusStyleConfig(result.status);

  return (
    <>
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <ScrollReveal
          variant="fade-up"
          delay={80}
          duration={550}
          className="lg:col-span-5"
        >
          <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:p-6">
            <div>
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#003696]">
                  <User className="h-4 w-4" strokeWidth={2} />
                </div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Data Pendaftar &amp; Administrasi
                </h3>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                {[
                  { label: "Nama Calon Siswa", value: result.namaLengkap, bold: true },
                  { label: "Jenis Pendaftaran", value: result.jenisPendaftaran },
                  { label: "Sekolah Asal", value: result.sekolahAsal },
                  { label: "Orang Tua / Wali", value: result.parentName },
                  {
                    label: "WhatsApp Terdaftar",
                    value: maskPhoneNumber(result.whatsapp),
                    mono: true,
                  },
                ].map((row, idx, arr) => (
                  <div
                    key={row.label}
                    className={`flex flex-col gap-0.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4 ${
                      idx < arr.length - 1 ? "border-b border-slate-100/90 pb-2.5" : ""
                    }`}
                  >
                    <dt className="text-xs font-medium text-slate-500">
                      {row.label}
                    </dt>
                    <dd
                      className={`text-xs sm:text-right sm:text-[13px] ${
                        row.bold
                          ? "font-bold text-slate-900"
                          : "font-semibold text-slate-800"
                      } ${row.mono ? "font-mono" : ""}`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50 p-4">
              <p className="text-[11px] font-bold tracking-wider text-[#003696] uppercase">
                Diisi Bagian Pendaftaran (Admin Sekolah)
              </p>
              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">No. Induk Siswa (NIS)</dt>
                  <dd className="font-mono font-bold text-slate-900">
                    {result.nis || "Belum ditetapkan"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">Tanggal Pendaftaran</dt>
                  <dd className="font-semibold text-slate-800">
                    {result.registrationDate}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-slate-500">Tanggal Masuk</dt>
                  <dd className="font-semibold text-slate-800">
                    {result.entryDate || "Menunggu pengumuman"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal
          variant="fade-up"
          delay={140}
          duration={550}
          className="lg:col-span-7"
        >
          <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:p-6">
            <div>
              <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-[#003696]">
                  <FileCheck2 className="h-4 w-4" strokeWidth={2} />
                </div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Status Kelengkapan Berkas
                </h3>
              </div>

              <ul className="mt-4 divide-y divide-slate-100">
                {result.documents.map((doc) => (
                  <li
                    key={doc.key}
                    className="flex flex-col justify-between gap-2 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <FileText
                        className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                        strokeWidth={1.85}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-800 sm:text-[13px]">
                          {doc.label}
                        </p>
                        <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-slate-500">
                          {doc.fileName ? (
                            doc.signedUrl ? (
                              <a
                                href={doc.signedUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="truncate font-mono text-[#003696] underline-offset-2 hover:underline"
                              >
                                {doc.fileName}
                              </a>
                            ) : (
                              <span className="truncate font-mono text-slate-500">
                                {doc.fileName}
                              </span>
                            )
                          ) : (
                            <span className="italic text-slate-400">
                              Tidak ada file terunggah
                            </span>
                          )}
                          {doc.note ? (
                            <span className="font-semibold text-rose-600">
                              ({doc.note})
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`inline-flex shrink-0 self-start rounded-full border px-2.5 py-1 text-[11px] font-semibold sm:self-center ${getDocumentPillClass(
                        doc.status
                      )}`}
                    >
                      {doc.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`mt-5 rounded-xl border p-4 ${statusStyle.noteBoxClass}`}>
              <p
                className={`text-xs font-extrabold tracking-wide uppercase ${statusStyle.noteTitleClass}`}
              >
                Catatan Panitia SPMB
              </p>
              <p className="mt-1.5 text-xs leading-relaxed sm:text-[13px]">
                {result.committeeNote}
              </p>

              {result.status === "Perlu Revisi Berkas" ? (
                <div className="mt-3.5 print:hidden">
                  <a
                    href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                      `Halo Panitia SPMB, saya ingin mengirim revisi berkas SPMB untuk nomor registrasi ${result.registrationNumber} (${result.namaLengkap}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={2} />
                    <span>Kirim Revisi via WhatsApp Panitia</span>
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </ScrollReveal>
      </div>

      <ScrollReveal variant="fade-up" delay={180} duration={550}>
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3 sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100/80 text-emerald-700">
              <BellRing className="h-5 w-5" strokeWidth={1.9} />
            </div>
            <div>
              <p className="text-xs font-extrabold text-emerald-950 sm:text-sm">
                Notifikasi Otomatis WhatsApp Aktif
              </p>
              <p className="mt-0.5 text-xs text-emerald-800/90">
                Pembaruan status pendaftaran otomatis dikirimkan ke nomor
                WhatsApp terdaftar ({maskPhoneNumber(result.whatsapp)}).
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 self-start rounded-full border border-emerald-200 bg-white px-3 py-1 text-[11px] font-bold text-emerald-700 sm:self-center">
            Status Terakhir Terkirim
          </span>
        </div>
      </ScrollReveal>
    </>
  );
}
