import type { LucideIcon } from "lucide-react";
import {
  Armchair,
  BookOpen,
  Briefcase,
  Building2,
  Cpu,
  Droplets,
  Heart,
  HeartHandshake,
  Monitor,
  Palette,
  Sparkles,
  Sprout,
  Trophy,
  Users,
  Waves,
  Zap,
} from "lucide-react";

export type FacilityIconKey =
  | "building"
  | "monitor"
  | "book"
  | "trophy"
  | "waves"
  | "heart"
  | "sparkles"
  | "briefcase"
  | "users"
  | "sofa"
  | "sprout"
  | "droplets"
  | "zap";

export interface FacilityItem {
  id: string;
  title: string;
  badge: string;
  icon: FacilityIconKey;
}

export interface SchoolIdentityItem {
  label: string;
  value: string;
  isBadge?: boolean;
  isMono?: boolean;
  href?: string;
}

export const FACILITIES_PER_PAGE = 6;

export const FACILITIES_LIST: readonly FacilityItem[] = [
  { id: "ruang-belajar", title: "Ruang Belajar Kondusif & Nyaman", badge: "Prasarana Utama", icon: "building" },
  { id: "lab-komputer", title: "Laboratorium Komputer (TIK & Koding)", badge: "Pembelajaran TIK", icon: "monitor" },
  { id: "taman-baca", title: "Taman Baca & Sudut Literasi", badge: "Sarana Literasi", icon: "book" },
  { id: "lapangan-bermain", title: "Lapangan Bermain & Area Olahraga", badge: "Aktivitas Jasmani", icon: "trophy" },
  { id: "kolam-renang", title: "Kolam Renang Sekolah", badge: "Olahraga Renang", icon: "waves" },
  { id: "uks-p3k", title: "Ruang Unit Kesehatan Sekolah (UKS) & P3K", badge: "Layanan Kesehatan", icon: "heart" },
  { id: "ruang-serbaguna", title: "Ruang Serba Guna & Bina Karakter", badge: "Kegiatan Bersama", icon: "sparkles" },
  { id: "ruang-kepsek", title: "Ruang Kepala Sekolah", badge: "Ruang Pimpinan", icon: "briefcase" },
  { id: "ruang-guru", title: "Ruang Dewan Guru", badge: "Ruang Pendidik", icon: "users" },
  { id: "ruang-tunggu", title: "Ruang Tunggu Orang Tua & Tamu", badge: "Layanan Tamu", icon: "sofa" },
  { id: "taman-edukasi", title: "Taman Tanaman Hias, Buah & Apotek Hidup", badge: "Sumber Belajar", icon: "sprout" },
  { id: "toilet-wastafel", title: "Toilet Bersih & Fasilitas Cuci Tangan Air Mengalir", badge: "Sanitasi & Higienis", icon: "droplets" },
  { id: "listrik-air", title: "Instalasi Listrik & Sumber Air Bersih", badge: "Utilitas Sekolah", icon: "zap" },
];

export const FACILITY_ICON_MAP: Record<FacilityIconKey, LucideIcon> = {
  building: Building2,
  monitor: Monitor,
  book: BookOpen,
  trophy: Trophy,
  waves: Waves,
  heart: Heart,
  sparkles: Sparkles,
  briefcase: Briefcase,
  users: Users,
  sofa: Armchair,
  sprout: Sprout,
  droplets: Droplets,
  zap: Zap,
};

export const IDENTITY_LEFT_ITEMS: readonly SchoolIdentityItem[] = [
  { label: "Nama Sekolah", value: "SD Swasta My Dolphin Christian School" },
  { label: "NPSN / Status", value: "10814985 / Swasta", isMono: true },
  { label: "Peringkat Akreditasi", value: "Terakreditasi B (Baik)", isBadge: true },
  { label: "Kepala Sekolah", value: "Ermina Deasya Zwesty, S.Pd., M.Pd." },
  { label: "NUPTK Kepala Sekolah", value: "4743753655300062", isMono: true },
  { label: "Kurikulum & Pendekatan", value: "Kurikulum Merdeka (Deep Learning)" },
];

export const IDENTITY_RIGHT_ITEMS: readonly SchoolIdentityItem[] = [
  {
    label: "Alamat Sekolah",
    value: "Jl. Selat Malaka III Gg. Selat Sunda IV No. 9, Kec. Panjang, Kota Bandar Lampung",
  },
  { label: "Kecamatan / Kota", value: "Kecamatan Panjang, Kota Bandar Lampung" },
  { label: "Provinsi", value: "Provinsi Lampung" },
  { label: "Kontak / WhatsApp", value: "0812-7249-733 (Ms. Dea)" },
  {
    label: "Media Sosial Resmi",
    value: "@mydolphinchristianschool_",
    href: "https://www.instagram.com/mydolphinchristianschool_",
  },
  { label: "Motto Sekolah", value: "Let’s Open Your Mind With Us" },
];

export const VISION_PILLARS: readonly {
  title: string;
  subtitle: string;
  icon: LucideIcon;
}[] = [
  { title: "Takut akan Tuhan", subtitle: "Karakter Kristiani & Budi Pekerti", icon: HeartHandshake },
  { title: "Penguasaan IPTEK", subtitle: "Literasi, Numerasi & Koding AI", icon: Cpu },
  { title: "Seni & Budaya", subtitle: "Kreativitas & Kearifan Lokal", icon: Palette },
];

export const MISSION_ITEMS: readonly string[] = [
  "Mewujudkan peserta didik yang memiliki kompetensi sesuai standar kompetensi yang tercantum dalam standar isi pendidikan dasar.",
  "Mewujudkan lulusan yang takut akan Tuhan, cerdas, jujur, bijaksana, sehat jasmani, kreatif, dan inovatif.",
  "Mewujudkan pendidik dan tenaga kependidikan yang memiliki kompetensi dan berkualifikasi standar.",
  "Mewujudkan prasarana dan sarana pendidikan standar yang mendukung proses pembelajaran.",
  "Mewujudkan manajemen sekolah yang efektif dan efisien.",
  "Mewujudkan standar penilaian sesuai standar kompetensi lulusan.",
];

export const EDUCATION_GOALS: readonly { number: string; text: string }[] = [
  { number: "01", text: "Mewujudkan kemampuan berpikir kritis, kreatif, dan praktis." },
  { number: "02", text: "Membangun kesadaran diri, manajemen diri, dan kesadaran sosial." },
  { number: "03", text: "Mengembangkan kemampuan memaknai pengalaman, menemukan nilai, dan bertindak kreatif." },
  { number: "04", text: "Mewujudkan jiwa optimisme, daya juang, dan kebiasaan hidup sehat." },
  { number: "05", text: "Mengembangkan pribadi yang menghargai keberagaman SARA, peduli KLMTD, dan lingkungan." },
  { number: "06", text: "Mengembangkan pribadi yang bersyukur dan beriman teguh kepada Tuhan." },
  { number: "07", text: "Mewujudkan kemandirian, kejujuran, disiplin, dan tanggung jawab." },
  { number: "08", text: "Membangun komunikasi dan kolaborasi dalam suasana persaudaraan sejati." },
];
