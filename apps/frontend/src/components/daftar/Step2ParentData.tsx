"use client";

import { Users } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { EDUCATION_OPTIONS } from "./data/daftar-constants";
import {
  FieldError,
  FieldLabel,
  INPUT_BASE_CLASS,
  INPUT_ERROR_CLASS,
} from "./DaftarFormField";
import type { DaftarFormData } from "./types";

interface Step2ParentDataProps {
  formData: DaftarFormData;
  errors: Record<string, string>;
  updateField: <K extends keyof DaftarFormData>(
    key: K,
    value: DaftarFormData[K]
  ) => void;
  onSameAddressToggle: (checked: boolean) => void;
  onManualParentAddressChange: (value: string) => void;
}

function ParentSubform({
  badge,
  role,
  formData,
  errors,
  updateField,
}: {
  badge: string;
  role: "Ayah" | "Ibu";
  formData: DaftarFormData;
  errors: Record<string, string>;
  updateField: Step2ParentDataProps["updateField"];
}) {
  const isFather = role === "Ayah";
  const namaKey = isFather ? "namaAyah" : "namaIbu";
  const tempatKey = isFather ? "tempatLahirAyah" : "tempatLahirIbu";
  const tanggalKey = isFather ? "tanggalLahirAyah" : "tanggalLahirIbu";
  const pendidikanKey = isFather ? "pendidikanAyah" : "pendidikanIbu";
  const pekerjaanKey = isFather ? "pekerjaanAyah" : "pekerjaanIbu";
  const kantorKey = isFather ? "kantorAyah" : "kantorIbu";

  return (
    <div className={isFather ? "" : "border-t border-slate-100 pt-5"}>
      <h3 className="inline-flex rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-[#1A235C]">
        {badge}
      </h3>

      <div className="mt-4 space-y-4">
        <div>
          <FieldLabel htmlFor={namaKey} label={`Nama Lengkap ${role}`} required />
          <input
            id={namaKey}
            type="text"
            value={formData[namaKey]}
            onChange={(e) => updateField(namaKey, e.target.value)}
            placeholder={`Nama lengkap ${role.toLowerCase()} sesuai KTP`}
            className={errors[namaKey] ? INPUT_ERROR_CLASS : INPUT_BASE_CLASS}
          />
          <FieldError message={errors[namaKey]} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor={tempatKey} label={`Tempat Lahir ${role}`} />
            <input
              id={tempatKey}
              type="text"
              value={formData[tempatKey]}
              onChange={(e) => updateField(tempatKey, e.target.value)}
              placeholder={`Kota kelahiran ${role.toLowerCase()}`}
              className={INPUT_BASE_CLASS}
            />
          </div>

          <div>
            <FieldLabel htmlFor={tanggalKey} label={`Tanggal Lahir ${role}`} />
            <input
              id={tanggalKey}
              type="date"
              value={formData[tanggalKey]}
              onChange={(e) => updateField(tanggalKey, e.target.value)}
              className={INPUT_BASE_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel
              htmlFor={pendidikanKey}
              label={`Pendidikan Terakhir ${role}`}
            />
            <select
              id={pendidikanKey}
              value={formData[pendidikanKey]}
              onChange={(e) => updateField(pendidikanKey, e.target.value)}
              className={INPUT_BASE_CLASS}
            >
              <option value="">-- Pilih Pendidikan --</option>
              {EDUCATION_OPTIONS.map((edu) => (
                <option key={edu} value={edu}>
                  {edu}
                </option>
              ))}
            </select>
          </div>

          <div>
            <FieldLabel
              htmlFor={pekerjaanKey}
              label={`Pekerjaan ${role}`}
              required
            />
            <input
              id={pekerjaanKey}
              type="text"
              value={formData[pekerjaanKey]}
              onChange={(e) => updateField(pekerjaanKey, e.target.value)}
              placeholder={
                isFather
                  ? "Contoh: Wiraswasta / Karyawan Swasta / PNS"
                  : "Contoh: Ibu Rumah Tangga / Guru / Wiraswasta"
              }
              className={
                errors[pekerjaanKey] ? INPUT_ERROR_CLASS : INPUT_BASE_CLASS
              }
            />
            <FieldError message={errors[pekerjaanKey]} />
          </div>
        </div>

        <div>
          <FieldLabel
            htmlFor={kantorKey}
            label={`Nama & Alamat Kantor ${role} (Opsional)`}
          />
          <input
            id={kantorKey}
            type="text"
            value={formData[kantorKey]}
            onChange={(e) => updateField(kantorKey, e.target.value)}
            placeholder="Nama instansi/perusahaan dan alamat singkat"
            className={INPUT_BASE_CLASS}
          />
        </div>
      </div>
    </div>
  );
}

export function Step2ParentData({
  formData,
  errors,
  updateField,
  onSameAddressToggle,
  onManualParentAddressChange,
}: Step2ParentDataProps) {
  return (
    <div>
      <SectionHeading
        icon={Users}
        title="2. Data Orang Tua / Wali Siswa"
        subtitle="Lengkapi data ayah, ibu, serta nomor WhatsApp aktif untuk notifikasi otomatis."
        bordered
      />

      <div className="mt-6 space-y-6">
        <ParentSubform
          badge="A. Data Ayah"
          role="Ayah"
          formData={formData}
          errors={errors}
          updateField={updateField}
        />
        <ParentSubform
          badge="B. Data Ibu"
          role="Ibu"
          formData={formData}
          errors={errors}
          updateField={updateField}
        />

        <div className="border-t border-slate-100 pt-5">
          <h3 className="inline-flex rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
            C. Alamat &amp; Kontak Orang Tua (Notifikasi Otomatis)
          </h3>

          <div className="mt-4 space-y-4">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-700 sm:text-sm">
              <input
                type="checkbox"
                checked={formData.samaDenganAlamatSiswa}
                onChange={(e) => onSameAddressToggle(e.target.checked)}
                className="h-4 w-4 rounded accent-[#1A235C]"
              />
              <span>Alamat rumah sama dengan alamat siswa</span>
            </label>

            <div>
              <FieldLabel
                htmlFor="alamatOrangTua"
                label="Alamat Rumah Orang Tua"
                required
              />
              <textarea
                id="alamatOrangTua"
                rows={2}
                value={formData.alamatOrangTua}
                onChange={(e) => onManualParentAddressChange(e.target.value)}
                placeholder="Alamat rumah orang tua / wali"
                className={
                  errors.alamatOrangTua ? INPUT_ERROR_CLASS : INPUT_BASE_CLASS
                }
              />
              <FieldError message={errors.alamatOrangTua} />
            </div>

            <div>
              <FieldLabel
                htmlFor="noHpWhatsapp"
                label="No. Handphone / WhatsApp Aktif (Untuk Notifikasi Otomatis)"
                required
              />
              <input
                id="noHpWhatsapp"
                type="tel"
                value={formData.noHpWhatsapp}
                onChange={(e) => updateField("noHpWhatsapp", e.target.value)}
                placeholder="Contoh: 0812xxxxxxxx"
                className={
                  errors.noHpWhatsapp ? INPUT_ERROR_CLASS : INPUT_BASE_CLASS
                }
              />
              <FieldError message={errors.noHpWhatsapp} />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <FieldLabel
                  htmlFor="teleponRumah"
                  label="Telepon Rumah (Opsional)"
                />
                <input
                  id="teleponRumah"
                  type="tel"
                  value={formData.teleponRumah}
                  onChange={(e) => updateField("teleponRumah", e.target.value)}
                  placeholder="Contoh: (0721) 31xxx"
                  className={INPUT_BASE_CLASS}
                />
              </div>

              <div>
                <FieldLabel
                  htmlFor="emailOrangTua"
                  label="Alamat Email Aktif (Opsional)"
                />
                <input
                  id="emailOrangTua"
                  type="email"
                  value={formData.emailOrangTua}
                  onChange={(e) => updateField("emailOrangTua", e.target.value)}
                  placeholder="Untuk salinan bukti pendaftaran"
                  className={
                    errors.emailOrangTua ? INPUT_ERROR_CLASS : INPUT_BASE_CLASS
                  }
                />
                <FieldError message={errors.emailOrangTua} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
