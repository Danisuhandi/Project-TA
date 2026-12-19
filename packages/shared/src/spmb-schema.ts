import { z } from "zod";

export const registrationPayloadSchema = z.object({
  jenisPendaftaran: z.string().trim().min(1, "Jenis pendaftaran wajib diisi."),
  namaLengkap: z.string().trim().min(1, "Nama lengkap calon siswa wajib diisi."),
  namaPanggilan: z.string().trim().min(1, "Nama panggilan wajib diisi."),
  jenisKelamin: z.enum(["Laki-laki", "Perempuan"]),
  tempatLahir: z.string().trim().min(1, "Tempat lahir wajib diisi."),
  tanggalLahir: z.string().trim().min(1, "Tanggal lahir wajib diisi."),
  golonganDarah: z.string().trim().default("Belum Diketahui"),
  agama: z.string().trim().min(1, "Agama calon siswa wajib diisi."),
  alamatSiswa: z.string().trim().min(1, "Alamat siswa wajib diisi."),
  teleponSiswa: z.string().trim().optional().default(""),
  sekolahAsal: z.string().trim().min(1, "Sekolah asal wajib diisi."),
  alamatSekolahAsal: z.string().trim().min(1, "Alamat sekolah asal wajib diisi."),
  programMinat: z.array(z.string()).default([]),

  namaAyah: z.string().trim().min(1, "Nama ayah wajib diisi."),
  tempatLahirAyah: z.string().trim().optional().default(""),
  tanggalLahirAyah: z.string().trim().optional().default(""),
  pendidikanAyah: z.string().trim().optional().default(""),
  pekerjaanAyah: z.string().trim().min(1, "Pekerjaan ayah wajib diisi."),
  kantorAyah: z.string().trim().optional().default(""),

  namaIbu: z.string().trim().min(1, "Nama ibu wajib diisi."),
  tempatLahirIbu: z.string().trim().optional().default(""),
  tanggalLahirIbu: z.string().trim().optional().default(""),
  pendidikanIbu: z.string().trim().optional().default(""),
  pekerjaanIbu: z.string().trim().min(1, "Pekerjaan ibu wajib diisi."),
  kantorIbu: z.string().trim().optional().default(""),

  alamatOrangTua: z.string().trim().min(1, "Alamat orang tua wajib diisi."),
  noHpWhatsapp: z.string().trim().min(10, "Nomor WhatsApp aktif wajib diisi."),
  teleponRumah: z.string().trim().optional().default(""),
  emailOrangTua: z.string().trim().optional().default(""),
});

export type RegistrationPayloadInput = z.infer<typeof registrationPayloadSchema>;
