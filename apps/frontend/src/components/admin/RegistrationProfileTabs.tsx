"use client";

import type { AdminRegistrationDetail } from "@spmb/shared";

function InfoRow({
  label,
  value,
  spanFull = false,
}: {
  label: string;
  value?: string | null;
  spanFull?: boolean;
}) {
  if (!value?.trim()) return null;
  return (
    <div
      className={`rounded-xl bg-[#F5F7FB] px-3.5 py-2.5 ${
        spanFull ? "sm:col-span-2 lg:col-span-3" : ""
      }`}
    >
      <p className="text-[11px] font-medium text-slate-500">{label}</p>
      <p className="mt-0.5 text-xs font-semibold text-slate-900 sm:text-[13px]">
        {value.trim()}
      </p>
    </div>
  );
}

function combineTtl(place?: string | null, date?: string | null): string {
  const parts = [place?.trim(), date?.trim()].filter(Boolean);
  return parts.join(", ");
}

export function RegistrationStudentTab({
  detail,
}: {
  detail: AdminRegistrationDetail;
}) {
  const pasFoto = detail.adminDocuments.find(
    (doc) => doc.key === "pasFoto" && doc.signedUrl
  );

  return (
    <div className="space-y-4">
      {pasFoto?.signedUrl ? (
        <div className="flex items-center gap-4 rounded-xl bg-[#F5F7FB] p-3.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pasFoto.signedUrl}
            alt={`Pas foto ${detail.namaLengkap}`}
            className="h-20 w-16 shrink-0 rounded-lg bg-white object-cover"
          />
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-900">
              {detail.namaLengkap}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              {detail.jenisPendaftaran} • Daftar {detail.registrationDate}
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <InfoRow label="Jenis Pendaftaran" value={detail.jenisPendaftaran} />
        <InfoRow label="Nama Lengkap" value={detail.namaLengkap} />
        <InfoRow label="Nama Panggilan" value={detail.namaPanggilan} />
        <InfoRow label="Jenis Kelamin" value={detail.jenisKelamin} />
        <InfoRow
          label="Tempat, Tanggal Lahir"
          value={combineTtl(detail.tempatLahir, detail.tanggalLahir)}
        />
        <InfoRow label="Golongan Darah" value={detail.golonganDarah} />
        <InfoRow label="Agama" value={detail.agama} />
        <InfoRow label="Telepon Siswa" value={detail.teleponSiswa} />
        <InfoRow label="Sekolah Asal" value={detail.sekolahAsal} />
        <InfoRow label="Alamat Siswa" value={detail.alamatSiswa} spanFull />
        <InfoRow
          label="Alamat Sekolah Asal"
          value={detail.alamatSekolahAsal}
          spanFull
        />
        <InfoRow
          label="Program Minat"
          value={
            detail.programMinat.length > 0
              ? detail.programMinat.join(", ")
              : undefined
          }
          spanFull
        />
      </div>
    </div>
  );
}

export function RegistrationParentTab({
  detail,
}: {
  detail: AdminRegistrationDetail;
}) {
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
          Data Ayah
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <InfoRow label="Nama Ayah" value={detail.namaAyah} />
          <InfoRow
            label="TTL Ayah"
            value={combineTtl(detail.tempatLahirAyah, detail.tanggalLahirAyah)}
          />
          <InfoRow label="Pendidikan Ayah" value={detail.pendidikanAyah} />
          <InfoRow label="Pekerjaan Ayah" value={detail.pekerjaanAyah} />
          <InfoRow label="Kantor Ayah" value={detail.kantorAyah} />
        </div>
      </div>

      <div>
        <p className="mb-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
          Data Ibu
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <InfoRow label="Nama Ibu" value={detail.namaIbu} />
          <InfoRow
            label="TTL Ibu"
            value={combineTtl(detail.tempatLahirIbu, detail.tanggalLahirIbu)}
          />
          <InfoRow label="Pendidikan Ibu" value={detail.pendidikanIbu} />
          <InfoRow label="Pekerjaan Ibu" value={detail.pekerjaanIbu} />
          <InfoRow label="Kantor Ibu" value={detail.kantorIbu} />
        </div>
      </div>

      <div>
        <p className="mb-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
          Kontak &amp; Alamat
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <InfoRow label="WhatsApp Aktif" value={detail.noHpWhatsapp} />
          <InfoRow label="Telepon Rumah" value={detail.teleponRumah} />
          <InfoRow label="Email Orang Tua" value={detail.emailOrangTua} />
          <InfoRow
            label="Alamat Orang Tua"
            value={detail.alamatOrangTua}
            spanFull
          />
        </div>
      </div>
    </div>
  );
}
