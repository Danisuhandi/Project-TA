import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2,
  FileText,
  Hash,
  ShieldCheck,
  UserPlus,
} from "lucide-react";

export interface AdmissionStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface AgeRequirementItem {
  title: string;
  description: string;
}

export interface RequiredDocumentItem {
  id: string;
  title: string;
  status: "Wajib" | "Disarankan";
  description: string;
}

export interface AdmissionFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const ADMISSION_STEPS: readonly AdmissionStep[] = [
  {
    number: "01",
    title: "Siapkan Berkas",
    description:
      "Siapkan foto 3x4, foto post card, scan/foto Akta Kelahiran, Kartu Keluarga, dan KTP Orang Tua (format JPG/PNG/PDF, maks. 2MB).",
    icon: FileText,
  },
  {
    number: "02",
    title: "Isi Formulir Online",
    description:
      "Lengkapi biodata calon siswa, data orang tua/wali, serta unggah berkas persyaratan pada halaman Daftar SPMB.",
    icon: UserPlus,
  },
  {
    number: "03",
    title: "Terima Nomor Registrasi",
    description:
      "Setelah formulir dikirim, sistem otomatis menerbitkan Nomor Registrasi dan mengirim notifikasi konfirmasi ke WhatsApp orang tua.",
    icon: Hash,
  },
  {
    number: "04",
    title: "Verifikasi oleh Sekolah",
    description:
      "Panitia SPMB SD Swasta My Dolphin memeriksa kelengkapan data dan keabsahan berkas pendaftar.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Hasil & Daftar Ulang",
    description:
      "Pantau hasil verifikasi secara real-time di menu Cek Status atau melalui notifikasi otomatis, lalu lakukan daftar ulang di sekolah.",
    icon: CheckCircle2,
  },
];

export const AGE_REQUIREMENTS: readonly AgeRequirementItem[] = [
  {
    title: "Siswa Baru Kelas I",
    description:
      "Berusia minimal 6 tahun pada 1 Juli tahun berjalan (prioritas 6 sampai 7 tahun sesuai ketentuan jenjang Sekolah Dasar).",
  },
  {
    title: "Pengecualian Usia 5 Tahun 6 Bulan",
    description:
      "Dapat dipertimbangkan bagi calon siswa dengan kecerdasan/bakat istimewa dan kesiapan psikis berdasarkan rekomendasi tertulis psikolog profesional atau dewan guru.",
  },
  {
    title: "Siswa Pindahan",
    description:
      "Melampirkan rapor terakhir dan surat keterangan pindah/mutasi resmi dari SD asal.",
  },
  {
    title: "Kesiapan Mengikuti Peraturan",
    description:
      "Orang tua/wali dan calon siswa bersedia mengikuti tata tertib serta pembinaan karakter 5S di SD Swasta My Dolphin Christian School.",
  },
];

export const REQUIRED_DOCUMENTS: readonly RequiredDocumentItem[] = [
  {
    id: "pas-foto-3x4",
    title: "Pas Foto Calon Siswa 3x4",
    status: "Wajib",
    description:
      "Foto berwarna terbaru berlatar rapi (1 lembar untuk arsip sekolah saat daftar ulang).",
  },
  {
    id: "foto-post-card",
    title: "Foto Post Card (Siswa / Keluarga)",
    status: "Disarankan",
    description:
      "Foto ukuran post card 1 lembar sesuai ketentuan formulir pendaftaran sekolah.",
  },
  {
    id: "akta-kelahiran",
    title: "Akta Kelahiran Calon Siswa",
    status: "Wajib",
    description:
      "Foto atau hasil scan yang jelas dan terbaca penuh untuk verifikasi usia.",
  },
  {
    id: "kartu-keluarga",
    title: "Kartu Keluarga (KK)",
    status: "Wajib",
    description:
      "Scan/foto Kartu Keluarga terbaru yang mencantumkan nama calon siswa.",
  },
  {
    id: "ktp-orang-tua",
    title: "KTP Orang Tua / Wali (Ayah atau Ibu)",
    status: "Wajib",
    description:
      "Identitas resmi orang tua/wali yang bertanggung jawab pada pendaftaran.",
  },
];

export const ADMISSION_FAQ: readonly AdmissionFaqItem[] = [
  {
    id: "faq-online",
    question: "Apakah pendaftaran bisa dilakukan sepenuhnya dari rumah?",
    answer:
      "Ya, seluruh pengisian biodata dan unggah berkas dilakukan online melalui menu Daftar SPMB. Orang tua cukup membawa berkas fisik saat tahap daftar ulang setelah dinyatakan diterima.",
  },
  {
    id: "faq-verifikasi",
    question: "Bagaimana saya tahu pendaftaran sudah masuk dan diverifikasi?",
    answer:
      "Segera setelah mengirim formulir, Anda akan menerima Nomor Registrasi serta notifikasi otomatis ke nomor WhatsApp yang didaftarkan. Anda juga dapat memantau progres kapan saja di menu Cek Status.",
  },
  {
    id: "faq-program",
    question:
      "Apakah tersedia pilihan program pengembangan minat bahasa atau seni?",
    answer:
      "Ya, pada formulir pendaftaran tersedia pilihan minat tambahan (Bahasa Inggris, Mandarin, dan Art & Craft) di samping kegiatan ekstrakurikuler sekolah seperti Koding & AI, Renang, dan Pramuka.",
  },
  {
    id: "faq-kontak",
    question:
      "Ke mana saya harus menghubungi jika mengalami kendala saat mendaftar?",
    answer:
      "Anda dapat bertanya langsung melalui Chatbot AI di pojok kanan bawah layar atau menghubungi sekretariat sekolah di WhatsApp 0812-7249-733 (Ms. Dea) / Telepon (0721) 31944.",
  },
];
