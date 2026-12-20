"use client";

import { User } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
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
                        ? "border-[#1A235C] bg-blue-50/50 ring-2 ring-[#1A235C]/10"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="jenisPendaftaran"
                      value={option}
                      checked={selected}
                      onChange={() => updateField("jenisPendaftaran", option)}
                      className="h-4 w-4 accent-[#1A235C]"
                    />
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
                    ? "border-[#1A235C] bg-blue-50/50 text-[#1A235C]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                <input
                  type="radio"
                  name="jenisKelamin"
                  value={gender}
                  checked={formData.jenisKelamin === gender}
                  onChange={() => updateField("jenisKelamin", gender)}
                  className="h-4 w-4 accent-[#1A235C]"
                />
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
            <select
              id="golonganDarah"
              value={formData.golonganDarah}
              onChange={(e) => updateField("golonganDarah", e.target.value)}
              className={INPUT_BASE_CLASS}
            >
              {BLOOD_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <FieldLabel htmlFor="agama" label="Agama" required />
            <select
              id="agama"
              value={formData.agama}
              onChange={(e) => updateField("agama", e.target.value)}
              className={errors.agama ? INPUT_ERROR_CLASS : INPUT_BASE_CLASS}
            >
              <option value="">-- Pilih Agama --</option>
              {RELIGION_OPTIONS.map((religion) => (
                <option key={religion} value={religion}>
                  {religion}
                </option>
              ))}
            </select>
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
