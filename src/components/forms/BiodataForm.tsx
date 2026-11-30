"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save } from "lucide-react";
import type { Pendaftaran } from "@prisma/client";
import { upsertBiodataAction } from "@/actions/pendaftaran";
import { biodataSchema, type BiodataInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface BiodataFormProps {
  initialData?: Pendaftaran | null;
}

export function BiodataForm({ initialData }: BiodataFormProps) {
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const form = useForm<BiodataInput>({
    resolver: zodResolver(biodataSchema),
    defaultValues: {
      namaLengkap: initialData?.namaLengkap ?? "",
      namaPanggilan: initialData?.namaPanggilan ?? "",
      nik: initialData?.nik ?? "",
      tempatLahir: initialData?.tempatLahir ?? "",
      tanggalLahir: initialData?.tanggalLahir
        ? new Date(initialData.tanggalLahir).toISOString().split("T")[0]
        : "",
      jenisKelamin: initialData?.jenisKelamin ?? "LAKI_LAKI",
      agama: initialData?.agama ?? "Kristen",
      anakKe: initialData?.anakKe ?? 1,
      alamat: initialData?.alamat ?? "",
      namaAyah: initialData?.namaAyah ?? "",
      pekerjaanAyah: initialData?.pekerjaanAyah ?? "",
      namaIbu: initialData?.namaIbu ?? "",
      pekerjaanIbu: initialData?.pekerjaanIbu ?? "",
      noWhatsappOrtu: initialData?.noWhatsappOrtu ?? "",
      asalTk: initialData?.asalTk ?? "",
    },
  });

  const onSubmit = async (values: BiodataInput) => {
    setFeedback(null);
    const result = await upsertBiodataAction(values);
    setFeedback({
      type: result.success ? "success" : "error",
      text: result.message,
    });
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-6 rounded-2xl border border-sky-100 bg-white p-6 shadow-xs"
    >
      {feedback ? (
        <div
          className={`rounded-xl border px-4 py-3 text-sm ${
            feedback.type === "error"
              ? "border-rose-200 bg-rose-50 text-rose-700"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {feedback.text}
        </div>
      ) : null}

      <div>
        <h3 className="mb-4 border-b border-sky-100 pb-2 text-base font-semibold text-blue-700">
          Data Identitas Calon Siswa
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Nama Lengkap Siswa *
            </label>
            <Input
              {...form.register("namaLengkap")}
              placeholder="Sesuai Akta Kelahiran"
              className="border-sky-200"
            />
            {form.formState.errors.namaLengkap ? (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.namaLengkap.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Nama Panggilan
            </label>
            <Input
              {...form.register("namaPanggilan")}
              placeholder="Nama panggilan sehari-hari"
              className="border-sky-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              NIK (16 Digit) *
            </label>
            <Input
              {...form.register("nik")}
              placeholder="317xxxxxxxxxxxxx"
              className="border-sky-200"
            />
            {form.formState.errors.nik ? (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.nik.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Jenis Kelamin *
            </label>
            <select
              {...form.register("jenisKelamin")}
              className="flex h-9 w-full rounded-md border border-sky-200 bg-white px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <option value="LAKI_LAKI">Laki-laki</option>
              <option value="PEREMPUAN">Perempuan</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Tempat Lahir *
            </label>
            <Input
              {...form.register("tempatLahir")}
              placeholder="Contoh: Jakarta"
              className="border-sky-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Tanggal Lahir *
            </label>
            <Input
              type="date"
              {...form.register("tanggalLahir")}
              className="border-sky-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Agama *
            </label>
            <Input
              {...form.register("agama")}
              placeholder="Kristen"
              className="border-sky-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Asal TK / PAUD
            </label>
            <Input
              {...form.register("asalTk")}
              placeholder="Contoh: TK My Dolphin"
              className="border-sky-200"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Alamat Lengkap *
            </label>
            <Input
              {...form.register("alamat")}
              placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota"
              className="border-sky-200"
            />
            {form.formState.errors.alamat ? (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.alamat.message}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4 border-b border-sky-100 pb-2 text-base font-semibold text-blue-700">
          Data Orang Tua / Wali Murid
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Nama Ayah *
            </label>
            <Input
              {...form.register("namaAyah")}
              className="border-sky-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Pekerjaan Ayah
            </label>
            <Input
              {...form.register("pekerjaanAyah")}
              className="border-sky-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Nama Ibu *
            </label>
            <Input
              {...form.register("namaIbu")}
              className="border-sky-200"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Pekerjaan Ibu
            </label>
            <Input
              {...form.register("pekerjaanIbu")}
              className="border-sky-200"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-1 block text-sm font-medium text-slate-700">
              Nomor WhatsApp Aktif Orang Tua *
            </label>
            <Input
              {...form.register("noWhatsappOrtu")}
              placeholder="081234567890"
              className="border-sky-200"
            />
            {form.formState.errors.noWhatsappOrtu ? (
              <p className="mt-1 text-xs text-rose-600">
                {form.formState.errors.noWhatsappOrtu.message}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          {form.formState.isSubmitting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}
          Simpan Biodata
        </Button>
      </div>
    </form>
  );
}
