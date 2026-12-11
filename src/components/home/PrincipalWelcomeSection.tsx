import Image from "next/image";
import { Award, CheckCircle2 } from "lucide-react";

export function PrincipalWelcomeSection() {
  return (
    <section className="w-full bg-[#F4F6F9] pb-12 sm:pb-16">
      <div className="mx-auto max-w-[1140px] space-y-6 px-4 sm:px-6">
        {/* Kartu 1 — Banner Capaian Prestasi (Horizontal Split) */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm sm:flex-row">
          {/* Blok Kiri — Aksen Biru Tua */}
          <div className="flex shrink-0 items-center gap-4 bg-gradient-to-br from-[#1B3180] via-[#162768] to-[#0F1B4C] p-6 text-white sm:w-[270px]">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
              <Award className="h-6 w-6 text-blue-200" strokeWidth={1.75} />
            </div>
            <div>
              <span className="block text-[11px] font-semibold tracking-wider text-blue-200 uppercase">
                CAPAIAN PRESTASI
              </span>
              <span className="mt-0.5 block text-2xl font-extrabold tracking-tight text-white tabular-nums sm:text-3xl">
                25+
              </span>
            </div>
          </div>

          {/* Blok Kanan — Konten Putih */}
          <div className="flex flex-1 flex-col justify-center bg-white p-6 sm:px-8 sm:py-6">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Prestasi Akademik, Sains &amp; Seni Siswa
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Capaian prestasi peserta didik SD My Dolphin Christian School di
              bidang akademik, olimpiade sains, olahraga, dan seni budaya
              tingkat kota hingga nasional.
            </p>
          </div>
        </div>

        {/* Kartu 2 — Sambutan Kepala Sekolah */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10">
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12">
            {/* Kolom Kiri — Bingkai Foto & Identitas Pimpinan */}
            <div className="flex flex-col items-center text-center md:col-span-4 lg:col-span-3">
              <div className="relative flex h-56 w-44 flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-b from-blue-50 to-slate-100 shadow-2xs sm:h-60 sm:w-48">
                <Image
                  src="/images/P4.jpg"
                  alt="Kepala SD My Dolphin Christian School"
                  fill
                  unoptimized
                  className="object-cover object-top"
                />
                <div className="absolute right-3 bottom-3 z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white p-1 shadow-xs">
                  <Image
                    src="/images/P1RB.png"
                    alt="Logo SD My Dolphin Christian School"
                    width={28}
                    height={28}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              <div className="mt-3.5">
                <p className="text-sm font-bold text-slate-900">
                  Kepala SD My Dolphin
                </p>
                <p className="mt-0.5 text-xs text-slate-600">
                  SD My Dolphin Christian School
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Kota Bandar Lampung
                </p>
              </div>
            </div>

            {/* Kolom Kanan — Teks Sambutan */}
            <div className="md:col-span-8 lg:col-span-9">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800">
                <CheckCircle2
                  className="h-3.5 w-3.5 text-blue-700"
                  strokeWidth={1.75}
                />
                <span>Sambutan Kepala Sekolah</span>
              </div>

              <h2 className="mt-4 text-2xl leading-snug font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Mewujudkan Generasi Berkarakter Kristiani, Cerdas, dan Berdaya
                Saing
              </h2>

              <p className="mt-4 text-xs font-medium text-slate-700 sm:text-sm">
                Salam Sejahtera bagi kita semua,
              </p>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Selamat datang di Portal Resmi Smart SPMB SD My Dolphin
                Christian School. Di era transformasi digital saat ini, kami
                berkomitmen menghadirkan layanan penerimaan murid baru yang
                modern, transparan, dan mudah diakses oleh setiap orang tua.
                Melalui kurikulum yang adaptif, pembinaan karakter Kristiani,
                serta pendampingan tenaga pendidik berpengalaman, kami siap
                mendampingi putra-putri Anda bertumbuh menjadi generasi unggul
                dan berakhlak mulia.
              </p>

              <p className="mt-4 text-xs font-medium text-slate-700 sm:text-sm">
                Tuhan memberkati langkah pendidikan putra-putri kita semua.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
