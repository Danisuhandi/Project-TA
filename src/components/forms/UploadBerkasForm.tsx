"use client";

import { useState } from "react";
import { UploadButton } from "@uploadthing/react";
import type { Berkas, JenisBerkas } from "@prisma/client";
import { ExternalLink, FileCheck2, Trash2 } from "lucide-react";
import type { OurFileRouter } from "@/app/api/uploadthing/core";
import { deleteBerkasAction, saveBerkasAction } from "@/actions/berkas";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";

const DOKUMEN_WAJIB: { jenis: JenisBerkas; label: string; deskripsi: string }[] = [
  {
    jenis: "AKTA_KELAHIRAN",
    label: "Akta Kelahiran Calon Siswa",
    deskripsi: "Format JPG/PNG/PDF maksimal 4MB.",
  },
  {
    jenis: "KARTU_KELUARGA",
    label: "Kartu Keluarga (KK)",
    deskripsi: "Scan atau foto KK asli yang jelas.",
  },
  {
    jenis: "PAS_FOTO",
    label: "Pas Foto Berwarna 3x4",
    deskripsi: "Latar belakang merah/biru terbaru.",
  },
  {
    jenis: "KTP_ORANG_TUA",
    label: "KTP Orang Tua / Wali",
    deskripsi: "Foto/scan KTP salah satu orang tua.",
  },
  {
    jenis: "SURAT_KETERANGAN_TK",
    label: "Surat Keterangan TK / PAUD",
    deskripsi: "Opsional apabila berasal dari TK/PAUD.",
  },
];

interface UploadBerkasFormProps {
  berkasList: Berkas[];
  hasPendaftaran: boolean;
}

export function UploadBerkasForm({
  berkasList,
  hasPendaftaran,
}: UploadBerkasFormProps) {
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!hasPendaftaran) {
    return (
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-800">
        Silakan lengkapi dan simpan formulir <strong>Biodata Calon Siswa</strong>{" "}
        terlebih dahulu sebelum mengunggah berkas persyaratan.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {feedback ? (
        <div className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-blue-700">
          {feedback}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        {DOKUMEN_WAJIB.map((item) => {
          const uploaded = berkasList.find((b) => b.jenisBerkas === item.jenis);

          return (
            <div
              key={item.jenis}
              className="flex flex-col justify-between rounded-2xl border border-sky-100 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="mb-2 flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-semibold text-slate-800">
                      {item.label}
                    </h4>
                    <p className="text-xs text-slate-500">{item.deskripsi}</p>
                  </div>
                  {uploaded ? <StatusBadge status={uploaded.status} /> : null}
                </div>

                {uploaded ? (
                  <div className="mt-3 rounded-xl border border-sky-100 bg-sky-50/70 p-3 text-xs">
                    <div className="flex items-center gap-2 font-medium text-blue-700">
                      <FileCheck2 className="h-4 w-4 shrink-0" />
                      <span className="truncate">{uploaded.fileName}</span>
                    </div>
                    {uploaded.catatan ? (
                      <p className="mt-1 text-rose-600">
                        Catatan: {uploaded.catatan}
                      </p>
                    ) : null}
                    <div className="mt-2 flex items-center gap-2">
                      <a
                        href={uploaded.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-blue-600 hover:underline"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Lihat Berkas
                      </a>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-7 px-2 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                        onClick={async () => {
                          const res = await deleteBerkasAction(uploaded.id);
                          setFeedback(res.message);
                        }}
                      >
                        <Trash2 className="mr-1 h-3.5 w-3.5" />
                        Hapus
                      </Button>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="mt-4 pt-2">
                <UploadButton<OurFileRouter, "berkasPendaftar">
                  endpoint="berkasPendaftar"
                  appearance={{
                    button:
                      "bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg w-full ut-uploading:bg-blue-400",
                    allowedContent: "text-[11px] text-slate-400 mt-1",
                  }}
                  onClientUploadComplete={async (res) => {
                    const file = res?.[0];
                    if (!file) return;
                    const saveRes = await saveBerkasAction({
                      jenisBerkas: item.jenis,
                      fileName: file.name,
                      fileUrl: file.ufsUrl,
                    });
                    setFeedback(saveRes.message);
                  }}
                  onUploadError={(err) => {
                    setFeedback(`Upload gagal: ${err.message}`);
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
