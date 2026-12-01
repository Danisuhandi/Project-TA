"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Berkas, JenisBerkas } from "@prisma/client";
import { Check, FileWarning, Loader2 } from "lucide-react";
import { verifikasiBerkasItemAction } from "@/actions/verifikasi";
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

interface BerkasVerificationRowProps {
  berkas: Berkas;
}

export function BerkasVerificationRow({ berkas }: BerkasVerificationRowProps) {
  const router = useRouter();
  const [showRevisiForm, setShowRevisiForm] = useState(false);
  const [catatan, setCatatan] = useState(berkas.catatan ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const label = JENIS_BERKAS_LABEL[berkas.jenisBerkas];

  const handleSetValid = async () => {
    setIsSaving(true);
    setFeedback(null);
    const res = await verifikasiBerkasItemAction({
      berkasId: berkas.id,
      status: "VALID",
      catatan: "",
    });
    setFeedback(res.message);
    setShowRevisiForm(false);
    setIsSaving(false);
    if (res.success) {
      router.refresh();
    }
  };

  const handleSubmitRevisi = async () => {
    setIsSaving(true);
    setFeedback(null);
    const res = await verifikasiBerkasItemAction({
      berkasId: berkas.id,
      status: "REVISI",
      catatan: catatan.trim(),
    });
    setFeedback(res.message);
    if (res.success) {
      setShowRevisiForm(false);
      router.refresh();
    }
    setIsSaving(false);
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-semibold text-slate-900">{label}</p>
            <StatusBadge status={berkas.status} />
          </div>
          <p className="mt-0.5 text-xs text-slate-500">{berkas.fileName}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <DocumentPreviewButton
            fileName={berkas.fileName}
            fileUrl={berkas.fileUrl}
            documentLabel={label}
          />
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={isSaving}
            onClick={handleSetValid}
            className="border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50"
          >
            {isSaving ? (
              <Loader2 className="mr-1 h-3.5 w-3.5 animate-spin" strokeWidth={1.75} />
            ) : (
              <Check className="mr-1 h-3.5 w-3.5" strokeWidth={1.75} />
            )}
            Valid
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={isSaving}
            onClick={() => setShowRevisiForm((prev) => !prev)}
            className="border-amber-200 bg-white text-amber-800 hover:bg-amber-50"
          >
            <FileWarning className="mr-1 h-3.5 w-3.5" strokeWidth={1.75} />
            Revisi
          </Button>
        </div>
      </div>

      {berkas.catatan && !showRevisiForm ? (
        <div className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          <span className="font-semibold">Catatan Revisi: </span>
          {berkas.catatan}
        </div>
      ) : null}

      {showRevisiForm ? (
        <div className="mt-3 space-y-2 rounded-md border border-slate-200 bg-white p-3">
          <label className="block text-xs font-medium text-slate-700">
            Catatan Perbaikan untuk Orang Tua (otomatis dikirim via WhatsApp)
          </label>
          <Input
            value={catatan}
            onChange={(e) => setCatatan(e.target.value)}
            placeholder="Contoh: Foto buram / NIK pada KK tidak terbaca, mohon unggah ulang."
            className="border-slate-200 text-xs focus-visible:ring-blue-700"
          />
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => setShowRevisiForm(false)}
              className="text-slate-600"
            >
              Batal
            </Button>
            <Button
              type="button"
              size="sm"
              disabled={isSaving || !catatan.trim()}
              onClick={handleSubmitRevisi}
              className="bg-blue-900 text-white hover:bg-blue-800"
            >
              {isSaving ? (
                <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" strokeWidth={1.75} />
              ) : null}
              Simpan Revisi & Kirim WhatsApp
            </Button>
          </div>
        </div>
      ) : null}

      {feedback ? (
        <p className="mt-2 text-xs font-medium text-blue-700">{feedback}</p>
      ) : null}
    </div>
  );
}
