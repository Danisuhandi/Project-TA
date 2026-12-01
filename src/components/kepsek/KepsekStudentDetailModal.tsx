"use client";

import { useState } from "react";
import type { JenisBerkas } from "@prisma/client";
import { Eye } from "lucide-react";
import type { RegistrationWithRelations } from "@/types";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { DocumentPreviewButton } from "@/components/shared/DocumentPreviewButton";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const JENIS_BERKAS_LABEL: Record<JenisBerkas, string> = {
  AKTA_KELAHIRAN: "Akta Kelahiran Calon Siswa",
  KARTU_KELUARGA: "Kartu Keluarga (KK)",
  KTP_ORANG_TUA: "KTP Orang Tua / Wali",
  PAS_FOTO: "Pas Foto 3x4",
  SURAT_KETERANGAN_TK: "Surat Keterangan TK / PAUD",
};

interface KepsekStudentDetailModalProps {
  registration: RegistrationWithRelations;
}

export function KepsekStudentDetailModal({
  registration,
}: KepsekStudentDetailModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="border-slate-200 bg-white text-blue-900 hover:bg-slate-50"
          />
        }
      >
        <Eye className="mr-1.5 h-3.5 w-3.5" strokeWidth={1.75} />
        Detail & Berkas
      </DialogTrigger>

      <DialogContent className="max-h-[88vh] max-w-3xl overflow-y-auto border border-slate-200 bg-white p-0 sm:max-w-3xl">
        <DialogHeader className="border-b border-slate-200 px-6 py-4 pr-12">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <DialogTitle className="text-base font-semibold text-slate-900">
                {registration.namaLengkap}
              </DialogTitle>
              <DialogDescription className="mt-0.5 font-mono text-xs text-blue-700 tabular-nums">
                {registration.registrationCode} • Tahun Ajaran{" "}
                {registration.tahunAjaran}
              </DialogDescription>
            </div>
            <StatusBadge status={registration.status} />
          </div>
        </DialogHeader>

        <div className="space-y-6 p-6">
          {/* Biodata Read-Only */}
          <div>
            <h4 className="mb-3 border-b border-slate-200 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Biodata Calon Siswa & Orang Tua
            </h4>
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-500">NIK</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums">
                  {registration.nik}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Nama Panggilan</dt>
                <dd className="font-medium text-slate-900">
                  {registration.namaPanggilan ?? "-"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Tempat, Tanggal Lahir</dt>
                <dd className="font-medium text-slate-900 tabular-nums">
                  {registration.tempatLahir},{" "}
                  {new Date(registration.tanggalLahir).toLocaleDateString(
                    "id-ID"
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Jenis Kelamin & Agama</dt>
                <dd className="font-medium text-slate-900">
                  {registration.jenisKelamin === "LAKI_LAKI"
                    ? "Laki-laki"
                    : "Perempuan"}{" "}
                  • {registration.agama}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Nama Ayah / Pekerjaan</dt>
                <dd className="font-medium text-slate-900">
                  {registration.namaAyah} ({registration.pekerjaanAyah ?? "-"})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Nama Ibu / Pekerjaan</dt>
                <dd className="font-medium text-slate-900">
                  {registration.namaIbu} ({registration.pekerjaanIbu ?? "-"})
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">No. WhatsApp Orang Tua</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums">
                  {registration.noWhatsappOrtu}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Asal TK / PAUD</dt>
                <dd className="font-medium text-slate-900">
                  {registration.asalTk ?? "-"}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-slate-500">Alamat</dt>
                <dd className="font-medium text-slate-900">
                  {registration.alamat}
                </dd>
              </div>
            </dl>

            {registration.catatanAdmin ? (
              <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700">
                <span className="font-semibold text-slate-900">
                  Catatan Tata Usaha:{" "}
                </span>
                {registration.catatanAdmin}
              </div>
            ) : null}
          </div>

          {/* Berkas Read-Only + Pratinjau */}
          <div>
            <h4 className="mb-3 border-b border-slate-200 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Status & Pratinjau Berkas Persyaratan
            </h4>
            {registration.berkas.length === 0 ? (
              <p className="text-sm text-slate-500">
                Belum ada berkas yang diunggah.
              </p>
            ) : (
              <div className="space-y-2.5">
                {registration.berkas.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-slate-900">
                          {JENIS_BERKAS_LABEL[doc.jenisBerkas]}
                        </span>
                        <StatusBadge status={doc.status} />
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {doc.fileName}
                      </p>
                      {doc.catatan ? (
                        <p className="mt-1 text-xs text-amber-800">
                          Catatan TU: {doc.catatan}
                        </p>
                      ) : null}
                    </div>
                    <DocumentPreviewButton
                      fileName={doc.fileName}
                      fileUrl={doc.fileUrl}
                      documentLabel={JENIS_BERKAS_LABEL[doc.jenisBerkas]}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
