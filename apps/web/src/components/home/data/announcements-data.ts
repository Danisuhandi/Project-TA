export interface AnnouncementItem {
  id: string;
  title: string;
  category: string;
  date: string;
  isNew?: boolean;
  posterUrl?: string;
  summary: string;
  content: string;
}

export const SCHOOL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: "warta-1",
    category: "Info SPMB",
    date: "4 Desember 2026",
    isNew: true,
    title:
      "Pembukaan Pendaftaran Murid Baru (SPMB) SD My Dolphin Tahun Ajaran 2027/2028",
    summary:
      "Pendaftaran peserta didik baru SD My Dolphin Christian School telah dibuka secara daring melalui portal resmi SPMB.",
    content:
      "Orang tua/wali murid dapat mengisi formulir pendaftaran dan mengunggah berkas persyaratan (Akta Kelahiran, Kartu Keluarga, KTP Orang Tua, dan Pas Foto) langsung dari rumah. Status verifikasi berkas dapat dipantau secara mandiri menggunakan Nomor Registrasi.",
  },
  {
    id: "warta-2",
    category: "Pengumuman",
    date: "1 Desember 2026",
    title:
      "Jadwal Observasi Kesiapan Belajar & Kunjungan Sekolah Calon Siswa Baru",
    summary:
      "Informasi jadwal pengenalan lingkungan sekolah dan observasi kesiapan belajar bagi calon siswa kelas 1.",
    content:
      "SD My Dolphin Christian School mengundang calon peserta didik beserta orang tua untuk mengikuti sesi pengenalan lingkungan kelas dan konsultasi langsung bersama panitia SPMB di sekolah pada hari kerja pukul 08.00 sampai 14.00 WIB.",
  },
  {
    id: "warta-3",
    category: "Akademik",
    date: "28 November 2026",
    title:
      "Program Penguatan Karakter Kristiani, Literasi & Ekstrakurikuler Siswa",
    summary:
      "Pembelajaran holistik yang memadukan Kurikulum Merdeka, pembinaan karakter Kristiani, dan pengembangan bakat.",
    content:
      "Setiap peserta didik dibimbing untuk bertumbuh dalam karakter Kristiani, penguasaan literasi dan numerasi dasar, bahasa Inggris, serta kegiatan ekstrakurikuler seni, olahraga, dan sains.",
  },
];
