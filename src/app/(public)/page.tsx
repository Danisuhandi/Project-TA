import {
  BellRing,
  Calendar,
  ClipboardList,
  KeyRound,
  SearchCheck,
  ShieldCheck,
} from "lucide-react";
import { PortalTabs } from "@/components/public/PortalTabs";

const STEPS = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Isi Formulir & Berkas",
    desc: "Lengkapi biodata calon siswa, kontak WhatsApp orang tua, serta unggah 4 berkas wajib.",
  },
  {
    number: "02",
    icon: KeyRound,
    title: "Simpan Kode & PIN",
    desc: "Sistem menerbitkan Kode Pendaftaran dan PIN 6 Digit di layar dan melalui WhatsApp.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Verifikasi Tata Usaha",
    desc: "Staf Tata Usaha memeriksa keabsahan berkas dan mengirimkan pembaruan status.",
  },
  {
    number: "04",
    icon: SearchCheck,
    title: "Pantau & Revisi Daring",
    desc: "Cek progres verifikasi atau unggah ulang berkas revisi menggunakan Kode dan PIN.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Strip Informatif */}
      <section className="border-b border-slate-200 bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-900 tabular-nums">
                <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>
                  Tahun Ajaran 2027/2028 • Gelombang I Aktif (Okt – Des 2026)
                </span>
              </div>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Portal Pendaftaran Murid Baru (SPMB)
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Pendaftaran calon siswa baru SD My Dolphin Christian School
                dilakukan langsung tanpa perlu membuat akun. Lengkapi formulir
                atau pantau status verifikasi menggunakan Kode Pendaftaran dan
                PIN 6 Digit.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
              <BellRing
                className="h-4 w-4 shrink-0 text-blue-700"
                strokeWidth={1.75}
              />
              <span>
                Notifikasi hasil verifikasi dikirim otomatis ke WhatsApp orang
                tua.
              </span>
            </div>
          </div>

          {/* 4 Langkah Singkat */}
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                      LANGKAH {step.number}
                    </span>
                    <Icon
                      className="h-4 w-4 text-blue-900"
                      strokeWidth={1.75}
                    />
                  </div>
                  <h2 className="mt-2 text-sm font-semibold text-slate-900">
                    {step.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Area Utama 2 Tab Orang Tua */}
      <section className="py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <PortalTabs />
        </div>
      </section>
    </div>
  );
}
