export interface DisciplineRuleGroup {
  id: string;
  badge: string;
  items: readonly string[];
}

export interface KarakterPillar {
  letter: string;
  title: string;
  desc: string;
}

export const DISCIPLINE_RULES: readonly DisciplineRuleGroup[] = [
  {
    id: "presensi-kehadiran",
    badge: "Presensi & Kehadiran",
    items: [
      "Siswa hadir tepat waktu sebelum jam pelajaran dimulai untuk mengikuti doa pagi dan pembiasaan kelas.",
      "Siswa yang datang terlambat wajib melapor terlebih dahulu kepada guru piket atau wali kelas.",
      "Ketidakhadiran karena sakit atau izin wajib disertai pemberitahuan tertulis dari orang tua/wali atau surat dokter.",
    ],
  },
  {
    id: "pakaian-seragam",
    badge: "Pakaian Seragam Sekolah",
    items: [
      "Senin & Selasa: Seragam Putih Merah lengkap dengan dasi, ikat pinggang, kaos kaki putih, dan topi upacara.",
      "Rabu: Seragam Khas / Batik SD Swasta My Dolphin Christian School yang rapi dan bersih.",
      "Kamis: Seragam Pramuka lengkap sesuai ketentuan jenjang Sekolah Dasar.",
      "Jumat: Seragam Olahraga Sekolah saat kegiatan jasmani dan pakaian rapi saat ibadah bersama.",
    ],
  },
  {
    id: "norma-kedisiplinan",
    badge: "Norma Kedisiplinan & Etika",
    items: [
      "Menerapkan budaya 5S (Senyum, Salam, Sapa, Sopan, Santun) kepada guru, staf, orang tua, dan sesama teman.",
      "Dilarang keras melakukan perundungan (bullying) fisik maupun verbal, serta wajib saling menghargai keberagaman.",
      "Penggunaan gawai/ponsel dibatasi selama jam KBM kecuali untuk pembelajaran terarah atas izin guru, serta menjaga kebersihan sekolah.",
    ],
  },
];

export const KARAKTER_5S_ITEMS: readonly KarakterPillar[] = [
  {
    letter: "S1",
    title: "Senyum",
    desc: "Menyambut pagi dan setiap pertemuan dengan wajah ramah, tulus, dan penuh sukacita.",
  },
  {
    letter: "S2",
    title: "Salam",
    desc: "Mengucapkan salam hormat kepada guru, orang tua, tamu, dan teman di lingkungan sekolah.",
  },
  {
    letter: "S3",
    title: "Sapa",
    desc: "Menyapa sesama dengan hangat untuk menumbuhkan kepedulian dan persaudaraan sejati.",
  },
  {
    letter: "S4",
    title: "Sopan",
    desc: "Menjaga tutur kata, sikap duduk, serta perilaku tertib selama berada di kelas maupun di luar kelas.",
  },
  {
    letter: "S5",
    title: "Santun",
    desc: "Menunjukkan budi pekerti luhur, menghormati yang lebih tua, dan mengasihi sesama.",
  },
];

export const DAILY_HABITUATION_ITEMS: readonly string[] = [
  "Doa pagi bersama sebelum memulai pembelajaran dan doa penutup di akhir kegiatan kelas.",
  "Ibadah rutin sekolah untuk menumbuhkan iman, rasa syukur, dan karakter takut akan Tuhan.",
  "Gerakan peduli kebersihan kelas, cuci tangan air mengalir, dan perawatan taman edukasi sekolah.",
  "Pembiasaan sikap toleransi, saling menolong, serta anti-perundungan di seluruh jenjang kelas I sampai VI.",
];
