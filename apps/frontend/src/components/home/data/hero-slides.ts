import { MEDIA_ASSETS } from "@/lib/media-assets";

export interface HeroSlide {
  id: string;
  visualImage: string;
  posterImage: string;
  imageAlt: string;
  caption: string;
  badgeLabel: string;
}

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "hero-siswa-batik",
    visualImage: MEDIA_ASSETS.hero.visualSiswaBatik,
    posterImage: MEDIA_ASSETS.hero.siswaBatik,
    imageAlt:
      "Siswa-siswi TK dan SD My Dolphin Christian School berseragam batik di depan gedung sekolah biru",
    caption: "Lingkungan Belajar Ramah Anak — Jenjang PG, TK & SD",
    badgeLabel: "PG • TK • Sekolah Dasar",
  },
  {
    id: "hero-siswa-olahraga",
    visualImage: MEDIA_ASSETS.hero.visualSiswaOlahraga,
    posterImage: MEDIA_ASSETS.hero.siswaOlahraga,
    imageAlt:
      "Siswa SD dan TK My Dolphin Christian School berseragam olahraga dan batik di depan gedung sekolah",
    caption: "Membentuk Karakter Kristiani, Cerdas, dan Berprestasi",
    badgeLabel: "Karakter & Prestasi",
  },
  {
    id: "hero-siswa-spmb-2027",
    visualImage: MEDIA_ASSETS.hero.visualSiswaSpmb,
    posterImage: MEDIA_ASSETS.hero.spmb2027,
    imageAlt:
      "Siswa My Dolphin Christian School menyambut Sistem Penerimaan Murid Baru TA 2027/2028",
    caption: "SPMB TA 2027/2028 Dibuka — Pendaftaran Online Praktis",
    badgeLabel: "SPMB TA 2027/2028",
  },
];
