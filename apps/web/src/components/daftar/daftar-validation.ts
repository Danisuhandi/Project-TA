import { UPLOAD_FIELDS_META } from "./data/daftar-constants";
import type { DaftarFormData, StepNumber, UploadsMap } from "./types";

export function validateDaftarStep(
  targetStep: StepNumber,
  formData: DaftarFormData,
  uploads: UploadsMap
): Record<string, string> {
  const nextErrors: Record<string, string> = {};

  if (targetStep === 1) {
    if (!formData.jenisPendaftaran) {
      nextErrors.jenisPendaftaran = "Pilih jenis pendaftaran calon siswa.";
    }
    if (!formData.namaLengkap.trim()) {
      nextErrors.namaLengkap = "Nama lengkap calon siswa wajib diisi.";
    }
    if (!formData.namaPanggilan.trim()) {
      nextErrors.namaPanggilan = "Nama panggilan wajib diisi.";
    }
    if (!formData.jenisKelamin) {
      nextErrors.jenisKelamin = "Pilih jenis kelamin calon siswa.";
    }
    if (!formData.tempatLahir.trim()) {
      nextErrors.tempatLahir = "Tempat lahir wajib diisi.";
    }
    if (!formData.tanggalLahir) {
      nextErrors.tanggalLahir = "Tanggal lahir wajib diisi.";
    }
    if (!formData.agama) {
      nextErrors.agama = "Pilih agama calon siswa.";
    }
    if (!formData.alamatSiswa.trim()) {
      nextErrors.alamatSiswa = "Alamat lengkap siswa wajib diisi.";
    }
    if (!formData.sekolahAsal.trim()) {
      nextErrors.sekolahAsal =
        "Nama sekolah asal (TK/PAUD/SD sebelumnya) wajib diisi.";
    }
    if (!formData.alamatSekolahAsal.trim()) {
      nextErrors.alamatSekolahAsal = "Alamat sekolah asal wajib diisi.";
    }
  }

  if (targetStep === 2) {
    if (!formData.namaAyah.trim()) {
      nextErrors.namaAyah = "Nama lengkap ayah wajib diisi.";
    }
    if (!formData.pekerjaanAyah.trim()) {
      nextErrors.pekerjaanAyah = "Pekerjaan ayah wajib diisi.";
    }
    if (!formData.namaIbu.trim()) {
      nextErrors.namaIbu = "Nama lengkap ibu wajib diisi.";
    }
    if (!formData.pekerjaanIbu.trim()) {
      nextErrors.pekerjaanIbu = "Pekerjaan ibu wajib diisi.";
    }
    if (!formData.alamatOrangTua.trim()) {
      nextErrors.alamatOrangTua = "Alamat rumah orang tua wajib diisi.";
    }
    const digitsOnly = formData.noHpWhatsapp.replace(/[^0-9]/g, "");
    if (!digitsOnly) {
      nextErrors.noHpWhatsapp = "No. Handphone / WhatsApp aktif wajib diisi.";
    } else if (
      !(digitsOnly.startsWith("08") || digitsOnly.startsWith("628")) ||
      digitsOnly.length < 10 ||
      digitsOnly.length > 15
    ) {
      nextErrors.noHpWhatsapp =
        "Masukkan nomor WhatsApp yang valid (contoh: 0812xxxxxxxx).";
    }
    if (
      formData.emailOrangTua.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.emailOrangTua.trim())
    ) {
      nextErrors.emailOrangTua = "Format alamat email tidak valid.";
    }
  }

  if (targetStep === 3) {
    for (const field of UPLOAD_FIELDS_META) {
      if (field.required && !uploads[field.key]) {
        nextErrors[field.key] = `${field.label} wajib diunggah.`;
      }
    }
  }

  if (targetStep === 4 && !formData.setujuPernyataan) {
    nextErrors.setujuPernyataan =
      "Centang kotak pernyataan kebenaran data sebelum mengirim pendaftaran.";
  }

  return nextErrors;
}

export function buildRegistrationFormData(
  formData: DaftarFormData,
  uploads: UploadsMap
): FormData {
  const body = new FormData();
  body.append(
    "payload",
    JSON.stringify({
      ...formData,
      namaLengkap: formData.namaLengkap.trim(),
      namaPanggilan: formData.namaPanggilan.trim(),
      tempatLahir: formData.tempatLahir.trim(),
      alamatSiswa: formData.alamatSiswa.trim(),
      teleponSiswa: formData.teleponSiswa.trim(),
      sekolahAsal: formData.sekolahAsal.trim(),
      alamatSekolahAsal: formData.alamatSekolahAsal.trim(),
      namaAyah: formData.namaAyah.trim(),
      pekerjaanAyah: formData.pekerjaanAyah.trim(),
      namaIbu: formData.namaIbu.trim(),
      pekerjaanIbu: formData.pekerjaanIbu.trim(),
      alamatOrangTua: formData.alamatOrangTua.trim(),
      noHpWhatsapp: formData.noHpWhatsapp.trim(),
      emailOrangTua: formData.emailOrangTua.trim(),
    })
  );

  for (const field of UPLOAD_FIELDS_META) {
    const uploaded = uploads[field.key];
    if (uploaded?.file) {
      body.append(field.key, uploaded.file);
    }
  }

  return body;
}
