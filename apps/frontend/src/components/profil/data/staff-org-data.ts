import { MEDIA_ASSETS } from "@/lib/media-assets";

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  education: string;
  nuptk?: string;
  category: "Guru";
  photo: string;
}

export interface OrgLeaderData {
  badge: string;
  name: string;
  identity: string;
  photo: string;
}

export interface OrgCommitteeData {
  badge: string;
  name: string;
  subtitle: string;
  photo?: string;
}

export interface OrgStaffItem {
  id: string;
  name: string;
  photo: string;
  badge: string;
  identity: string;
}

export interface OrgUnitItem {
  badge: string;
  title: string;
  highlighted: boolean;
}

export interface OrgStudentsData {
  badge: string;
  title: string;
  subtitle: string;
}

export const STAFF_ITEMS_PER_PAGE = 9;

export const STAFF_DIRECTORY: readonly StaffMember[] = [
  {
    id: "staff-1",
    name: "Ermina Deasya Zwesty, S.Pd., M.Pd.",
    role: "Kepala Sekolah SD",
    education: "S2 Pendidikan",
    nuptk: "NUPTK. 4743753655300062",
    category: "Guru",
    photo: MEDIA_ASSETS.staff.erminaDeasya,
  },
  {
    id: "staff-2",
    name: "Edgy Christinaningrat, S.IP.,MM",
    role: "Guru & Tim Pengembang KSP",
    education: "S2 Manajemen",
    nuptk: "NUPTK. 8252756656210003",
    category: "Guru",
    photo: MEDIA_ASSETS.staff.edgyChristinaningrat,
  },
  {
    id: "staff-3",
    name: "Febriany, S.Pd.",
    role: "Tenaga Pendidik SD",
    education: "S1 Pendidikan",
    nuptk: "Status Aktif, SD My Dolphin",
    category: "Guru",
    photo: MEDIA_ASSETS.staff.febriany,
  },
  {
    id: "staff-4",
    name: "Aditya Pratama Sihotang",
    role: "Tenaga Pendidik SD",
    education: "Tenaga Pendidik SD Swasta My Dolphin",
    nuptk: "Status Aktif, SD My Dolphin",
    category: "Guru",
    photo: MEDIA_ASSETS.staff.adityaPratama,
  },
  {
    id: "staff-5",
    name: "Jessica",
    role: "Tenaga Pendidik SD",
    education: "Tenaga Pendidik SD Swasta My Dolphin",
    nuptk: "Status Aktif, SD My Dolphin",
    category: "Guru",
    photo: MEDIA_ASSETS.staff.jessica,
  },
];

export const ORG_LEADER: OrgLeaderData = {
  badge: "KEPALA SEKOLAH",
  name: "Ermina Deasya Zwesty, S.Pd., M.Pd.",
  identity: "NUPTK. 4743753655300062",
  photo: MEDIA_ASSETS.staff.erminaDeasya,
};

export const ORG_COMMITTEE: OrgCommitteeData = {
  badge: "KETUA KOMITE SEKOLAH",
  name: "Diana",
  subtitle: "Mitra Strategis & Pengawas Internal Sekolah",
};

export const ORG_STAFF: readonly OrgStaffItem[] = [
  {
    id: "org-guru-1",
    name: "Edgy Christinaningrat, S.IP.,MM",
    photo: MEDIA_ASSETS.staff.edgyChristinaningrat,
    badge: "Guru & Tim Pengembang KSP",
    identity: "NUPTK. 8252756656210003",
  },
  {
    id: "org-guru-2",
    name: "Febriany, S.Pd.",
    photo: MEDIA_ASSETS.staff.febriany,
    badge: "Tenaga Pendidik SD",
    identity: "SD Swasta My Dolphin",
  },
  {
    id: "org-guru-3",
    name: "Aditya Pratama Sihotang",
    photo: MEDIA_ASSETS.staff.adityaPratama,
    badge: "Tenaga Pendidik SD",
    identity: "SD Swasta My Dolphin",
  },
  {
    id: "org-guru-4",
    name: "Jessica",
    photo: MEDIA_ASSETS.staff.jessica,
    badge: "Tenaga Pendidik SD",
    identity: "SD Swasta My Dolphin",
  },
];

export const ORG_UNITS: readonly OrgUnitItem[] = [
  {
    badge: "Unit Penunjang Akademik",
    title: "Laboratorium Komputer & Taman Baca",
    highlighted: false,
  },
  {
    badge: "Unsur Pelaksana Pendidik",
    title: "Dewan Guru Kelas, Mapel & Koding AI",
    highlighted: true,
  },
  {
    badge: "Unit Pembinaan Karakter",
    title: "Pembina Ekstrakurikuler & Budaya 5S",
    highlighted: false,
  },
];

export const ORG_STUDENTS: OrgStudentsData = {
  badge: "SUBJEK PENDIDIKAN",
  title: "Peserta Didik SD Swasta My Dolphin Christian School",
  subtitle: "19 Siswa Aktif Kelas I sampai VI (Fase A, B, dan C)",
};
