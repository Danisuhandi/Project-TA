export interface DropdownItem {
  label: string;
  href: string;
  tabKey: string;
}

export interface NavItem {
  label: string;
  href: string;
  defaultTab?: string;
  children?: readonly DropdownItem[];
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Beranda", href: "/" },
  {
    label: "Profil",
    href: "/profil",
    defaultTab: "visi-misi",
    children: [
      { label: "Visi Misi", href: "/profil?tab=visi-misi", tabKey: "visi-misi" },
      {
        label: "Struktur Organisasi",
        href: "/profil?tab=struktur",
        tabKey: "struktur",
      },
      {
        label: "Dewan Guru",
        href: "/profil?tab=guru-staff",
        tabKey: "guru-staff",
      },
      {
        label: "Identitas Sekolah",
        href: "/profil?tab=identitas",
        tabKey: "identitas",
      },
      {
        label: "Fasilitas",
        href: "/profil?tab=fasilitas",
        tabKey: "fasilitas",
      },
    ],
  },
  { label: "Akademik", href: "/akademik" },
  {
    label: "Kesiswaan",
    href: "/kesiswaan",
    defaultTab: "tata-tertib",
    children: [
      {
        label: "Tata Tertib",
        href: "/kesiswaan?tab=tata-tertib",
        tabKey: "tata-tertib",
      },
      {
        label: "Prestasi",
        href: "/kesiswaan?tab=prestasi",
        tabKey: "prestasi",
      },
      {
        label: "Karakter 5S",
        href: "/kesiswaan?tab=karakter",
        tabKey: "karakter",
      },
      {
        label: "Ekstrakurikuler",
        href: "/kesiswaan?tab=ekskul",
        tabKey: "ekskul",
      },
    ],
  },
  {
    label: "SPMB",
    href: "/spmb",
    defaultTab: "alur-syarat",
    children: [
      {
        label: "Alur & Syarat",
        href: "/spmb?tab=alur-syarat",
        tabKey: "alur-syarat",
      },
      { label: "Daftar SPMB", href: "/spmb?tab=daftar", tabKey: "daftar" },
      {
        label: "Cek Status",
        href: "/spmb?tab=cek-status",
        tabKey: "cek-status",
      },
    ],
  },
];
