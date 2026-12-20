"use client";

import { PROGRAM_MINAT_OPTIONS } from "./data/daftar-constants";
import {
  FieldError,
  FieldLabel,
  INPUT_BASE_CLASS,
  INPUT_ERROR_CLASS,
} from "./DaftarFormField";
import type { DaftarFormData } from "./types";

interface Step1SchoolInterestFieldsProps {
  formData: DaftarFormData;
  errors: Record<string, string>;
  updateField: <K extends keyof DaftarFormData>(
    key: K,
    value: DaftarFormData[K]
  ) => void;
  toggleProgramMinat: (program: string) => void;
}

export function Step1SchoolInterestFields({
  formData,
  errors,
  updateField,
  toggleProgramMinat,
}: Step1SchoolInterestFieldsProps) {
  return (
    <>
      <div>
        <FieldLabel
          htmlFor="teleponSiswa"
          label="Nomor Telepon Rumah / Siswa (Opsional)"
        />
        <input
          id="teleponSiswa"
          type="tel"
          value={formData.teleponSiswa}
          onChange={(e) => updateField("teleponSiswa", e.target.value)}
          placeholder="Contoh: 0721-xxxxx atau 0812xxxxxxxx"
          className={INPUT_BASE_CLASS}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <FieldLabel
            htmlFor="sekolahAsal"
            label="Nama Sekolah Asal (TK / PAUD / SD Sebelumnya)"
            required
          />
          <input
            id="sekolahAsal"
            type="text"
            value={formData.sekolahAsal}
            onChange={(e) => updateField("sekolahAsal", e.target.value)}
            placeholder="Contoh: TK My Dolphin Bandar Lampung"
            className={
              errors.sekolahAsal ? INPUT_ERROR_CLASS : INPUT_BASE_CLASS
            }
          />
          <FieldError message={errors.sekolahAsal} />
        </div>

        <div>
          <FieldLabel
            htmlFor="alamatSekolahAsal"
            label="Alamat Sekolah Asal"
            required
          />
          <input
            id="alamatSekolahAsal"
            type="text"
            value={formData.alamatSekolahAsal}
            onChange={(e) => updateField("alamatSekolahAsal", e.target.value)}
            placeholder="Alamat / kecamatan sekolah asal"
            className={
              errors.alamatSekolahAsal ? INPUT_ERROR_CLASS : INPUT_BASE_CLASS
            }
          />
          <FieldError message={errors.alamatSekolahAsal} />
        </div>
      </div>

      <div className="border-t border-slate-100 pt-2">
        <FieldLabel label="Program Minat / Kelas Tambahan (Opsional)" />
        <div className="flex flex-wrap gap-3">
          {PROGRAM_MINAT_OPTIONS.map((program) => {
            const checked = formData.programMinat.includes(program);
            return (
              <label
                key={program}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                  checked
                    ? "border-[#1A235C] bg-blue-50/60 text-[#1A235C]"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleProgramMinat(program)}
                  className="h-4 w-4 rounded accent-[#1A235C]"
                />
                <span>{program}</span>
              </label>
            );
          })}
        </div>
      </div>
    </>
  );
}
