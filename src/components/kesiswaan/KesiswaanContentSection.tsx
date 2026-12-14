"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  Cpu,
  HeartHandshake,
  Palette,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Waves,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

type KesiswaanTab = "tata-tertib" | "prestasi" | "karakter" | "ekskul";

interface DisciplineRuleGroup {
  id: string;
  badge: string;
  items: readonly string[];
}

interface KarakterPillar {
  letter: string;
  title: string;
  desc: string;
}

interface EkskulItem {
  id: string;
  title: string;
  category: string;
  schedule: string;
  description: string;
  icon: LucideIcon;
}

const KESISWAAN_TABS: readonly { key: KesiswaanTab; label: string }[] = [
  { key: "tata-tertib", label: "Tata Tertib" },
  { key: "prestasi", label: "Prestasi" },
  { key: "karakter", label: "Karakter 5S" },
  { key: "ekskul", label: "Ekstrakurikuler" },
];

const DISCIPLINE_RULES: readonly DisciplineRuleGroup[] = [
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

const RAPOR_PENDIDIKAN_HIGHLIGHTS: readonly {
  title: string;
  status: string;
  detail: string;
}[] = [
  {
    title: "Karakter Murid",
    status: "Predikat Baik",
    detail:
      "Pembiasaan nilai kasih Kristiani, kemandirian, kejujuran, gotong royong, dan kreativitas dalam kegiatan belajar sehari-hari.",
  },
  {
    title: "Kondisi Keamanan Sekolah",
    status: "Predikat Baik",
    detail:
      "Lingkungan belajar yang aman, ramah anak, bebas perundungan, serta mengutamakan kesejahteraan psikologis peserta didik.",
  },
  {
    title: "Kondisi Kebinekaan Sekolah",
    status: "Predikat Baik",
    detail:
      "Sikap toleransi, kesetaraan, dan saling menghargai keberagaman suku, budaya, dan latar belakang di lingkungan sekolah.",
  },
];

const KARAKTER_5S_ITEMS: readonly KarakterPillar[] = [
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

const DAILY_HABITUATION_ITEMS: readonly string[] = [
  "Doa pagi bersama sebelum memulai pembelajaran dan doa penutup di akhir kegiatan kelas.",
  "Ibadah rutin sekolah untuk menumbuhkan iman, rasa syukur, dan karakter takut akan Tuhan.",
  "Gerakan peduli kebersihan kelas, cuci tangan air mengalir, dan perawatan taman edukasi sekolah.",
  "Pembiasaan sikap toleransi, saling menolong, serta anti-perundungan di seluruh jenjang kelas I–VI.",
];

const EKSKUL_ITEMS: readonly EkskulItem[] = [
  {
    id: "koding-ai-tik",
    title: "Koding & AI / TIK",
    category: "Teknologi & Digital",
    schedule: "Program Unggulan",
    description:
      "Pengenalan logika pemrograman dasar, literasi komputer, dan kecerdasan artifisial secara menyenangkan di Laboratorium Komputer.",
    icon: Cpu,
  },
  {
    id: "renang",
    title: "Renang",
    category: "Olahraga Air",
    schedule: "Mingguan Terjadwal",
    description:
      "Pelatihan teknik dasar renang, kebugaran jasmani, dan keselamatan air secara terarah bersama pembina di Kolam Renang Sekolah.",
    icon: Waves,
  },
  {
    id: "pramuka",
    title: "Pramuka",
    category: "Kepanduan Wajib",
    schedule: "Hari Kamis",
    description:
      "Pembentukan kemandirian, disiplin, kepemimpinan, kerja sama regu, dan kecintaan terhadap alam serta tanah air.",
    icon: Award,
  },
  {
    id: "seni-budaya-musik",
    title: "Seni Budaya & Musik",
    category: "Seni & Kreativitas",
    schedule: "Minat & Bakat",
    description:
      "Pengembangan bakat seni vokal, gitar, pianika, melukis, dan apresiasi seni budaya untuk persiapan pentas serta FLS2N.",
    icon: Palette,
  },
  {
    id: "olahraga-permainan",
    title: "Olahraga & Permainan",
    category: "Jasmani & Prestasi",
    schedule: "Minat & Bakat",
    description:
      "Pembinaan pencak silat (O2SN), olahraga beregu, dan permainan edukatif untuk melatih sportivitas serta kesehatan tubuh.",
    icon: Trophy,
  },
  {
    id: "klub-literasi",
    title: "Klub Literasi & Taman Baca",
    category: "Akademik & Bahasa",
    schedule: "Penguatan Literasi",
    description:
      "Kegiatan membaca bersama, bercerita (storytelling), menulis kreatif, dan pendampingan lomba bertutur di Taman Baca sekolah.",
    icon: BookOpen,
  },
];

export function KesiswaanContentSection() {
  const [activeTab, setActiveTab] = useState<KesiswaanTab>("tata-tertib");

  return (
    <section className="overflow-x-clip bg-[#F8FAFC] min-h-[calc(100vh-200px)] py-8 sm:py-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Halaman Kesiswaan */}
        <ScrollReveal variant="fade-up" delay={0} duration={500}>
          <header className="text-left">
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1 text-xs font-semibold text-[#1A235C]">
              <Users className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Pengembangan Karakter Siswa</span>
            </div>

            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Kesiswaan, Tata Tertib &amp; Ekstrakurikuler
            </h1>
          </header>
        </ScrollReveal>

        {/* Bilah 4 Tab Kesiswaan */}
        <ScrollReveal variant="fade-up" delay={80} duration={500}>
          <div
            role="tablist"
            aria-label="Kategori Kesiswaan"
            className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-2xl bg-white border border-slate-200/85 p-1.5 shadow-xs"
          >
            {KESISWAAN_TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.key)}
                  className={
                    isActive
                      ? "rounded-xl bg-[#1A235C] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs transition-all duration-200 cursor-pointer"
                      : "rounded-xl px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all duration-200 cursor-pointer"
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Konten Tab Aktif */}
        <div key={activeTab}>
          {/* TAB 1: Tata Tertib */}
          {activeTab === "tata-tertib" && (
            <div role="tabpanel">
              <ScrollReveal variant="fade-up" delay={0} duration={500}>
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <ShieldCheck className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Tata Tertib &amp; Norma Kedisiplinan Siswa
                  </h2>
                </div>
              </ScrollReveal>

              {/* Grid 3 Kartu Tata Tertib */}
              <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
                {DISCIPLINE_RULES.map((group, index) => (
                  <ScrollReveal
                    key={group.id}
                    variant="fade-up"
                    delay={index * 90}
                    duration={550}
                    className="h-full"
                  >
                    <div className="h-full rounded-2xl bg-white border border-slate-200/85 p-6 shadow-xs hover:border-blue-200 hover:shadow-sm transition-all flex flex-col">
                      <span className="inline-flex w-fit rounded-md bg-blue-50 px-3 py-1 text-xs font-bold text-[#1A235C]">
                        {group.badge}
                      </span>

                      <ul className="mt-5 space-y-3.5">
                        {group.items.map((rule) => (
                          <li key={rule} className="flex items-start gap-2.5">
                            <CheckCircle2
                              className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5"
                              strokeWidth={1.75}
                            />
                            <span className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                              {rule}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Banner Callout Kuning Lembut */}
              <ScrollReveal variant="fade-up" delay={140} duration={550}>
                <div className="mt-6 rounded-2xl bg-[#FFFDF2] border border-amber-200/90 px-5 sm:px-6 py-4 sm:py-5 shadow-2xs">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-amber-900">
                    <AlertTriangle
                      className="h-4 w-4 text-amber-600 shrink-0"
                      strokeWidth={1.75}
                    />
                    <h3>Pembinaan Disiplin Positif &amp; Pendampingan Siswa</h3>
                  </div>
                  <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-amber-900/80">
                    Pembinaan kedisiplinan di SD Swasta My Dolphin Christian
                    School mengedepankan pendekatan edukatif, kasih Kristiani,
                    dan bebas hukuman fisik. Pelanggaran ringan dibina melalui
                    teguran ramah dan refleksi bersama wali kelas, sedangkan
                    pelanggaran berulang ditindaklanjuti melalui komunikasi
                    serta pendampingan bersama orang tua/wali murid demi tumbuh
                    kembang karakter terbaik siswa.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          )}

          {/* TAB 2: Prestasi */}
          {activeTab === "prestasi" && (
            <div role="tabpanel">
              <ScrollReveal variant="fade-up" delay={0} duration={500}>
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Trophy className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Prestasi &amp; Capaian Siswa
                  </h2>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="fade-up" delay={80} duration={550}>
                <div className="mt-5 rounded-2xl bg-white border border-slate-200/85 p-6 sm:p-8 shadow-xs">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-50 border border-amber-200/80 px-3 py-1 text-xs font-bold text-amber-700">
                        <Award className="h-3.5 w-3.5" strokeWidth={1.75} />
                        <span>Capaian Akademik &amp; Non-Akademik</span>
                      </span>
                      <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-slate-900">
                        35+ Juara &amp; Penghargaan Siswa
                      </h3>
                      <p className="mt-1.5 max-w-2xl text-xs sm:text-sm text-slate-600 leading-relaxed">
                        Capaian peserta didik SD Swasta My Dolphin Christian
                        School pada berbagai ajang kejuaraan tingkat kecamatan
                        hingga Kota Bandar Lampung di bidang sains, seni budaya,
                        bahasa, dan olahraga.
                      </p>
                    </div>

                    <div className="shrink-0 rounded-2xl bg-[#1A235C] px-5 py-4 text-center text-white">
                      <p className="text-2xl sm:text-3xl font-extrabold tabular-nums text-amber-300">
                        35+
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold tracking-wider uppercase text-blue-100">
                        Juara &amp; Penghargaan
                      </p>
                    </div>
                  </div>

                  {/* Capaian Rapor Pendidikan 2025 */}
                  <div className="mt-6">
                    <p className="text-xs font-bold tracking-wider uppercase text-slate-500">
                      Capaian Rapor Pendidikan 2025
                    </p>
                    <div className="mt-3.5 grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                      {RAPOR_PENDIDIKAN_HIGHLIGHTS.map((item, index) => (
                        <ScrollReveal
                          key={item.title}
                          variant="fade-up"
                          delay={index * 70}
                          duration={480}
                          className="h-full"
                        >
                          <div className="h-full rounded-xl bg-slate-50/75 border border-slate-200/80 p-4 flex flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <h4 className="text-sm font-extrabold text-slate-900">
                                  {item.title}
                                </h4>
                                <span className="shrink-0 rounded-md bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                                  {item.status}
                                </span>
                              </div>
                              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                                {item.detail}
                              </p>
                            </div>
                          </div>
                        </ScrollReveal>
                      ))}
                    </div>
                  </div>

                  {/* Catatan Pembaruan Arsip */}
                  <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-3.5 text-xs text-slate-500 leading-relaxed">
                    Daftar rincian nama pemenang, cabang lomba, dan tahun
                    kejuaraan siap diperbarui secara berkala mengikuti arsip
                    resmi SD Swasta My Dolphin Christian School.
                  </div>
                </div>
              </ScrollReveal>
            </div>
          )}

          {/* TAB 3: Karakter 5S */}
          {activeTab === "karakter" && (
            <div role="tabpanel">
              <ScrollReveal variant="fade-up" delay={0} duration={500}>
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <HeartHandshake className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Pembiasaan Budaya 5S &amp; Karakter Kristiani
                  </h2>
                </div>
              </ScrollReveal>

              {/* Grid 5 Kartu Pilar 5S */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
                {KARAKTER_5S_ITEMS.map((pillar, index) => (
                  <ScrollReveal
                    key={pillar.title}
                    variant="fade-up"
                    delay={index * 65}
                    duration={500}
                    className="h-full"
                  >
                    <div className="h-full rounded-2xl bg-white border border-slate-200/85 p-5 shadow-xs hover:border-blue-200 hover:shadow-sm transition-all flex flex-col">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 border border-blue-100 text-xs font-extrabold text-[#1A235C] tabular-nums">
                        {pillar.letter}
                      </span>
                      <h3 className="mt-3.5 text-base font-extrabold text-slate-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Kartu Program Pembiasaan Harian */}
              <ScrollReveal variant="fade-up" delay={140} duration={550}>
                <div className="mt-5 rounded-2xl bg-white border border-slate-200/85 p-6 shadow-xs">
                  <span className="inline-flex w-fit rounded-md bg-emerald-50 border border-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    Program Pembiasaan Harian &amp; Rohani
                  </span>
                  <h3 className="mt-3 text-base sm:text-lg font-extrabold text-slate-900">
                    Membentuk Pribadi Takut akan Tuhan, Disiplin &amp; Peduli
                    Sesama
                  </h3>

                  <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {DAILY_HABITUATION_ITEMS.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5"
                          strokeWidth={1.75}
                        />
                        <span className="text-xs sm:text-[13px] leading-relaxed text-slate-600">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          )}

          {/* TAB 4: Ekstrakurikuler */}
          {activeTab === "ekskul" && (
            <div role="tabpanel">
              <ScrollReveal variant="fade-up" delay={0} duration={500}>
                <div className="mt-8 flex items-center gap-3">
                  <span className="h-9 w-9 rounded-xl bg-[#1A235C] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Kegiatan Ekstrakurikuler &amp; Pengembangan Bakat
                  </h2>
                </div>
              </ScrollReveal>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
                {EKSKUL_ITEMS.map((item, index) => {
                  const ItemIcon = item.icon;
                  return (
                    <ScrollReveal
                      key={item.id}
                      variant="fade-up"
                      delay={index * 75}
                      duration={500}
                      className="h-full"
                    >
                      <article className="h-full rounded-2xl bg-white border border-slate-200/85 p-6 shadow-xs hover:border-blue-200 hover:shadow-sm transition-all flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="h-10 w-10 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center text-[#1A235C] shrink-0">
                              <ItemIcon
                                className="h-5 w-5"
                                strokeWidth={1.75}
                              />
                            </span>
                            <span className="rounded-lg bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#1A235C] whitespace-nowrap">
                              {item.schedule}
                            </span>
                          </div>

                          <p className="mt-4 text-[11px] font-bold tracking-wider uppercase text-emerald-700">
                            {item.category}
                          </p>
                          <h3 className="mt-1 text-base font-extrabold text-slate-900 leading-snug">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </article>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
