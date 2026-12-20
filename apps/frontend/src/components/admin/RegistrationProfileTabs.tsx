"use client";

import type { AdminRegistrationDetail } from "@spmb/shared";

function InfoRow({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="rounded-xl bg-[#F5F7FB] px-3.5 py-2.5">
      <p className="text-[11px] font-medium text-slate-500">{label}</p>
      <p className="mt-0.5 text-xs font-semibold text-slate-900 sm:text-[13px]">
        {value?.trim() ? value : "-"}
      </p>
    </div>
  );
}

export function RegistrationStudentTab({
  detail,
}: {
  detail: AdminRegistrationDetail;
}) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <InfoRow label="Jenis Pendaftaran" value={detail.jenisPendaftaran} />
      <InfoRow label="Nama Lengkap" value={detail.namaLengkap} />
      <InfoRow label="Nama Panggilan" value={detail.namaPanggilan} />
      <InfoRow label="Jenis Kelamin" value={detail.jenisKelamin} />
      <InfoRow
        label="Tempat, Tanggal Lahir"
        value={`${detail.tempatLahir ?? "-"}, ${detail.tanggalLahir ?? "-"}`}
      />
      <InfoRow label="Golongan Darah" value={detail.golonganDarah} />
      <InfoRow label="Agama" value={detail.agama} />
      <InfoRow label="Telepon Siswa" value={detail.teleponSiswa} />
      <InfoRow label="Sekolah Asal" value={detail.sekolahAsal} />
      <div className="sm:col-span-2 lg:col-span-3">
        <InfoRow label="Alamat Siswa" value={detail.alamatSiswa} />
      </div>
      <div className="sm:col-span-2 lg:col-span-3">
        <InfoRow
          label="Alamat Sekolah Asal"
          value={detail.alamatSekolahAsal}
        />
      </div>
      <div className="sm:col-span-2 lg:col-span-3">
        <InfoRow
          label="Program Minat"
          value={
            detail.programMinat.length > 0
              ? detail.programMinat.join(", ")
              : "Belum memilih"
          }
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
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <InfoRow label="Nama Ayah" value={detail.namaAyah} />
      <InfoRow
        label="TTL Ayah"
        value={`${detail.tempatLahirAyah || "-"}, ${detail.tanggalLahirAyah || "-"}`}
      />
      <InfoRow label="Pendidikan Ayah" value={detail.pendidikanAyah} />
      <InfoRow label="Pekerjaan Ayah" value={detail.pekerjaanAyah} />
      <InfoRow label="Kantor Ayah" value={detail.kantorAyah} />
      <InfoRow label="Nama Ibu" value={detail.namaIbu} />
      <InfoRow
        label="TTL Ibu"
        value={`${detail.tempatLahirIbu || "-"}, ${detail.tanggalLahirIbu || "-"}`}
      />
      <InfoRow label="Pendidikan Ibu" value={detail.pendidikanIbu} />
      <InfoRow label="Pekerjaan Ibu" value={detail.pekerjaanIbu} />
      <InfoRow label="Kantor Ibu" value={detail.kantorIbu} />
      <InfoRow label="WhatsApp Aktif" value={detail.noHpWhatsapp} />
      <InfoRow label="Telepon Rumah" value={detail.teleponRumah} />
      <InfoRow label="Email Orang Tua" value={detail.emailOrangTua} />
      <div className="sm:col-span-2 lg:col-span-3">
        <InfoRow label="Alamat Orang Tua" value={detail.alamatOrangTua} />
      </div>
    </div>
  );
}
