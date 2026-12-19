import {
  CheckCircle2,
  FileText,
  FolderCheck,
  GraduationCap,
  Info,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AGE_REQUIREMENTS, REQUIRED_DOCUMENTS } from "./data/alur-syarat-data";

export function RequirementsSection() {
  return (
    <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
      <ScrollReveal
        variant="fade-right"
        delay={60}
        duration={550}
        className="h-full lg:col-span-5"
      >
        <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-6 shadow-xs">
          <div>
            <SectionHeading
              icon={GraduationCap}
              title="Ketentuan Umum & Usia"
              bordered
            />

            <ul className="mt-5 space-y-4">
              {AGE_REQUIREMENTS.map((req) => (
                <li key={req.title} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                    strokeWidth={1.75}
                  />
                  <p className="text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                    <span className="font-bold text-slate-900">
                      {req.title}:
                    </span>{" "}
                    {req.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-200/90 bg-[#FFFDF2] p-3.5 text-xs text-amber-900/85">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
              strokeWidth={1.75}
            />
            <p className="leading-relaxed">
              Tidak dipersyaratkan tes membaca, menulis, atau berhitung
              (calistung) sebagai syarat penerimaan kelas I SD.
            </p>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal
        variant="fade-left"
        delay={100}
        duration={550}
        className="h-full lg:col-span-7"
      >
        <div className="h-full rounded-2xl border border-slate-200/85 bg-white p-6 shadow-xs">
          <SectionHeading
            icon={FolderCheck}
            title="Berkas Persyaratan Pendaftaran"
            bordered
            rightSlot={
              <span className="rounded-lg border border-blue-100 bg-blue-50 px-2.5 py-1 text-[11px] font-bold text-[#1A235C]">
                Format JPG / PNG / PDF (Maks. 2MB)
              </span>
            }
          />

          <ul className="mt-2 divide-y divide-slate-100">
            {REQUIRED_DOCUMENTS.map((doc) => (
              <li
                key={doc.id}
                className="flex items-start justify-between gap-4 py-3.5"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/75 bg-slate-50 text-[#1A235C]">
                    <FileText className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs leading-snug font-bold text-slate-900 sm:text-sm">
                      {doc.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                      {doc.description}
                    </p>
                  </div>
                </div>

                <span
                  className={
                    doc.status === "Wajib"
                      ? "shrink-0 rounded-md border border-rose-200/80 bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold text-rose-700"
                      : "shrink-0 rounded-md border border-amber-200/80 bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700"
                  }
                >
                  {doc.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </div>
  );
}
