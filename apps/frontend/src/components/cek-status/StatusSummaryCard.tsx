"use client";

import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Printer,
} from "lucide-react";
import type { SerializedRegistration } from "@spmb/shared";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import {
  buildTimelineStages,
  getStatusStyleConfig,
} from "./cek-status-utils";

interface StatusSummaryCardProps {
  result: SerializedRegistration;
  copiedRegNo: boolean;
  onCopyRegNo: (regNo: string) => void;
  onPrint: () => void;
}

function StatusIcon({ status }: { status: SerializedRegistration["status"] }) {
  if (status === "Diterima") {
    return <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />;
  }
  if (status === "Perlu Revisi Berkas") {
    return <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />;
  }
  return <Clock className="h-4 w-4 shrink-0 text-amber-600" />;
}

export function StatusSummaryCard({
  result,
  copiedRegNo,
  onCopyRegNo,
  onPrint,
}: StatusSummaryCardProps) {
  const statusStyle = getStatusStyleConfig(result.status);

  return (
    <ScrollReveal variant="fade-up" delay={0} duration={550}>
      <div className="rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-lg border border-blue-200/80 bg-blue-50/70 px-3 py-1 font-mono text-xs font-bold text-[#1A235C] sm:text-[13px]">
                {result.registrationNumber}
              </span>
              <button
                type="button"
                onClick={() => onCopyRegNo(result.registrationNumber)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 transition-colors hover:border-[#1A235C]/40 hover:text-[#1A235C] print:hidden"
              >
                {copiedRegNo ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Salin</span>
                  </>
                )}
              </button>
              {result.isLocalSubmission ? (
                <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700">
                  Data Formulir Online Anda
                </span>
              ) : null}
            </div>

            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              {result.namaLengkap}
            </h2>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 sm:text-[13px]">
              <span>
                Jenis:{" "}
                <strong className="font-semibold text-slate-700">
                  {result.jenisPendaftaran}
                </strong>
              </span>
              <span className="hidden text-slate-300 sm:inline">|</span>
              <span>
                Tanggal Daftar:{" "}
                <strong className="font-semibold text-slate-700">
                  {result.registrationDate}
                </strong>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
            <div
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold sm:text-sm ${statusStyle.wrapperClass}`}
            >
              <StatusIcon status={result.status} />
              <span>{result.status}</span>
            </div>

            <button
              type="button"
              onClick={onPrint}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition-colors hover:border-[#1A235C]/40 hover:bg-slate-50 hover:text-[#1A235C] sm:text-sm print:hidden"
            >
              <Printer className="h-4 w-4" strokeWidth={1.9} />
              <span>Cetak Status</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 lg:grid-cols-4">
          {buildTimelineStages(result).map((stage) => {
            const cardStyle =
              stage.state === "done"
                ? "border-emerald-200/80 bg-emerald-50/45"
                : stage.state === "warning"
                  ? "border-rose-200/85 bg-rose-50/50"
                  : stage.state === "active"
                    ? "border-amber-200/85 bg-amber-50/50"
                    : stage.state === "ready"
                      ? "border-blue-200/85 bg-blue-50/55"
                      : "border-slate-200/80 bg-slate-50/60";

            return (
              <div
                key={stage.step}
                className={`rounded-xl border p-3.5 transition-colors ${cardStyle}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">
                    {stage.step}
                  </span>
                  {stage.state === "done" ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  ) : stage.state === "warning" ? (
                    <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                  ) : stage.state === "active" ? (
                    <span className="relative flex h-3 w-3 shrink-0 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500" />
                    </span>
                  ) : stage.state === "ready" ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1A235C]" />
                  ) : (
                    <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                  )}
                </div>
                <p className="mt-2 text-xs font-bold text-slate-900 sm:text-[13px]">
                  {stage.title}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-600">
                  {stage.caption}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </ScrollReveal>
  );
}
