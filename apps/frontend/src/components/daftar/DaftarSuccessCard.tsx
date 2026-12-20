"use client";

import Link from "next/link";
import {
  Check,
  CheckCircle2,
  Copy,
  Printer,
  Search,
  Sparkles,
  UserPlus,
} from "lucide-react";
import type { SpmbTabKey } from "@spmb/shared";
import { SchoolLetterhead } from "@/components/shared/SchoolLetterhead";
import type { SubmittedRegistration } from "./types";

interface DaftarSuccessCardProps {
  embedded: boolean;
  submittedRecord: SubmittedRegistration;
  copiedRegNumber: boolean;
  onCopyRegNumber: () => void;
  onResetAll: () => void;
  onSwitchTab?: (tab: SpmbTabKey) => void;
}

export function DaftarSuccessCard({
  embedded,
  submittedRecord,
  copiedRegNumber,
  onCopyRegNumber,
  onResetAll,
  onSwitchTab,
}: DaftarSuccessCardProps) {
  return (
    <div
      className={
        embedded ? "mx-auto mt-8 max-w-4xl" : "mx-auto mt-6 max-w-4xl"
      }
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <SchoolLetterhead subtitle="Bukti Pendaftaran Online SPMB, Tahun Ajaran 2026/2027" />

          <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 sm:inline-flex">
            <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Terkirim</span>
          </span>
        </div>

        <div className="mt-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" strokeWidth={1.75} />
          </div>
          <h2 className="mt-4 text-xl font-extrabold text-slate-900 sm:text-2xl">
            Pendaftaran SPMB Berhasil Dikirim!
          </h2>
          <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm">
            Simpan nomor registrasi di bawah ini untuk memantau proses
            verifikasi berkas dan pengumuman penerimaan peserta didik baru.
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-blue-200/85 bg-[#F4F8FF] p-5 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
              Nomor Registrasi Resmi
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold tracking-wider text-[#003696] tabular-nums sm:text-3xl">
              {submittedRecord.registrationNumber}
            </p>
          </div>

          <button
            type="button"
            onClick={onCopyRegNumber}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#003696] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#13204F] sm:w-auto sm:text-sm print:hidden"
          >
            {copiedRegNumber ? (
              <>
                <Check className="h-4 w-4 text-emerald-300" strokeWidth={2} />
                <span>Tersalin!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" strokeWidth={1.75} />
                <span>Salin Nomor</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-200/85 bg-slate-50/70 p-5">
          <p className="text-xs font-bold tracking-wider text-[#003696] uppercase">
            Diisi Bag. Pendaftaran / Status Sistem
          </p>

          <dl className="mt-4 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2 sm:text-[13px]">
            <div className="rounded-xl border border-slate-200/75 bg-white p-3.5">
              <dt className="text-slate-500">No. Registrasi</dt>
              <dd className="mt-1 font-mono font-bold text-[#003696]">
                {submittedRecord.registrationNumber}
              </dd>
            </div>
            <div className="rounded-xl border border-slate-200/75 bg-white p-3.5">
              <dt className="text-slate-500">Tgl. Pendaftaran</dt>
              <dd className="mt-1 font-bold text-slate-900">
                {submittedRecord.registrationDate}
              </dd>
            </div>
            <div className="rounded-xl border border-slate-200/75 bg-white p-3.5">
              <dt className="text-slate-500">Status Verifikasi</dt>
              <dd className="mt-1.5">
                <span className="inline-flex rounded-md border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                  Menunggu Verifikasi Admin
                </span>
              </dd>
            </div>
            <div className="rounded-xl border border-slate-200/75 bg-white p-3.5">
              <dt className="text-slate-500">
                No. Induk Siswa &amp; Tgl. Masuk
              </dt>
              <dd className="mt-1 font-semibold text-slate-600">
                Ditetapkan oleh sekolah setelah diterima
              </dd>
            </div>
          </dl>

          <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-slate-200/80 pt-4 text-xs sm:grid-cols-2">
            <div className="flex justify-between gap-3 py-1">
              <dt className="text-slate-500">Nama Calon Siswa</dt>
              <dd className="text-right font-bold text-slate-900">
                {submittedRecord.namaLengkap}
              </dd>
            </div>
            <div className="flex justify-between gap-3 py-1">
              <dt className="text-slate-500">Jenis Pendaftaran</dt>
              <dd className="text-right font-semibold text-slate-800">
                {submittedRecord.jenisPendaftaran}
              </dd>
            </div>
            <div className="flex justify-between gap-3 py-1">
              <dt className="text-slate-500">Sekolah Asal</dt>
              <dd className="text-right font-semibold text-slate-800">
                {submittedRecord.sekolahAsal}
              </dd>
            </div>
            <div className="flex justify-between gap-3 py-1">
              <dt className="text-slate-500">Orang Tua / Wali</dt>
              <dd className="text-right font-semibold text-slate-800">
                {submittedRecord.namaAyah} &amp; {submittedRecord.namaIbu}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200/90 bg-emerald-50 p-4 sm:p-5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <Sparkles className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <div>
            <p className="text-xs font-extrabold text-emerald-900 sm:text-sm">
              Notifikasi Konfirmasi WhatsApp Otomatis
            </p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-800/90">
              Konfirmasi pendaftaran beserta nomor registrasi{" "}
              <span className="font-mono font-bold">
                {submittedRecord.registrationNumber}
              </span>{" "}
              telah dijadwalkan untuk dikirim ke WhatsApp orang tua di{" "}
              <span className="font-bold tabular-nums">
                {submittedRecord.noHpWhatsapp ?? submittedRecord.whatsapp}
              </span>
              .
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col flex-wrap items-stretch gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#003696] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#13204F] sm:text-sm"
          >
            <Printer className="h-4 w-4" strokeWidth={1.75} />
            <span>Cetak Bukti Pendaftaran</span>
          </button>

          {onSwitchTab ? (
            <button
              type="button"
              onClick={() => onSwitchTab("cek-status")}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 py-2.5 text-xs font-bold text-[#003696] transition hover:bg-blue-100 sm:text-sm"
            >
              <Search className="h-4 w-4" strokeWidth={1.75} />
              <span>Cek Status Pendaftaran</span>
            </button>
          ) : (
            <Link
              href="/spmb?tab=cek-status"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-5 py-2.5 text-xs font-bold text-[#003696] transition hover:bg-blue-100 sm:text-sm"
            >
              <Search className="h-4 w-4" strokeWidth={1.75} />
              <span>Cek Status Pendaftaran</span>
            </Link>
          )}

          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 sm:ml-auto sm:text-sm"
          >
            <UserPlus className="h-4 w-4" strokeWidth={1.75} />
            <span>Daftar Calon Siswa Lain</span>
          </button>
        </div>
      </div>
    </div>
  );
}
