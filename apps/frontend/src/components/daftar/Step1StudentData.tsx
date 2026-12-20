"use client";

import { User } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { BLOOD_TYPES, RELIGION_OPTIONS } from "./data/daftar-constants";
import {
  FieldError,
  FieldLabel,
  INPUT_BASE_CLASS,
  INPUT_ERROR_CLASS,
} from "./DaftarFormField";
import { Step1SchoolInterestFields } from "./Step1SchoolInterestFields";
import type { DaftarFormData } from "./types";

interface Step1StudentDataProps {
  formData: DaftarFormData;
  errors: Record<string, string>;
  updateField: <K extends keyof DaftarFormData>(
    key: K,
    value: DaftarFormData[K]
  ) => void;
  toggleProgramMinat: (program: string) => void;
}

export function Step1StudentData({
  formData,
  errors,
  updateField,
  toggleProgramMinat,
}: Step1StudentDataProps) {
  return (
    <div>
      <SectionHeading
        icon={User}
        title="1. Data Calon Siswa"
        subtitle="Isi biodata calon peserta didik sesuai Akta Kelahiran dan Kartu Keluarga."
        bordered
      />

      <div className="mt-6 space-y-5">
        <div>
          <FieldLabel label="Jenis Pendaftaran" required />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(["Siswa Baru (Kelas I SD)", "Siswa Pindahan"] as const).map(
              (option) => {
                const selected = formData.jenisPendaftaran === option;
                return (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 transition-all ${
                      selected
                        ? "border-[#003696] bg-blue-50/50 ring-2 ring-[#003696]/10"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="jenisPendaftaran"
                      value={option}
                      checked={selected}
                      onChange={() => updateField("jenisPendaftaran", option)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                        selected
                          ? "border-[#003696] bg-[#003696]"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full bg-white transition-transform ${
                          selected ? "scale-100" : "scale-0"
                        }`}
                      />
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {option}
                    </span>
                  </label>
                );
              }
            )}
          </div>
          <FieldError message={errors.jenisPendaftaran} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel
              htmlFor="namaLengkap"
              label="Nama Lengkap Calon Siswa"
              required
            />
            <input
              id="namaLengkap"
              type="text"
              value={formData.namaLengkap}
              onChange={(e) => updateField("namaLengkap", e.target.value)}
              placeholder="Sesuai Akta Kelahiran"
              className={
                errors.namaLengkap ? INPUT_ERROR_CLASS : INPUT_BASE_CLASS
              }
            />
            <FieldError message={errors.namaLengkap} />
          </div>

          <div>
            <FieldLabel
              htmlFor="namaPanggilan"
              label="Nama Panggilan"
              required
            />
            <input
              id="namaPanggilan"
              type="text"
              value={formData.namaPanggilan}
              onChange={(e) => updateField("namaPanggilan", e.target.value)}
              placeholder="Nama panggilan sehari-hari"
              className={
                errors.namaPanggilan ? INPUT_ERROR_CLASS : INPUT_BASE_CLASS
              }
            />
            <FieldError message={errors.namaPanggilan} />
          </div>
        </div>

        <div>
          <FieldLabel label="Jenis Kelamin" required />
          <div className="flex flex-wrap items-center gap-4">
            {(["Laki-laki", "Perempuan"] as const).map((gender) => (
              <label
                key={gender}
                className={`inline-flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  formData.jenisKelamin === gender
                    ? "border-[#003696] bg-blue-50/50 text-[#003696]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  name="jenisKelamin"
                  value={gender}
                  checked={formData.jenisKelamin === gender}
                  onChange={() => updateField("jenisKelamin", gender)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                    formData.jenisKelamin === gender
                      ? "border-[#003696] bg-[#003696]"
                      : "border-slate-300 bg-white"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full bg-white transition-transform ${
                      formData.jenisKelamin === gender ? "scale-100" : "scale-0"
                    }`}
                  />
                </span>
                <span>{gender}</span>
              </label>
            ))}
          </div>
          <FieldError message={errors.jenisKelamin} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="tempatLahir" label="Tempat Lahir" required />
            <input
              id="tempatLahir"
              type="text"
              value={formData.tempatLahir}
              onChange={(e) => updateField("tempatLahir", e.target.value)}
              placeholder="Contoh: Bandar Lampung"
              className={
                errors.tempatLahir ? INPUT_ERROR_CLASS : INPUT_BASE_CLASS
              }
            />
            <FieldError message={errors.tempatLahir} />
          </div>

          <div>
            <FieldLabel htmlFor="tanggalLahir" label="Tanggal Lahir" required />
            <input
              id="tanggalLahir"
              type="date"
              value={formData.tanggalLahir}
              onChange={(e) => updateField("tanggalLahir", e.target.value)}
              className={
                errors.tanggalLahir ? INPUT_ERROR_CLASS : INPUT_BASE_CLASS
              }
            />
            <FieldError message={errors.tanggalLahir} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="golonganDarah" label="Golongan Darah" />
            <CustomSelect
              id="golonganDarah"
              size="lg"
              ariaLabel="Golongan Darah"
              value={formData.golonganDarah}
              onChange={(val) => updateField("golonganDarah", val)}
              options={BLOOD_TYPES.map((type) => ({
                value: type,
                label: type,
              }))}
            />
          </div>

          <div>
            <FieldLabel htmlFor="agama" label="Agama" required />
            <CustomSelect
              id="agama"
              size="lg"
              ariaLabel="Agama"
              placeholder="Pilih Agama"
              invalid={Boolean(errors.agama)}
              value={formData.agama}
              onChange={(val) => updateField("agama", val)}
              options={RELIGION_OPTIONS.map((religion) => ({
                value: religion,
                label: religion,
              }))}
            />
            <FieldError message={errors.agama} />
          </div>
        </div>

        <div>
          <FieldLabel
            htmlFor="alamatSiswa"
            label="Alamat Lengkap Siswa"
            required
          />
          <textarea
            id="alamatSiswa"
            rows={2}
            value={formData.alamatSiswa}
            onChange={(e) => updateField("alamatSiswa", e.target.value)}
            placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kota"
            className={
              errors.alamatSiswa ? INPUT_ERROR_CLASS : INPUT_BASE_CLASS
            }
          />
          <FieldError message={errors.alamatSiswa} />
        </div>

        <Step1SchoolInterestFields
          formData={formData}
          errors={errors}
          updateField={updateField}
          toggleProgramMinat={toggleProgramMinat}
        />
      </div>
    </div>
  );
}
