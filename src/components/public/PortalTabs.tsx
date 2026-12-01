"use client";

import { useState } from "react";
import {
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  SearchCheck,
} from "lucide-react";
import type { SubmitRegistrationResult } from "@/actions/pendaftaran";
import { Button } from "@/components/ui/button";
import { PublicRegistrationForm } from "@/components/public/PublicRegistrationForm";
import { StatusLookupPanel } from "@/components/public/StatusLookupPanel";

export function PortalTabs() {
  const [activeTab, setActiveTab] = useState<"register" | "status">("register");
  const [submissionResult, setSubmissionResult] =
    useState<SubmitRegistrationResult | null>(null);
  const [prefillLookup, setPrefillLookup] = useState<{
    code: string;
    pin: string;
  } | null>(null);
  const [copiedField, setCopiedField] = useState<"code" | "pin" | null>(null);

  const handleCopy = async (text: string, field: "code" | "pin") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleOpenStatusWithCredentials = () => {
    if (!submissionResult) return;
    setPrefillLookup({
      code: submissionResult.registrationCode,
      pin: submissionResult.accessPin,
    });
    setActiveTab("status");
  };

  return (
    <div className="space-y-6">
      {/* Switcher 2 Tab Utama */}
      <div className="grid grid-cols-1 gap-2 rounded-lg border border-slate-200 bg-white p-1.5 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setActiveTab("register")}
          className={`flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition ${
            activeTab === "register"
              ? "bg-blue-900 text-white"
              : "text-slate-600 hover:bg-slate-50 hover:text-blue-900"
          }`}
        >
          <ClipboardList className="h-4 w-4" strokeWidth={1.75} />
          <span>Formulir Pendaftaran Baru</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("status")}
          className={`flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition ${
            activeTab === "status"
              ? "bg-blue-900 text-white"
              : "text-slate-600 hover:bg-slate-50 hover:text-blue-900"
          }`}
        >
          <SearchCheck className="h-4 w-4" strokeWidth={1.75} />
          <span>Cek Status & Revisi Berkas</span>
        </button>
      </div>

      {activeTab === "register" ? (
        submissionResult ? (
          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex items-start gap-3 border-b border-slate-200 pb-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
                <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Pendaftaran Calon Siswa Berhasil Dikirim
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Data calon siswa{" "}
                  <strong className="text-slate-900">
                    {submissionResult.namaLengkap}
                  </strong>{" "}
                  telah tercatat dalam sistem SPMB SD My Dolphin Christian School
                  dan menunggu verifikasi Tata Usaha.
                </p>
              </div>
            </div>

            <div className="my-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Kode Pendaftaran
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-2xl font-bold text-blue-900 tabular-nums">
                    {submissionResult.registrationCode}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      handleCopy(submissionResult.registrationCode, "code")
                    }
                    className="border-slate-200 bg-white text-slate-700"
                  >
                    {copiedField === "code" ? (
                      <Check className="mr-1 h-3.5 w-3.5 text-emerald-700" strokeWidth={1.75} />
                    ) : (
                      <Copy className="mr-1 h-3.5 w-3.5" strokeWidth={1.75} />
                    )}
                    {copiedField === "code" ? "Tersalin" : "Salin"}
                  </Button>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  PIN Akses (6 Digit)
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="font-mono text-2xl font-bold text-blue-900 tabular-nums">
                    {submissionResult.accessPin}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      handleCopy(submissionResult.accessPin, "pin")
                    }
                    className="border-slate-200 bg-white text-slate-700"
                  >
                    {copiedField === "pin" ? (
                      <Check className="mr-1 h-3.5 w-3.5 text-emerald-700" strokeWidth={1.75} />
                    ) : (
                      <Copy className="mr-1 h-3.5 w-3.5" strokeWidth={1.75} />
                    )}
                    {copiedField === "pin" ? "Tersalin" : "Salin"}
                  </Button>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-xs leading-relaxed text-blue-900">
              <p>
                Simpan Kode Pendaftaran dan PIN 6 Digit di atas. Informasi ini
                juga telah diproses untuk dikirim ke nomor WhatsApp{" "}
                <span className="font-mono font-semibold tabular-nums">
                  {submissionResult.noWhatsappOrtu}
                </span>{" "}
                (Status pengiriman: {submissionResult.waStatus}).
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setSubmissionResult(null)}
                className="border-slate-200 bg-white text-slate-700"
              >
                Daftarkan Siswa Lain
              </Button>
              <Button
                type="button"
                onClick={handleOpenStatusWithCredentials}
                className="bg-blue-900 text-white hover:bg-blue-800"
              >
                <SearchCheck className="mr-2 h-4 w-4" strokeWidth={1.75} />
                Lihat Status Pendaftaran Sekarang
              </Button>
            </div>
          </div>
        ) : (
          <PublicRegistrationForm
            onSuccess={(result) => setSubmissionResult(result)}
          />
        )
      ) : (
        <StatusLookupPanel
          key={`${prefillLookup?.code ?? ""}-${prefillLookup?.pin ?? ""}`}
          initialCode={prefillLookup?.code}
          initialPin={prefillLookup?.pin}
        />
      )}
    </div>
  );
}
