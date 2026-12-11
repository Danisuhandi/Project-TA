import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Medal,
  Music,
  Palette,
  Sparkles,
  Trophy,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type AchievementIconKey = "award" | "medal" | "music" | "palette" | "trophy";
type AchievementAccent = "amber" | "blue" | "indigo" | "rose" | "emerald";
type AchievementBadgeVariant = "amber" | "slate" | "orange" | "blue";

interface AchievementItem {
  title: string;
  desc: string;
  icon: AchievementIconKey;
  accent: AchievementAccent;
}

interface AchievementBadge {
  label: string;
  variant: AchievementBadgeVariant;
}

const ACHIEVEMENT_SUMMARY = {
  total: "35+",
  label: "JUARA & PENGHARGAAN",
  school: "SD MY DOLPHIN CHRISTIAN SCHOOL",
} as const;

const ACHIEVEMENT_ITEMS: readonly AchievementItem[] = [
  {
    title: "Juara Pencak Silat (O2SN)",
    desc: "Emas & Perak Kejuaraan Seni Beladiri Pencak Silat Pelajar Kota Bandar Lampung",
    icon: "award",
    accent: "amber",
  },
  {
    title: "Olimpiade Sains & Matematika",
    desc: "Juara Olimpiade Matematika, Sains & Literasi Digital Tingkat Kota",
    icon: "medal",
    accent: "blue",
  },
  {
    title: "Vokal & Seni FLS2N",
    desc: "Juara Menyanyi Solo, Musik (Gitar/Pianika) & Seni Budaya Bandar Lampung",
    icon: "music",
    accent: "indigo",
  },
  {
    title: "Melukis & Gambar Bercerita",
    desc: "Juara Lomba Mewarnai, Seni Rupa & Gambar Bercerita Tingkat Dasar",
    icon: "palette",
    accent: "rose",
  },
  {
    title: "Storytelling & Cerdas Cermat",
    desc: "Juara English Storytelling, Lomba Bertutur & CCA Tingkat Sekolah Dasar",
    icon: "trophy",
    accent: "emerald",
  },
];

const ACHIEVEMENT_BADGES: readonly AchievementBadge[] = [
  { label: "15+ Medali Emas", variant: "amber" },
  { label: "12+ Medali Perak", variant: "slate" },
  { label: "8+ Juara Harapan", variant: "orange" },
  { label: "Tingkat Kota & Provinsi", variant: "blue" },
];

const ACHIEVEMENT_ICON_MAP: Record<AchievementIconKey, LucideIcon> = {
  award: Award,
  medal: Medal,
  music: Music,
  palette: Palette,
  trophy: Trophy,
};

const ACHIEVEMENT_ACCENT_STYLES: Record<AchievementAccent, string> = {
  amber: "bg-amber-50 text-amber-600 border border-amber-200/70",
  blue: "bg-blue-50 text-blue-700 border border-blue-200/70",
  indigo: "bg-indigo-50 text-indigo-700 border border-indigo-200/70",
  rose: "bg-rose-50 text-rose-600 border border-rose-200/70",
  emerald: "bg-emerald-50 text-emerald-700 border border-emerald-200/70",
};

const BADGE_VARIANT_CONFIG: Record<
  AchievementBadgeVariant,
  { icon: LucideIcon; className: string; iconClassName: string }
> = {
  amber: {
    icon: Trophy,
    className: "bg-amber-50 text-amber-800 border border-amber-200/80",
    iconClassName: "text-amber-600",
  },
  slate: {
    icon: Medal,
    className: "bg-slate-100 text-slate-700 border border-slate-200/90",
    iconClassName: "text-slate-600",
  },
  orange: {
    icon: Award,
    className: "bg-orange-50 text-orange-800 border border-orange-200/80",
    iconClassName: "text-orange-600",
  },
  blue: {
    icon: MapPin,
    className: "bg-blue-50 text-blue-800 border border-blue-200/80",
    iconClassName: "text-blue-700",
  },
};

export function PrincipalWelcomeSection() {
  return (
    <section className="w-full bg-[#F4F6F9] pb-12 sm:pb-16">
      <div className="mx-auto max-w-[1380px] space-y-6 px-4 sm:px-6 lg:px-8">
        {/* Kartu 1 — Banner Capaian Prestasi (2 Kolom Responsif) */}
        <ScrollReveal variant="fade-up" delay={100}>
          <div className="rounded-2xl overflow-hidden bg-white border border-slate-200/85 shadow-sm grid grid-cols-1 lg:grid-cols-12">
          {/* Panel Kiri — Sorotan Total Prestasi */}
          <div className="lg:col-span-3 bg-gradient-to-br from-[#0B194B] via-[#13286E] to-[#1C3A94] p-6 sm:p-7 flex flex-col items-center justify-center text-center text-white relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -top-10 -left-10 h-36 w-36 rounded-full bg-amber-400/15 blur-2xl pointer-events-none"
            />

            <div className="relative z-10 w-full flex flex-col items-center justify-center text-center">
              <div className="flex items-center justify-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 border border-amber-300/30 shadow-[0_0_24px_rgba(251,191,36,0.22)]">
                  <Award
                    className="h-7 w-7 text-amber-300"
                    strokeWidth={1.75}
                  />
                </div>

                <div className="text-left">
                  <span className="block text-[11px] font-bold tracking-wider uppercase text-blue-200/90">
                    CAPAIAN PRESTASI
                  </span>
                  <span className="block text-4xl sm:text-[42px] font-extrabold leading-none mt-1 tabular-nums bg-gradient-to-r from-amber-200 via-amber-300 to-yellow-400 bg-clip-text text-transparent">
                    {ACHIEVEMENT_SUMMARY.total}
                  </span>
                </div>
              </div>

              <p className="mt-3 text-center text-xs font-bold tracking-wider uppercase text-amber-300">
                {ACHIEVEMENT_SUMMARY.label}
              </p>
              <div className="w-full max-w-[230px] mx-auto my-3.5 border-t border-white/15" />
              <p className="text-center text-[11px] font-medium tracking-wide text-blue-100/80">
                {ACHIEVEMENT_SUMMARY.school}
              </p>
            </div>
          </div>

          {/* Panel Kanan — Detail Cabang Prestasi & Lencana */}
          <div className="lg:col-span-9 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                Prestasi Akademik, Sains, Olahraga &amp; Seni Siswa
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Capaian prestasi gemilang peserta didik SD My Dolphin Christian
                School tingkat Kota Bandar Lampung hingga Nasional:
              </p>
            </div>

            {/* Grid 6 Kartu Simetris (5 Cabang + 1 Tautan Instagram) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {ACHIEVEMENT_ITEMS.map((item) => {
                const Icon = ACHIEVEMENT_ICON_MAP[item.icon];
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200/85 bg-slate-50/50 hover:bg-white hover:border-blue-200 hover:shadow-xs transition-all p-3.5 flex items-start gap-3"
                  >
                    <div
                      className={`h-9 w-9 shrink-0 rounded-lg flex items-center justify-center ${ACHIEVEMENT_ACCENT_STYLES[item.accent]}`}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs sm:text-[13px] font-bold text-slate-900 leading-snug">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-[11px] text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}

              <a
                href="https://www.instagram.com/mydolphinchristianschool_"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-dashed border-blue-200 bg-blue-50/50 hover:bg-blue-50 hover:border-blue-300 transition-all p-3.5 flex items-center justify-between gap-3 group"
              >
                <div className="min-w-0">
                  <p className="text-xs sm:text-[13px] font-bold text-[#13286E] leading-snug">
                    Galeri Prestasi Lainnya
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600 leading-relaxed">
                    Lihat dokumentasi lomba di @mydolphinchristianschool_
                  </p>
                </div>
                <ExternalLink
                  className="w-4 h-4 text-[#13286E] shrink-0 group-hover:translate-x-0.5 transition-transform"
                  strokeWidth={1.75}
                />
              </a>
            </div>

            {/* Baris Lencana Ringkasan Bawah */}
            <div className="pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-2">
                {ACHIEVEMENT_BADGES.map((badge) => {
                  const config = BADGE_VARIANT_CONFIG[badge.variant];
                  const BadgeIcon = config.icon;
                  return (
                    <span
                      key={badge.label}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${config.className}`}
                    >
                      <BadgeIcon
                        className={`h-3.5 w-3.5 shrink-0 ${config.iconClassName}`}
                        strokeWidth={1.75}
                      />
                      <span>{badge.label}</span>
                    </span>
                  );
                })}
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#13286E] px-3 py-1 text-[11px] font-semibold text-white">
                <Sparkles
                  className="w-3 h-3 text-amber-300"
                  strokeWidth={1.75}
                />
                <span>Update Berkala</span>
              </span>
            </div>
          </div>
        </div>
        </ScrollReveal>

        {/* Kartu 2 — Sambutan Kepala Sekolah */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10">
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
            {/* Kolom Kiri — Bingkai Foto & Identitas Pimpinan */}
            <ScrollReveal
              variant="fade-right"
              delay={0}
              className="flex flex-col items-center text-center md:col-span-4 lg:col-span-3"
            >
              <div className="relative flex h-56 w-44 flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-b from-blue-50 to-slate-100 shadow-2xs sm:h-60 sm:w-48">
                <Image
                  src="/images/P4.jpg"
                  alt="Ermina Deasya Zwesty, S.Pd., M.Pd."
                  fill
                  unoptimized
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-3.5 text-center">
                <p className="text-center text-sm font-bold leading-snug text-slate-900">
                  Ermina Deasya Zwesty, S.Pd., M.Pd.
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  Kepala SD My Dolphin Christian School
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  NUPTK. 4743753655300062
                </p>
              </div>
            </ScrollReveal>

            {/* Kolom Kanan — Teks Sambutan */}
            <ScrollReveal
              variant="fade-left"
              delay={140}
              className="md:col-span-8 lg:col-span-9"
            >
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-blue-700"
                  strokeWidth={1.75}
                />
                <span>Sambutan Kepala Sekolah</span>
              </div>

              <h2 className="mt-4 text-2xl leading-snug font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Mewujudkan Lulusan Berlandaskan Takut akan Tuhan, IPTEK, dan
                Seni Budaya
              </h2>

              <p className="mt-4 text-xs font-semibold text-slate-800 sm:text-sm">
                Puji syukur kepada Tuhan Yesus Kristus, salam sejahtera bagi
                kita semua,
              </p>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Selamat datang di Portal Resmi Smart SPMB SD Swasta My Dolphin
                Christian School Bandar Lampung. Berlandaskan visi sekolah untuk
                mewujudkan lulusan yang takut akan Tuhan, menguasai IPTEK, serta
                mencintai seni dan budaya, kami menyelenggarakan Kurikulum
                Merdeka dengan pendekatan Pembelajaran Mendalam (Deep Learning)
                yang berkesadaran, bermakna, dan menggembirakan.
              </p>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Melalui pembinaan karakter Kristiani, pembiasaan 5S dan Gerakan
                7 Kebiasaan Anak Indonesia Hebat, pengenalan Koding dan
                Kecerdasan Artifisial (AI), serta lingkungan belajar yang aman
                dan penuh kebinekaan, kami berkomitmen mendampingi setiap
                keunikan putra-putri Anda agar bertumbuh menjadi pribadi yang
                cerdas, jujur, kreatif, dan bijaksana.
              </p>

              <p className="mt-4 text-xs font-semibold text-slate-800 sm:text-sm">
                Mari bertumbuh bersama kami — Let&rsquo;s Open Your Mind With
                Us. Tuhan Yesus memberkati.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
