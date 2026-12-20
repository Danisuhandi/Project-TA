import type { LucideIcon } from "lucide-react";
import { Award, Medal, Music, Palette, Trophy } from "lucide-react";

export type AchievementIconKey = "award" | "medal" | "music" | "palette" | "trophy";

export interface AchievementHighlightItem {
  title: string;
  desc: string;
  icon: AchievementIconKey;
}

export const ACHIEVEMENT_SUMMARY = {
  total: "35+",
  label: "Prestasi & Penghargaan",
  breakdown: "15+ Emas • 12+ Perak • Kota & Provinsi",
} as const;

export const ACHIEVEMENT_ITEMS: readonly AchievementHighlightItem[] = [
  {
    title: "Pencak Silat (O2SN)",
    desc: "Medali emas & perak tingkat Kota Bandar Lampung",
    icon: "award",
  },
  {
    title: "Olimpiade Sains & Matematika",
    desc: "Juara olimpiade MIPA & literasi digital",
    icon: "medal",
  },
  {
    title: "Vokal & Seni FLS2N",
    desc: "Juara menyanyi solo dan musik pelajar",
    icon: "music",
  },
  {
    title: "Seni Rupa & Melukis",
    desc: "Juara mewarnai & gambar bercerita",
    icon: "palette",
  },
  {
    title: "Storytelling & Cerdas Cermat",
    desc: "Juara English Storytelling & CCA tingkat SD",
    icon: "trophy",
  },
];

export const ACHIEVEMENT_ICON_MAP: Record<AchievementIconKey, LucideIcon> = {
  award: Award,
  medal: Medal,
  music: Music,
  palette: Palette,
  trophy: Trophy,
};
