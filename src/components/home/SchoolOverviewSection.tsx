import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  SearchCheck,
} from "lucide-react";

const KEUNGGULAN_ITEMS = [
  "Kurikulum Merdeka",
  "Terakreditasi A",
  "Tenaga Pendidik Berpengalaman",
] as const;

export function SchoolOverviewSection() {
  return (
    <section id="profil" className="w-full scroll-mt-24 bg-[#F4F6F9] py-10 sm:py-14">
      <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Kolom Kiri — Pengenalan & Tombol Aksi */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-800">
            <CheckCircle2
              className="h-4 w-4 text-blue-700"
              strokeWidth={1.75}
            />
            <span>Portal Resmi Pendidikan Terakreditasi A</span>
          </div>

          <h2 className="mt-5 text-3xl leading-[1.15] font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px]">
            Pusat Keunggulan Pendidikan &amp; Smart SPMB Terintegrasi
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            SD My Dolphin Christian School menyelenggarakan pendidikan dasar
            berkualitas berlandaskan nilai karakter Kristiani, penguasaan
            literasi dan teknologi, serta layanan Penerimaan Murid Baru (SPMB)
            berbasis web yang transparan dan mudah diakses.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <Link
              href="#daftar-spmb"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1B3180] px-5 py-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#14235C] sm:text-sm"
            >
              <span>Daftar SPMB Sekarang</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>

            <Link
              href="#cek-status"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-white px-5 py-3 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:bg-slate-50 sm:text-sm"
            >
              <SearchCheck
                className="h-4 w-4 text-slate-600"
                strokeWidth={1.75}
              />
              <span>Cek Status Pendaftaran</span>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-600">
            {KEUNGGULAN_ITEMS.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-blue-700"
                  strokeWidth={1.75}
                />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Kolom Kanan — Kartu Profil Sekolah */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/60 sm:p-7">
            {/* Header Kartu */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200/70 bg-slate-50 p-1.5">
                  <Image
                    src="/images/P1RB.png"
                    alt="Logo SD My Dolphin Christian School"
                    width={40}
                    height={40}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-sm font-extrabold leading-snug tracking-tight text-slate-900 uppercase">
                    SD MY DOLPHIN CHRISTIAN SCHOOL
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Jenjang Sekolah Dasar (SD)
                  </p>
                </div>
              </div>

              <span className="shrink-0 rounded-md border border-emerald-200/80 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                Aktif
              </span>
            </div>

            <hr className="my-5 border-slate-100" />

            {/* Dua Kotak Informasi Sekolah */}
            <div className="space-y-3">
              <div className="flex items-start gap-3 rounded-xl border border-slate-200/60 bg-slate-50/90 p-3.5">
                <Building2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3180]"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    Lokasi Sekolah
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    Kota Bandar Lampung, Provinsi Lampung
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200/60 bg-slate-50/90 p-3.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1B3180]"
                  strokeWidth={1.75}
                />
                <div>
                  <p className="text-xs font-bold text-slate-800">
                    Status Akreditasi
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Terakreditasi A (Unggul) BAN-S/M
                  </p>
                </div>
              </div>
            </div>

            {/* Banner Biru Tua di Bagian Bawah Kartu */}
            <div className="mt-4 rounded-xl bg-gradient-to-r from-[#16286B] to-[#1B3180] p-4 text-white">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-white tabular-nums">
                  Tahun Ajaran 2027/2028
                </p>
                <span className="rounded-md border border-white/20 bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-blue-100">
                  SPMB Dibuka
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-blue-100/90">
                Penyelenggaraan penerimaan peserta didik baru secara daring
                dengan layanan verifikasi digital, Chatbot AI 24 jam, dan
                notifikasi otomatis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
