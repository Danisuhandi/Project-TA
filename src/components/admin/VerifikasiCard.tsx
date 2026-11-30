"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import type { StatusPendaftaran } from "@prisma/client";
import { verifikasiPendaftaranAction } from "@/actions/verifikasi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusBadge } from "@/components/shared/StatusBadge";

interface VerifikasiCardProps {
  pendaftaranId: string;
  currentStatus: StatusPendaftaran;
  currentCatatan?: string | null;
}

export function VerifikasiCard({
  pendaftaranId,
  currentStatus,
  currentCatatan,
}: VerifikasiCardProps) {
  const [status, setStatus] = useState<
    "MENUNGGU_VERIFIKASI" | "PERLU_PERBAIKAN" | "DITERIMA" | "DITOLAK"
  >(
    currentStatus === "DRAFT" ? "MENUNGGU_VERIFIKASI" : currentStatus
  );
  const [catatanAdmin, setCatatanAdmin] = useState(currentCatatan ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleVerifikasi = async () => {
    setIsSaving(true);
    setMessage(null);
    const result = await verifikasiPendaftaranAction({
      pendaftaranId,
      status,
      catatanAdmin,
    });
    setMessage(result.message);
    setIsSaving(false);
  };

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-blue-700">
          Keputusan Verifikasi Panitia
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
            onChange={(e) =>
              setStatus(
                e.target.value as
                  | "MENUNGGU_VERIFIKASI"
                  | "PERLU_PERBAIKAN"
                  | "DITERIMA"
                  | "DITOLAK"
              )
            }
            className="flex h-9 w-full rounded-md border border-sky-200 bg-white px-3 py-1 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <option value="MENUNGGU_VERIFIKASI">Menunggu Verifikasi</option>
            <option value="PERLU_PERBAIKAN">Perlu Perbaikan</option>
            <option value="DITERIMA">Diterima</option>
            <option value="DITOLAK">Tidak Diterima</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Catatan untuk Wali Murid (Terkirim via WhatsApp)
          </label>
          <Input
            value={catatanAdmin}
            onChange={(e) => setCatatanAdmin(e.target.value)}
            placeholder="Contoh: Berkas lengkap, silakan hadir wawancara..."
            className="border-sky-200"
          />
        </div>

        {message ? (
          <p className="rounded-lg bg-sky-50 px-3 py-2 text-xs font-medium text-blue-700">
            {message}
          </p>
        ) : null}

        <Button
          type="button"
          onClick={handleVerifikasi}
          disabled={isSaving}
          className="w-full bg-blue-600 text-white hover:bg-blue-700"
        >
          {isSaving ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <CheckCircle2 className="mr-2 h-4 w-4" />
          )}
          Simpan & Kirim Notifikasi WhatsApp
        </Button>
      </div>
    </div>
  );
}
