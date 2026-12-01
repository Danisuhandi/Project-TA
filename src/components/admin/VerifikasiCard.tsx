"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import type { StatusPendaftaran } from "@prisma/client";
import { verifikasiPendaftaranAction } from "@/actions/verifikasi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/shared/StatusBadge";

interface VerifikasiCardProps {
  registrationId: string;
  currentStatus: StatusPendaftaran;
  currentCatatan?: string | null;
}

export function VerifikasiCard({
  registrationId,
  currentStatus,
  currentCatatan,
}: VerifikasiCardProps) {
  const router = useRouter();
  const [status, setStatus] = useState<StatusPendaftaran>(currentStatus);
  const [catatanAdmin, setCatatanAdmin] = useState(currentCatatan ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleVerifikasi = async () => {
    setIsSaving(true);
    setMessage(null);
    const result = await verifikasiPendaftaranAction({
      registrationId,
      status,
      catatanAdmin,
    });
    setMessage(result.message);
    setIsSaving(false);
    if (result.success) {
      router.refresh();
    }
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6">
      <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
        <h3 className="text-base font-semibold text-blue-900">
          Keputusan Verifikasi
        </h3>
        <StatusBadge status={currentStatus} />
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Status Pendaftaran
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as StatusPendaftaran)}
            className="flex h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            <option value="MENUNGGU_VERIFIKASI">Menunggu Verifikasi</option>
            <option value="PERLU_PERBAIKAN">Perlu Revisi Berkas</option>
            <option value="DITERIMA">Diterima</option>
            <option value="DITOLAK">Belum Diterima</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Catatan untuk Orang Tua (Terkirim via WhatsApp)
          </label>
          <Input
            value={catatanAdmin}
            onChange={(e) => setCatatanAdmin(e.target.value)}
            placeholder="Contoh: Berkas valid, silakan hadir observasi..."
            className="border-slate-200 focus-visible:ring-blue-700"
          />
        </div>

        {message ? (
          <p className="rounded-md border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-900">
            {message}
          </p>
        ) : null}

        <Button
          type="button"
          onClick={handleVerifikasi}
          disabled={isSaving}
          className="w-full bg-blue-900 text-white hover:bg-blue-800"
        >
          {isSaving ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" strokeWidth={1.75} />
          ) : (
            <CheckCircle2 className="mr-2 h-4 w-4" strokeWidth={1.75} />
          )}
          Simpan & Kirim Notifikasi WhatsApp
        </Button>
      </div>
    </div>
  );
}
