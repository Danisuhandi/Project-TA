"use client";

import { AlertCircle, CheckCircle2, FileCheck2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { formatInputDate, UPLOAD_FIELDS_META } from "./data/daftar-constants";
import { FieldError } from "./DaftarFormField";
import type { DaftarFormData, StepNumber, UploadsMap } from "./types";

interface Step4ReviewSubmitProps {
  formData: DaftarFormData;
  uploads: UploadsMap;
  errors: Record<string, string>;
  submitError: string | null;
  onJumpToStep: (target: StepNumber) => void;
  onToggleAgreement: (checked: boolean) => void;
}

export function Step4ReviewSubmit({
  formData,
  uploads,
  errors,
  submitError,
  onJumpToStep,
  onToggleAgreement,
}: Step4ReviewSubmitProps) {
  return (
    <div>
      <SectionHeading
        icon={FileCheck2}
        title="4. Review Data & Pernyataan"
        subtitle="Periksa kembali seluruh data sebelum mengirimkan formulir pendaftaran."
        bordered
      />

      <div className="mt-6 space-y-4">
        <div className="rounded-2xl border border-slate-200/85 bg-slate-50/60 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
            <h3 className="text-xs font-extrabold text-[#003696] sm:text-sm">
              1. Data Calon Siswa
            </h3>
            <button
              type="button"
              onClick={() => onJumpToStep(1)}
              className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-[#003696] transition hover:bg-blue-50"
            >
              Ubah
            </button>
          </div>

          <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Jenis Pendaftaran</dt>
              <dd className="font-bold text-slate-900">
                {formData.jenisPendaftaran}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Nama Lengkap / Panggilan</dt>
              <dd className="font-bold text-slate-900">
                {formData.namaLengkap} ({formData.namaPanggilan})
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Jenis Kelamin / Agama</dt>
              <dd className="font-semibold text-slate-800">
                {formData.jenisKelamin}, {formData.agama}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Tempat, Tanggal Lahir</dt>
              <dd className="font-semibold text-slate-800">
                {formData.tempatLahir}, {formatInputDate(formData.tanggalLahir)}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Golongan Darah</dt>
              <dd className="font-semibold text-slate-800">
                {formData.golonganDarah}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Sekolah Asal</dt>
              <dd className="font-semibold text-slate-800">
                {formData.sekolahAsal} ({formData.alamatSekolahAsal})
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-slate-500">Alamat Siswa</dt>
              <dd className="font-semibold text-slate-800">
                {formData.alamatSiswa}
              </dd>
            </div>
            {formData.programMinat.length > 0 ? (
              <div className="sm:col-span-2">
                <dt className="text-slate-500">
                  Program Minat / Kelas Tambahan
                </dt>
                <dd className="font-semibold text-[#003696]">
                  {formData.programMinat.join(", ")}
                </dd>
              </div>
            ) : null}
          </dl>
        </div>

        <div className="rounded-2xl border border-slate-200/85 bg-slate-50/60 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
            <h3 className="text-xs font-extrabold text-[#003696] sm:text-sm">
              2. Data Orang Tua / Wali
            </h3>
            <button
              type="button"
              onClick={() => onJumpToStep(2)}
              className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-[#003696] transition hover:bg-blue-50"
            >
              Ubah
            </button>
          </div>

          <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Nama Ayah</dt>
              <dd className="font-bold text-slate-900">{formData.namaAyah}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Pekerjaan / Pendidikan Ayah</dt>
              <dd className="font-semibold text-slate-800">
                {formData.pekerjaanAyah}
                {formData.pendidikanAyah ? ` (${formData.pendidikanAyah})` : ""}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Nama Ibu</dt>
              <dd className="font-bold text-slate-900">{formData.namaIbu}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Pekerjaan / Pendidikan Ibu</dt>
              <dd className="font-semibold text-slate-800">
                {formData.pekerjaanIbu}
                {formData.pendidikanIbu ? ` (${formData.pendidikanIbu})` : ""}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">WhatsApp Aktif</dt>
              <dd className="font-bold text-emerald-700 tabular-nums">
                {formData.noHpWhatsapp}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Email</dt>
              <dd className="font-semibold text-slate-800">
                {formData.emailOrangTua || "-"}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-slate-500">Alamat Orang Tua</dt>
              <dd className="font-semibold text-slate-800">
                {formData.alamatOrangTua}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-slate-200/85 bg-slate-50/60 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
            <h3 className="text-xs font-extrabold text-[#003696] sm:text-sm">
              3. Berkas Persyaratan Terunggah
            </h3>
            <button
              type="button"
              onClick={() => onJumpToStep(3)}
              className="cursor-pointer rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-[#003696] transition hover:bg-blue-50"
            >
              Ubah
            </button>
          </div>

          <ul className="mt-3 space-y-2 text-xs">
            {UPLOAD_FIELDS_META.map((field) => {
              const uploaded = uploads[field.key];
              return (
                <li
                  key={field.key}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="text-slate-600">{field.label}</span>
                  {uploaded ? (
                    <span className="inline-flex max-w-[55%] items-center gap-1.5 truncate font-semibold text-emerald-700">
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0"
                        strokeWidth={1.75}
                      />
                      <span className="truncate">{uploaded.name}</span>
                    </span>
                  ) : (
                    <span className="text-slate-400">
                      Tidak dilampirkan (Opsional)
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div
          className={`rounded-2xl border p-4 sm:p-5 ${
            errors.setujuPernyataan
              ? "border-rose-300 bg-rose-50/40"
              : "border-blue-200/80 bg-[#F4F8FF]"
          }`}
        >
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={formData.setujuPernyataan}
              onChange={(e) => onToggleAgreement(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[#003696]"
            />
            <span className="text-xs leading-relaxed font-medium text-slate-700 sm:text-[13px]">
              Dengan mengirimkan formulir ini, saya selaku orang tua/wali murid
              menyatakan bahwa seluruh informasi yang saya tulis di formulir ini
              adalah benar dan bersedia mengikuti semua peraturan yang ada di SD
              Swasta My Dolphin Christian School.
            </span>
          </label>
          <FieldError message={errors.setujuPernyataan} />
        </div>

        {submitError ? (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              strokeWidth={1.75}
            />
            <span>{submitError}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
