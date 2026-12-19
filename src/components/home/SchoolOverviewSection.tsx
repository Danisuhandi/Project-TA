import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  MapPin,
  Search,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Separator } from "@/components/ui/separator";

const KEUNGGULAN_ITEMS = [
  "Kurikulum Merdeka",
  "Terakreditasi B",
  "Berprestasi & Berkarakter",
] as const;

export function SchoolOverviewSection() {
  return (
    <section
      id="profil"
      className="w-full scroll-mt-24 bg-[#FAFAFB] py-12 sm:py-16"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 xl:gap-16">
        {/* Kolom Kiri: Narasi Utama & Keunggulan Sekolah */}
        <ScrollReveal variant="fade-right" delay={0} className="lg:col-span-7">
          <Badge variant="subtle" className="px-3 py-1 text-xs font-semibold">
            <ShieldCheck
              className="h-3.5 w-3.5 shrink-0 text-[#1B347A]"
              strokeWidth={1.75}
            />
            <span>Portal Resmi Pendidikan Terakreditasi B</span>
          </Badge>

          <h2 className="mt-5 text-3xl leading-[1.15] font-extrabold tracking-tight text-zinc-950 sm:text-4xl lg:text-[42px]">
            Pusat Keunggulan Pendidikan &amp; Smart SPMB Terintegrasi
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            Pendidikan dasar berlandaskan karakter Kristiani, IPTEK, dan seni
            budaya dengan Kurikulum Merdeka serta layanan SPMB online.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/spmb?tab=daftar"
              className={buttonVariants({
                variant: "default",
                size: "lg",
              })}
            >
              <span>Daftar SPMB Sekarang</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>

            <Link
              href="/spmb?tab=cek-status"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
              })}
            >
              <Search className="h-4 w-4 text-zinc-600" strokeWidth={1.75} />
              <span>Cek Status Pendaftaran</span>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-zinc-600">
            {KEUNGGULAN_ITEMS.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#1B347A]"
                  strokeWidth={1.75}
                />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </ScrollReveal>

        {/* Kolom Kanan: Kartu Identitas Resmi Sekolah */}
        <ScrollReveal
          variant="fade-left"
          delay={140}
          className="w-full lg:col-span-5 lg:ml-auto lg:max-w-[460px]"
        >
          <Card variant="elevated" className="p-6">
            {/* Header Kartu */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <Image
                  src="/images/P1RB.png"
                  alt="Logo SD My Dolphin Christian School"
                  width={44}
                  height={44}
                  unoptimized
                  className="h-11 w-11 shrink-0 object-contain"
                />
                <div>
                  <p className="text-sm leading-snug font-bold tracking-tight text-zinc-950">
                    SD My Dolphin Christian School
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-500">NPSN 10814985</p>
                </div>
              </div>

              <Badge variant="success">Aktif</Badge>
            </div>

            <Separator className="my-5" />

            {/* Dua Kotak Informasi Sekolah */}
            <div className="space-y-3">
              <div className="flex items-start gap-3 rounded-xl border border-zinc-200/75 bg-zinc-50/80 p-3.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1B347A]"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-xs font-semibold text-zinc-900">
                    Lokasi Sekolah
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                    Jl. Selat Malaka III Gg. Selat Sunda IV No. 9, Kec.
                    Panjang, Kota Bandar Lampung
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-zinc-200/75 bg-zinc-50/80 p-3.5">
                <BookOpenCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1B347A]"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-xs font-semibold text-zinc-900">
                    Kurikulum &amp; Rapor Pendidikan 2025
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                    Kurikulum Merdeka dengan predikat Baik pada Numerasi,
                    Karakter, Keamanan, dan Kebinekaan
                  </p>
                </div>
              </div>
            </div>

            {/* Blok Info SPMB */}
            <div className="mt-4 rounded-xl border border-[#1E3A8A]/25 bg-gradient-to-br from-[#101F4D] via-[#152963] to-[#1C357C] p-4 text-white">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-white tabular-nums">
                  Tahun Ajaran 2027/2028
                </p>
                <span className="rounded-md border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-blue-100">
                  SPMB Dibuka
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-blue-100/85">
                Pendaftaran daring jenjang PG, TK, dan SD dengan verifikasi
                berkas digital dan notifikasi otomatis.
              </p>
            </div>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  );
}
