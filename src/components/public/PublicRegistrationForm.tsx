"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UploadButton } from "@uploadthing/react";
import type { JenisBerkas } from "@prisma/client";
import {
  AlertCircle,
  CheckCircle2,
  FileCheck2,
  Loader2,
  Send,
  Trash2,
} from "lucide-react";
import type { OurFileRouter } from "@/app/api/uploadthing/core";
import {
  submitPublicRegistrationAction,
  type SubmitRegistrationResult,
} from "@/actions/pendaftaran";
import {
  biodataSchema,
  REQUIRED_BERKAS_TYPES,
  type BiodataInput,
} from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DocumentPreviewButton } from "@/components/shared/DocumentPreviewButton";

interface DocSlotConfig {
  jenis: JenisBerkas;
  label: string;
  required: boolean;
  deskripsi: string;
}

const DOKUMEN_SLOTS: DocSlotConfig[] = [
  {
    jenis: "AKTA_KELAHIRAN",
    label: "Akta Kelahiran Calon Siswa",
    required: true,
    deskripsi: "Scan atau foto jelas Akta Kelahiran asli (JPG/PNG/PDF, maks. 4MB).",
  },
  {
    jenis: "KARTU_KELUARGA",
    label: "Kartu Keluarga (KK)",
    required: true,
    deskripsi: "Scan atau foto Kartu Keluarga terbaru (JPG/PNG/PDF, maks. 4MB).",
  },
  {
    jenis: "KTP_ORANG_TUA",
    label: "KTP Orang Tua / Wali",
    required: true,
    deskripsi: "Scan atau foto KTP Ayah atau Ibu yang masih berlaku (maks. 4MB).",
  },
  {
    jenis: "PAS_FOTO",
    label: "Pas Foto Calon Siswa 3x4",
    required: true,
    deskripsi: "Foto berwarna terbaru latar belakang merah atau biru (maks. 4MB).",
  },
  {
    jenis: "SURAT_KETERANGAN_TK",
    label: "Surat Keterangan TK / PAUD",
    required: false,
    deskripsi: "Opsional apabila calon siswa berasal dari TK atau PAUD.",
  },
];

interface UploadedDoc {
  jenisBerkas: JenisBerkas;
  fileName: string;
  fileUrl: string;
}

interface PublicRegistrationFormProps {
  onSuccess: (result: SubmitRegistrationResult) => void;
}

export function PublicRegistrationForm({
  onSuccess,
}: PublicRegistrationFormProps) {
  const [uploadedDocs, setUploadedDocs] = useState<
    Partial<Record<JenisBerkas, UploadedDoc>>
  >({});
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<BiodataInput>({
    resolver: zodResolver(biodataSchema),
    defaultValues: {
      namaLengkap: "",
      namaPanggilan: "",
      nik: "",
      tempatLahir: "",
      tanggalLahir: "",
      jenisKelamin: "LAKI_LAKI",
      agama: "Kristen",
      anakKe: 1,
      alamat: "",
      namaAyah: "",
      pekerjaanAyah: "",
      namaIbu: "",
      pekerjaanIbu: "",
      noWhatsappOrtu: "",
      asalTk: "",
    },
  });

  const handleRemoveDoc = (jenis: JenisBerkas) => {
    setUploadedDocs((prev) => {
      const next = { ...prev };
      delete next[jenis];
      return next;
    });
  };

  const onSubmit = async (values: BiodataInput) => {
    setSubmitError(null);
    setUploadError(null);

    const missingRequired = REQUIRED_BERKAS_TYPES.filter(
      (reqType) => !uploadedDocs[reqType]
    );
    if (missingRequired.length > 0) {
      const missingLabels = DOKUMEN_SLOTS.filter((slot) =>
        missingRequired.includes(
          slot.jenis as (typeof REQUIRED_BERKAS_TYPES)[number]
        )
      )
        .map((slot) => slot.label)
        .join(", ");
      setSubmitError(
        `Harap unggah seluruh berkas wajib sebelum mengirim formulir: ${missingLabels}.`
      );
      return;
    }

    const berkasArray = Object.values(uploadedDocs).filter(
      (doc): doc is UploadedDoc => Boolean(doc)
    );

    const result = await submitPublicRegistrationAction({
      ...values,
      berkas: berkasArray,
    });

    if (!result.success || !result.data) {
      setSubmitError(result.message);
      return;
    }

    onSuccess(result.data);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
      {/* Bagian 1: Identitas Calon Siswa */}
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="mb-5 border-b border-slate-200 pb-3">
          <h2 className="text-base font-semibold text-blue-900">
            1. Identitas Calon Siswa
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Isi data sesuai dengan Akta Kelahiran dan Kartu Keluarga.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Nama Lengkap Siswa <span className="text-rose-600">*</span>
            </label>
            <Input
              {...form.register("namaLengkap")}
              placeholder="Sesuai Akta Kelahiran"
              className="border-slate-200 focus-visible:ring-blue-700"
            />
            {form.formState.errors.namaLengkap ? (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.namaLengkap.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Nama Panggilan
            </label>
            <Input
              {...form.register("namaPanggilan")}
              placeholder="Nama panggilan sehari-hari"
              className="border-slate-200 focus-visible:ring-blue-700"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              NIK Calon Siswa (16 Digit) <span className="text-rose-600">*</span>
            </label>
            <Input
              {...form.register("nik")}
              maxLength={16}
              placeholder="1871xxxxxxxxxxxx"
              className="border-slate-200 font-mono tabular-nums focus-visible:ring-blue-700"
            />
            {form.formState.errors.nik ? (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.nik.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Jenis Kelamin <span className="text-rose-600">*</span>
            </label>
            <select
              {...form.register("jenisKelamin")}
              className="flex h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              <option value="LAKI_LAKI">Laki-laki</option>
              <option value="PEREMPUAN">Perempuan</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Tempat Lahir <span className="text-rose-600">*</span>
            </label>
            <Input
              {...form.register("tempatLahir")}
              placeholder="Contoh: Bandar Lampung"
              className="border-slate-200 focus-visible:ring-blue-700"
            />
            {form.formState.errors.tempatLahir ? (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.tempatLahir.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Tanggal Lahir <span className="text-rose-600">*</span>
            </label>
            <Input
              type="date"
              {...form.register("tanggalLahir")}
              className="border-slate-200 tabular-nums focus-visible:ring-blue-700"
            />
            {form.formState.errors.tanggalLahir ? (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.tanggalLahir.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Agama <span className="text-rose-600">*</span>
            </label>
            <Input
              {...form.register("agama")}
              placeholder="Kristen"
              className="border-slate-200 focus-visible:ring-blue-700"
            />
            {form.formState.errors.agama ? (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.agama.message}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Anak Ke-
              </label>
              <Input
                type="number"
                min={1}
                {...form.register("anakKe", {
                  setValueAs: (val) =>
                    val === "" || Number.isNaN(Number(val))
                      ? undefined
                      : Number(val),
                })}
                className="border-slate-200 tabular-nums focus-visible:ring-blue-700"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Asal TK / PAUD
              </label>
              <Input
                {...form.register("asalTk")}
                placeholder="Opsional"
                className="border-slate-200 focus-visible:ring-blue-700"
              />
            </div>
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Alamat Tempat Tinggal Lengkap <span className="text-rose-600">*</span>
            </label>
            <Input
              {...form.register("alamat")}
              placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kota"
              className="border-slate-200 focus-visible:ring-blue-700"
            />
            {form.formState.errors.alamat ? (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.alamat.message}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {/* Bagian 2: Data Orang Tua & WhatsApp */}
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="mb-5 border-b border-slate-200 pb-3">
          <h2 className="text-base font-semibold text-blue-900">
            2. Data Orang Tua & Kontak WhatsApp
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Kode Pendaftaran, PIN 6 Digit, dan status verifikasi berkas akan
            dikirimkan otomatis ke nomor WhatsApp ini.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Nama Ayah <span className="text-rose-600">*</span>
            </label>
            <Input
              {...form.register("namaAyah")}
              placeholder="Nama lengkap ayah"
              className="border-slate-200 focus-visible:ring-blue-700"
            />
            {form.formState.errors.namaAyah ? (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.namaAyah.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Pekerjaan Ayah
            </label>
            <Input
              {...form.register("pekerjaanAyah")}
              placeholder="Contoh: Wiraswasta / Karyawan Swasta"
              className="border-slate-200 focus-visible:ring-blue-700"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Nama Ibu <span className="text-rose-600">*</span>
            </label>
            <Input
              {...form.register("namaIbu")}
              placeholder="Nama lengkap ibu"
              className="border-slate-200 focus-visible:ring-blue-700"
            />
            {form.formState.errors.namaIbu ? (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.namaIbu.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Pekerjaan Ibu
            </label>
            <Input
              {...form.register("pekerjaanIbu")}
              placeholder="Contoh: Ibu Rumah Tangga / Guru"
              className="border-slate-200 focus-visible:ring-blue-700"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Nomor WhatsApp Aktif Orang Tua{" "}
              <span className="text-rose-600">*</span>
            </label>
            <Input
              {...form.register("noWhatsappOrtu")}
              placeholder="0812xxxxxxxx"
              className="border-slate-200 font-mono tabular-nums focus-visible:ring-blue-700"
            />
            {form.formState.errors.noWhatsappOrtu ? (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.noWhatsappOrtu.message}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {/* Bagian 3: Unggah Berkas Wajib */}
      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="mb-5 border-b border-slate-200 pb-3">
          <h2 className="text-base font-semibold text-blue-900">
            3. Unggah Berkas Persyaratan
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Keempat berkas wajib (Akta Kelahiran, Kartu Keluarga, KTP Orang Tua,
            dan Pas Foto) harus diunggah sebelum formulir dikirim.
          </p>
        </div>

        {uploadError ? (
          <div className="mb-4 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
            <span>{uploadError}</span>
          </div>
        ) : null}

        <div className="grid gap-4 md:grid-cols-2">
          {DOKUMEN_SLOTS.map((slot) => {
            const uploaded = uploadedDocs[slot.jenis];
            return (
              <div
                key={slot.jenis}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50 p-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        {slot.label}{" "}
                        {slot.required ? (
                          <span className="text-rose-600">*</span>
                        ) : (
                          <span className="text-xs font-normal text-slate-500">
                            (Opsional)
                          </span>
                        )}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {slot.deskripsi}
                      </p>
                    </div>
                    {uploaded ? (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
                        <CheckCircle2 className="h-3 w-3" strokeWidth={1.75} />
                        Terunggah
                      </span>
                    ) : null}
                  </div>

                  {uploaded ? (
                    <div className="mt-3 rounded-md border border-slate-200 bg-white p-3">
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-800">
                        <FileCheck2
                          className="h-4 w-4 shrink-0 text-blue-700"
                          strokeWidth={1.75}
                        />
                        <span className="truncate">{uploaded.fileName}</span>
                      </div>
                      <div className="mt-2.5 flex items-center gap-2">
                        <DocumentPreviewButton
                          fileName={uploaded.fileName}
                          fileUrl={uploaded.fileUrl}
                          documentLabel={slot.label}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveDoc(slot.jenis)}
                          className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                        >
                          <Trash2 className="mr-1 h-3.5 w-3.5" strokeWidth={1.75} />
                          Hapus
                        </Button>
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="mt-4 border-t border-slate-200 pt-3">
                  <UploadButton<OurFileRouter, "berkasPendaftar">
                    endpoint="berkasPendaftar"
                    appearance={{
                      button:
                        "bg-blue-700 hover:bg-blue-800 text-white text-xs font-medium px-3 py-2 rounded-md w-full ut-uploading:bg-blue-400",
                      allowedContent: "text-[11px] text-slate-500 mt-1",
                    }}
                    content={{
                      button({ isUploading }) {
                        if (isUploading) return "Mengunggah...";
                        return uploaded ? "Ganti Berkas" : "Pilih & Unggah Berkas";
                      },
                    }}
                    onClientUploadComplete={(res) => {
                      const file = res?.[0];
                      if (!file) return;
                      setUploadError(null);
                      setUploadedDocs((prev) => ({
                        ...prev,
                        [slot.jenis]: {
                          jenisBerkas: slot.jenis,
                          fileName: file.name,
                          fileUrl: file.ufsUrl,
                        },
                      }));
                    }}
                    onUploadError={(err) => {
                      setUploadError(
                        `Gagal mengunggah ${slot.label}: ${err.message}`
                      );
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {submitError ? (
        <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
          <span>{submitError}</span>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white px-6 py-4">
        <p className="text-xs text-slate-500">
          Pastikan seluruh biodata dan 4 berkas wajib sudah benar sebelum
          mengirim pendaftaran.
        </p>
        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="bg-blue-900 px-6 text-white hover:bg-blue-800"
        >
          {form.formState.isSubmitting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" strokeWidth={1.75} />
          ) : (
            <Send className="mr-2 h-4 w-4" strokeWidth={1.75} />
          )}
          Kirim Formulir Pendaftaran
        </Button>
      </div>
    </form>
  );
}
