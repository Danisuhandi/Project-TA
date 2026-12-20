/**
 * Centralized manifest for all static image assets under `public/images/`.
 * Keep in sync with `apps/frontend/public/images/README.md`.
 */
export const MEDIA_ASSETS = {
  brand: {
    logo: "/images/brand/logo-my-dolphin.png",
    logoOriginal: "/images/brand/logo-my-dolphin-original.jpg",
  },
  hero: {
    spmb2027: "/images/hero/hero-spmb-ta-2027-2028.jpg",
    siswaBatik: "/images/hero/hero-spmb-siswa-batik.jpg",
    siswaOlahraga: "/images/hero/hero-spmb-siswa-olahraga.jpg",
    visualSiswaBatik: "/images/hero/hero-visual-siswa-batik.jpg",
    visualSiswaOlahraga: "/images/hero/hero-visual-siswa-olahraga.jpg",
    visualSiswaSpmb: "/images/hero/hero-visual-siswa-spmb.jpg",
  },
  promo: {
    brosurSpmb: "/images/promo/brosur-spmb-2027-2028.jpeg",
    milestone20th: "/images/promo/milestone-ulang-tahun-20.jpg",
  },
  staff: {
    erminaDeasya: "/images/staff/kepala-sekolah-ermina-deasya.jpg",
    edgyChristinaningrat: "/images/staff/guru-edgy-christinaningrat.jpeg",
    febriany: "/images/staff/guru-febriany.jpg",
    adityaPratama: "/images/staff/guru-aditya-pratama.jpeg",
    jessica: "/images/staff/guru-jessica.jpg",
  },
  prestasi: {
    walikotaCupArjuna: "/images/prestasi/walikota-cup-2026-arjuna-sultan.png",
    walikotaCupMihika: "/images/prestasi/walikota-cup-2026-mihika-naura.png",
    walikotaCupNehan: "/images/prestasi/walikota-cup-2026-mohamed-nehan.png",
    walikotaCupRatu: "/images/prestasi/walikota-cup-2026-ratu-lampads.png",
    walikotaCupArsyla: "/images/prestasi/walikota-cup-2026-arsyla-cania.png",
    walikotaCupAlviano: "/images/prestasi/walikota-cup-2026-alviano-gabriel.png",
    walikotaCupAdam: "/images/prestasi/walikota-cup-2026-adam-wijaya.png",
    walikotaCupGhani: "/images/prestasi/walikota-cup-2026-ghani-rafandra.png",
    tkaFathima: "/images/prestasi/tka-terbaik-fathima-nawra.png",
    o2snMihika: "/images/prestasi/o2sn-2026-mihika-naura.png",
    o2snMihikaArjuna: "/images/prestasi/o2sn-2026-mihika-arjuna.png",
    o2snArjuna: "/images/prestasi/o2sn-2026-arjuna-sultan.png",
  },
} as const;
