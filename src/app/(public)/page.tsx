import Link from "next/link";
import {
  BellRing,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileCheck2,
  KeyRound,
  MapPin,
  SearchCheck,
  ShieldCheck,
  UserPlus,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroBanner } from "@/components/home/HeroBanner";

const ALUR_STEPS = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Isi Formulir Daring",
    desc: "Orang tua melengkapi biodata calon siswa, data orang tua, dan nomor WhatsApp aktif tanpa perlu membuat akun.",
  },
  {
    step: "02",
    icon: FileCheck2,
    title: "Unggah Berkas Wajib",
    desc: "Unggah scan atau foto Akta Kelahiran, Kartu Keluarga, KTP Orang Tua, serta Pas Foto 3x4 berformat JPG/PNG/PDF.",
  },
  {
    step: "03",
    icon: KeyRound,
    title: "Terima Kode & PIN",
    desc: "Sistem menerbitkan Kode Pendaftaran dan PIN 6 Digit di layar konfirmasi serta mengirimkannya ke WhatsApp.",
  },
  {
    step: "04",
    icon: BellRing,
    title: "Verifikasi & Pengumuman",
    desc: "Tata Usaha memverifikasi keabsahan berkas dan mengirimkan pembaruan status serta jadwal observasi via WhatsApp.",
  },
];

const SYARAT_BERKAS = [
  "Calon peserta didik kelas 1 SD berusia minimal 6 tahun per 1 Juli 2027.",
  "Akta Kelahiran calon siswa (scan/foto asli, maks. 4MB).",
  "Kartu Keluarga (KK) terbaru yang mencantumkan nama calon siswa.",
  "KTP Orang Tua / Wali yang masih berlaku.",
  "Pas Foto berwarna ukuran 3x4 latar belakang merah atau biru.",
  "Surat Keterangan TK / PAUD (opsional apabila berasal dari TK/PAUD).",
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F4F6F9] text-slate-900">
      <Navbar />

      <main>
        <HeroBanner />

        {/* Badge Kepercayaan */}
        <div className="mx-auto max-w-[1140px] px-4 pb-8 sm:px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-700 shadow-2xs">
            <ShieldCheck
              className="h-4 w-4 text-blue-700"
              strokeWidth={1.75}
            />
            <span>Portal Resmi Pendidikan Terakreditasi A</span>
          </div>
        </div>

        {/* Kontainer Section Bawah */}
        <div className="mx-auto max-w-[1140px] space-y-8 px-4 pb-16 sm:px-6">
          {/* Section #profil */}
          <section
            id="profil"
            className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-700">
                <Building2 className="h-4 w-4" strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="text-lg font-bold tracking-tight text-[#16286B] sm:text-xl">
                  Profil SD My Dolphin Christian School
                </h2>
                <p className="text-xs text-slate-500">
                  Pendidikan Dasar Kristen Terakreditasi A — Bandar Lampung
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-6 md:grid-cols-12">
              <div className="space-y-3 text-sm leading-relaxed text-slate-600 md:col-span-8">
                <p>
                  SD My Dolphin Christian School berkomitmen menghadirkan
                  pendidikan dasar yang unggul dalam karakter Kristiani,
                  kecakapan akademik, serta keterbukaan berpikir sesuai motto
                  sekolah{" "}
                  <strong className="font-semibold text-slate-800">
                    &ldquo;Let&apos;s Open Your Mind With Us&rdquo;
                  </strong>
                  .
                </p>
                <p>
                  Melalui Portal Sistem Penerimaan Murid Baru (SPMB) Tahun
                  Ajaran 2027/2028, seluruh proses pendaftaran, pengumpulan
                  berkas, dan pemantauan status verifikasi dirancang ringkas agar
                  dapat diakses langsung oleh orang tua dari rumah.
                </p>
              </div>

              <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700 md:col-span-4">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="font-semibold text-slate-900">
                      Lokasi Sekolah
                    </p>
                    <p className="mt-0.5 text-slate-600">
                      Kota Bandar Lampung, Provinsi Lampung
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                    strokeWidth={1.75}
                  />
                  <div>
                    <p className="font-semibold text-slate-900">
                      Jam Layanan Tata Usaha
                    </p>
                    <p className="mt-0.5 text-slate-600 tabular-nums">
                      Senin – Jumat, 07.30 – 14.30 WIB
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section #alur-syarat */}
          <section
            id="alur-syarat"
            className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-700">
                <FileCheck2 className="h-4 w-4" strokeWidth={1.75} />
              </div>
              <div>
                <h2 className="text-lg font-bold tracking-tight text-[#16286B] sm:text-xl">
                  Alur Pendaftaran & Persyaratan SPMB 2027
                </h2>
                <p className="text-xs text-slate-500">
                  Tahapan pendaftaran daring dan dokumen yang perlu disiapkan
                </p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ALUR_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-blue-700 tabular-nums">
                        LANGKAH {item.step}
                      </span>
                      <Icon
                        className="h-4 w-4 text-[#16286B]"
                        strokeWidth={1.75}
                      />
                    </div>
                    <h3 className="mt-2.5 text-sm font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-sm font-semibold text-[#16286B]">
                  Persyaratan Usia & Berkas
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-slate-600 sm:text-sm">
                  {SYARAT_BERKAS.map((syarat) => (
                    <li key={syarat} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                        strokeWidth={1.75}
                      />
                      <span>{syarat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-center gap-2">
                  <CalendarDays
                    className="h-4 w-4 text-blue-700"
                    strokeWidth={1.75}
                  />
                  <h3 className="text-sm font-semibold text-[#16286B]">
                    Jadwal Penerimaan Tahun Ajaran 2027/2028
                  </h3>
                </div>
                <div className="mt-3 space-y-3 text-xs text-slate-600 tabular-nums sm:text-sm">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <p className="font-semibold text-slate-900">
                      Gelombang I (Aktif)
                    </p>
                    <p className="mt-0.5">
                      Pendaftaran & Unggah Berkas: Oktober – Desember 2026
                    </p>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                    <p className="font-semibold text-slate-900">Gelombang II</p>
                    <p className="mt-0.5">
                      Pendaftaran & Unggah Berkas: Januari – Maret 2027
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Section #daftar-spmb */}
          <section
            id="daftar-spmb"
            className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-700">
                  <UserPlus className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div>
                  <h2 className="text-lg font-bold tracking-tight text-[#16286B] sm:text-xl">
                    Formulir Pendaftaran SPMB 2027
                  </h2>
                  <p className="text-xs text-slate-500">
                    Pendaftaran calon siswa baru langsung tanpa perlu membuat
                    akun
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800">
                Modul Pendaftaran Segera Hadir
              </span>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
              <p>
                Area ini disiapkan untuk formulir pengisian biodata calon siswa,
                data orang tua/wali, nomor WhatsApp aktif, serta unggah berkas
                persyaratan secara daring. Setelah dikirim, orang tua akan
                memperoleh{" "}
                <strong className="font-semibold text-slate-800">
                  Kode Pendaftaran
                </strong>{" "}
                dan{" "}
                <strong className="font-semibold text-slate-800">
                  PIN 6 Digit
                </strong>{" "}
                untuk memantau hasil verifikasi.
              </p>
            </div>
          </section>

          {/* Section #cek-status */}
          <section
            id="cek-status"
            className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-700">
                  <SearchCheck className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div>
                  <h2 className="text-lg font-bold tracking-tight text-[#16286B] sm:text-xl">
                    Cek Status & Revisi Berkas
                  </h2>
                  <p className="text-xs text-slate-500">
                    Pantau progres verifikasi Tata Usaha menggunakan Kode
                    Pendaftaran dan PIN
                  </p>
                </div>
              </div>

              <Link
                href="/login"
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                Portal Login Staf Sekolah →
              </Link>
            </div>

            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-600">
              <p>
                Orang tua dapat memeriksa status kelengkapan setiap dokumen
                (Menunggu Review, Valid, atau Revisi), membaca catatan perbaikan
                dari staf Tata Usaha, serta mengunggah ulang berkas perbaikan
                menggunakan{" "}
                <strong className="font-semibold text-slate-800">
                  Kode Pendaftaran
                </strong>{" "}
                dan{" "}
                <strong className="font-semibold text-slate-800">
                  PIN 6 Digit
                </strong>
                .
              </p>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
          © {new Date().getFullYear()} SD My Dolphin Christian School Bandar
          Lampung — Portal Resmi SPMB
        </div>
      </footer>
    </div>
  );
}
