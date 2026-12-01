"use client";

import { useEffect, useState, type FormEvent } from "react";
import { UploadButton } from "@uploadthing/react";
import type { JenisBerkas } from "@prisma/client";
import {
  AlertCircle,
  CheckCircle2,
  FileWarning,
  Loader2,
  Search,
} from "lucide-react";
import type { OurFileRouter } from "@/app/api/uploadthing/core";
import {
  checkRegistrationStatusAction,
  reuploadBerkasPublicAction,
} from "@/actions/pendaftaran";
import type { RegistrationWithRelations } from "@/types";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { DocumentPreviewButton } from "@/components/shared/DocumentPreviewButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const JENIS_BERKAS_LABEL: Record<JenisBerkas, string> = {
  AKTA_KELAHIRAN: "Akta Kelahiran Calon Siswa",
  KARTU_KELUARGA: "Kartu Keluarga (KK)",
  KTP_ORANG_TUA: "KTP Orang Tua / Wali",
  PAS_FOTO: "Pas Foto 3x4",
  SURAT_KETERANGAN_TK: "Surat Keterangan TK / PAUD",
};

interface StatusLookupPanelProps {
  initialCode?: string;
  initialPin?: string;
}

export function StatusLookupPanel({
  initialCode = "",
  initialPin = "",
}: StatusLookupPanelProps) {
  const [registrationCode, setRegistrationCode] = useState(initialCode);
  const [accessPin, setAccessPin] = useState(initialPin);
  const [isSearching, setIsSearching] = useState(
    Boolean(initialCode && initialPin)
  );
  const [error, setError] = useState<string | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);
  const [registration, setRegistration] =
    useState<RegistrationWithRelations | null>(null);

  const runLookup = async (code: string, pin: string) => {
    setIsSearching(true);
    setError(null);
    setActionFeedback(null);
    const result = await checkRegistrationStatusAction({
      registrationCode: code,
      accessPin: pin,
    });
    if (!result.success || !result.data) {
      setRegistration(null);
      setError(result.message);
    } else {
      setRegistration(result.data);
    }
    setIsSearching(false);
  };

  useEffect(() => {
    if (!initialCode || !initialPin) return;
    let cancelled = false;

    void checkRegistrationStatusAction({
      registrationCode: initialCode,
      accessPin: initialPin,
    }).then((result) => {
      if (cancelled) return;
      if (!result.success || !result.data) {
        setRegistration(null);
        setError(result.message);
      } else {
        setRegistration(result.data);
        setError(null);
      }
      setIsSearching(false);
    });

    return () => {
      cancelled = true;
    };
  }, [initialCode, initialPin]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await runLookup(registrationCode, accessPin);
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="rounded-lg border border-slate-200 bg-white p-6"
      >
        <div className="mb-4 border-b border-slate-200 pb-3">
          <h2 className="text-base font-semibold text-blue-900">
            Cek Status Verifikasi & Revisi Berkas
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Masukkan Kode Pendaftaran dan PIN 6 Digit yang Anda terima saat
            mendaftar atau melalui pesan WhatsApp.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Kode Pendaftaran
            </label>
            <Input
              value={registrationCode}
              onChange={(e) => setRegistrationCode(e.target.value.toUpperCase())}
              placeholder="Contoh: SPMB-2027-001"
              className="border-slate-200 font-mono uppercase tabular-nums focus-visible:ring-blue-700"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              PIN 6 Digit
            </label>
            <Input
              value={accessPin}
              onChange={(e) =>
                setAccessPin(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))
              }
              maxLength={6}
              inputMode="numeric"
              placeholder="6 digit angka"
              className="border-slate-200 font-mono tabular-nums focus-visible:ring-blue-700"
            />
          </div>

          <div className="flex items-end">
            <Button
              type="submit"
              disabled={isSearching}
              className="w-full bg-blue-900 text-white hover:bg-blue-800"
            >
              {isSearching ? (
                <Loader2
                  className="mr-2 h-4 w-4 animate-spin"
                  strokeWidth={1.75}
                />
              ) : (
                <Search className="mr-2 h-4 w-4" strokeWidth={1.75} />
              )}
              Periksa Status
            </Button>
          </div>
        </div>

        {error ? (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>{error}</span>
          </div>
        ) : null}
      </form>

      {registration ? (
        <div className="space-y-6">
          {/* Ringkasan Status Siswa */}
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                  {registration.registrationCode} • Tahun Ajaran{" "}
                  {registration.tahunAjaran}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">
                  {registration.namaLengkap}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                  Tanggal Daftar:{" "}
                  {new Date(registration.createdAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <StatusBadge status={registration.status} />
            </div>

            {registration.catatanAdmin ? (
              <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
                  Catatan Tata Usaha
                </p>
                <p className="mt-1">{registration.catatanAdmin}</p>
              </div>
            ) : null}

            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-xs text-slate-500">NIK Calon Siswa</dt>
                <dd className="mt-0.5 font-mono font-medium text-slate-900 tabular-nums">
                  {registration.nik}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Tempat, Tanggal Lahir</dt>
                <dd className="mt-0.5 font-medium text-slate-900 tabular-nums">
                  {registration.tempatLahir},{" "}
                  {new Date(registration.tanggalLahir).toLocaleDateString(
                    "id-ID"
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Orang Tua</dt>
                <dd className="mt-0.5 font-medium text-slate-900">
                  {registration.namaAyah} / {registration.namaIbu}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">No. WhatsApp</dt>
                <dd className="mt-0.5 font-mono font-medium text-slate-900 tabular-nums">
                  {registration.noWhatsappOrtu}
                </dd>
              </div>
            </dl>
          </div>

          {/* Progres Verifikasi Berkas & Revisi */}
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <div className="mb-4 border-b border-slate-200 pb-3">
              <h3 className="text-base font-semibold text-blue-900">
                Progres Verifikasi Berkas
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Jika ada berkas berstatus Revisi, silakan baca catatan Tata
                Usaha dan unggah ulang dokumen yang sesuai.
              </p>
            </div>

            {actionFeedback ? (
              <div className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                <span>{actionFeedback}</span>
              </div>
            ) : null}

            <div className="space-y-3">
              {registration.berkas.map((doc) => {
                const isRevisi = doc.status === "REVISI";
                const canReupload = doc.status !== "VALID";

                return (
                  <div
                    key={doc.id}
                    className={`rounded-lg border p-4 ${
                      isRevisi
                        ? "border-amber-300 bg-amber-50/40"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-semibold text-slate-900">
                            {JENIS_BERKAS_LABEL[doc.jenisBerkas]}
                          </h4>
                          <StatusBadge status={doc.status} />
                        </div>
                        <p className="text-xs text-slate-500">{doc.fileName}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <DocumentPreviewButton
                          fileName={doc.fileName}
                          fileUrl={doc.fileUrl}
                          documentLabel={JENIS_BERKAS_LABEL[doc.jenisBerkas]}
                        />
                      </div>
                    </div>

                    {doc.catatan ? (
                      <div className="mt-3 flex items-start gap-2 rounded-md border border-amber-200 bg-white px-3 py-2 text-xs text-amber-900">
                        <FileWarning
                          className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                          strokeWidth={1.75}
                        />
                        <div>
                          <span className="font-semibold">
                            Catatan Revisi Tata Usaha:{" "}
                          </span>
                          <span>{doc.catatan}</span>
                        </div>
                      </div>
                    ) : null}

                    {canReupload ? (
                      <div className="mt-3 border-t border-slate-200 pt-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs text-slate-600">
                            {isRevisi
                              ? "Silakan unggah ulang dokumen perbaikan:"
                              : "Ingin mengganti berkas sebelum diverifikasi?"}
                          </span>
                          <UploadButton<OurFileRouter, "berkasPendaftar">
                            endpoint="berkasPendaftar"
                            appearance={{
                              button: isRevisi
                                ? "bg-blue-900 hover:bg-blue-800 text-white text-xs font-medium px-3 py-1.5 rounded-md"
                                : "bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-medium px-3 py-1.5 rounded-md",
                              allowedContent: "hidden",
                            }}
                            content={{
                              button({ isUploading }) {
                                if (isUploading) return "Mengunggah...";
                                return isRevisi
                                  ? "Unggah Ulang Berkas Revisi"
                                  : "Ganti Berkas";
                              },
                            }}
                            onClientUploadComplete={async (res) => {
                              const file = res?.[0];
                              if (!file) return;
                              const updateRes =
                                await reuploadBerkasPublicAction({
                                  registrationCode:
                                    registration.registrationCode,
                                  accessPin: registration.accessPin,
                                  jenisBerkas: doc.jenisBerkas,
                                  fileName: file.name,
                                  fileUrl: file.ufsUrl,
                                });
                              if (updateRes.success && updateRes.data) {
                                setRegistration(updateRes.data);
                                setActionFeedback(updateRes.message);
                              } else {
                                setError(updateRes.message);
                              }
                            }}
                            onUploadError={(err) => {
                              setError(`Gagal mengunggah ulang: ${err.message}`);
                            }}
                          />
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
