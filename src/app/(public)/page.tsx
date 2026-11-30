import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Bot,
  CheckCircle2,
  ClipboardList,
  FileUp,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const steps = [
    {
      icon: ClipboardList,
      title: "1. Buat Akun & Isi Biodata",
      desc: "Daftarkan akun wali murid dan lengkapi data calon siswa beserta data orang tua secara online.",
    },
    {
      icon: FileUp,
      title: "2. Unggah Berkas Persyaratan",
      desc: "Unggah Akta Kelahiran, Kartu Keluarga, Pas Foto, KTP Orang Tua, dan dokumen pendukung lainnya.",
    },
    {
      icon: ShieldCheck,
      title: "3. Verifikasi Panitia SPMB",
      desc: "Panitia sekolah memeriksa kelengkapan biodata dan keabsahan dokumen secara terpusat.",
    },
    {
      icon: BellRing,
      title: "4. Notifikasi WhatsApp Otomatis",
      desc: "Dapatkan pemberitahuan status kelulusan dan hasil verifikasi langsung ke WhatsApp orang tua.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-sky-100 bg-gradient-to-b from-white via-sky-50/70 to-sky-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-white px-4 py-1.5 text-xs font-semibold text-blue-600 shadow-xs">
              <Bot className="h-4 w-4" />
              SPMB Tahun Ajaran 2026/2027 Telah Dibuka
            </span>
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Smart Student Admission System{" "}
              <span className="text-blue-600">SD My Dolphin Christian School</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Sistem Penerimaan Murid Baru terpadu berbasis web dengan dukungan{" "}
              <strong className="text-blue-700">Chatbot AI Gemini</strong> untuk
              layanan informasi 24/7 serta{" "}
              <strong className="text-blue-700">Notifikasi WhatsApp Otomatis</strong>{" "}
              bagi orang tua calon siswa.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/login">
                <Button
                  size="lg"
                  className="bg-blue-600 px-7 text-white shadow-md hover:bg-blue-700"
                >
                  Daftar Siswa Baru
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/#alur">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-sky-200 bg-white text-blue-700 hover:bg-sky-50"
                >
                  Pelajari Alur Pendaftaran
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Alur Pendaftaran */}
      <section id="alur" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Alur Pendaftaran Online SPMB
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Proses pendaftaran mudah, transparan, dan dapat dipantau secara
              real-time dari rumah.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-blue-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Keunggulan */}
      <section className="border-t border-sky-100 bg-white py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-8 sm:flex sm:items-center sm:justify-between">
            <div className="max-w-xl">
              <h3 className="text-xl font-bold text-blue-700">
                Butuh Bantuan Informasi Pendaftaran?
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Gunakan tombol <strong>Tanya AI SPMB</strong> di pojok kanan
                bawah untuk bertanya kapan saja seputar syarat, jadwal, dan
                biaya masuk SD My Dolphin Christian School.
              </p>
              <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  Jawaban instan berbasis informasi resmi sekolah
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-blue-600" />
                  Status verifikasi berkas terhubung otomatis ke WhatsApp
                </li>
              </ul>
            </div>
            <div className="mt-6 shrink-0 sm:mt-0">
              <Link href="/login">
                <Button className="bg-blue-600 text-white hover:bg-blue-700">
                  Mulai Pendaftaran Sekarang
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
