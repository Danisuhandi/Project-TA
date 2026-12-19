"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Send, UserPlus } from "lucide-react";
import type { SpmbTabKey } from "@spmb/shared";
import { PageSectionHeader } from "@/components/shared/PageSectionHeader";
import { DaftarSidebar } from "./DaftarSidebar";
import { DaftarStepIndicator } from "./DaftarStepIndicator";
import { DaftarSuccessCard } from "./DaftarSuccessCard";
import { Step1StudentData } from "./Step1StudentData";
import { Step2ParentData } from "./Step2ParentData";
import { Step3DocumentUploads } from "./Step3DocumentUploads";
import { Step4ReviewSubmit } from "./Step4ReviewSubmit";
import { useDaftarForm } from "./useDaftarForm";

interface DaftarSPMBSectionProps {
  embedded?: boolean;
  onSwitchTab?: (tab: SpmbTabKey) => void;
}

export function DaftarSPMBSection({
  embedded = false,
  onSwitchTab,
}: DaftarSPMBSectionProps) {
  const formCardRef = useRef<HTMLDivElement | null>(null);
  const form = useDaftarForm(formCardRef);

  const content = (
    <>
      {!embedded ? (
        <div className="print:hidden">
          <PageSectionHeader
            badgeLabel="SPMB Tahun Ajaran 2026/2027"
            badgeIcon={UserPlus}
            title="Formulir Pendaftaran Murid Baru"
            subtitle="Lengkapi data calon siswa, orang tua/wali, serta unggah berkas persyaratan dengan benar untuk mendapatkan nomor registrasi resmi."
          />
        </div>
      ) : null}

      <div ref={formCardRef} />

      {form.submittedRecord ? (
        <DaftarSuccessCard
          embedded={embedded}
          submittedRecord={form.submittedRecord}
          copiedRegNumber={form.copiedRegNumber}
          onCopyRegNumber={form.handleCopyRegNumber}
          onResetAll={form.handleResetAll}
          onSwitchTab={onSwitchTab}
        />
      ) : (
        <>
          <DaftarStepIndicator
            embedded={embedded}
            step={form.step}
            maxReachedStep={form.maxReachedStep}
            onJumpToStep={form.handleJumpToStep}
          />

          <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-7">
            <div className="lg:col-span-8">
              <div
                key={form.step}
                className="rounded-2xl border border-slate-200/85 bg-white p-5 shadow-xs sm:p-7"
              >
                {form.step === 1 ? (
                  <Step1StudentData
                    formData={form.formData}
                    errors={form.errors}
                    updateField={form.updateField}
                    toggleProgramMinat={form.toggleProgramMinat}
                  />
                ) : null}

                {form.step === 2 ? (
                  <Step2ParentData
                    formData={form.formData}
                    errors={form.errors}
                    updateField={form.updateField}
                    onSameAddressToggle={form.handleSameAddressToggle}
                    onManualParentAddressChange={
                      form.handleManualParentAddressChange
                    }
                  />
                ) : null}

                {form.step === 3 ? (
                  <Step3DocumentUploads
                    uploads={form.uploads}
                    errors={form.errors}
                    dragOverKey={form.dragOverKey}
                    setDragOverKey={form.setDragOverKey}
                    onFileAssign={form.handleFileAssign}
                    onFileRemove={form.handleFileRemove}
                  />
                ) : null}

                {form.step === 4 ? (
                  <Step4ReviewSubmit
                    formData={form.formData}
                    uploads={form.uploads}
                    errors={form.errors}
                    submitError={form.submitError}
                    onJumpToStep={form.handleJumpToStep}
                    onToggleAgreement={(checked) =>
                      form.updateField("setujuPernyataan", checked)
                    }
                  />
                ) : null}

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                  {form.step > 1 ? (
                    <button
                      type="button"
                      onClick={form.handlePrevStep}
                      disabled={form.isSubmitting}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50 sm:px-4 sm:text-sm"
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
                      <span>Kembali</span>
                    </button>
                  ) : (
                    <span className="text-xs text-slate-400">
                      <span className="text-rose-500">*</span> Wajib diisi
                    </span>
                  )}

                  {form.step < 4 ? (
                    <button
                      type="button"
                      onClick={form.handleNextStep}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#003696] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#002875] sm:text-sm"
                    >
                      <span>Lanjut</span>
                      <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={form.handleSubmitRegistration}
                      disabled={form.isSubmitting}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#003696] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#002875] disabled:cursor-not-allowed disabled:opacity-60 sm:px-6 sm:text-sm"
                    >
                      <Send className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                      <span>
                        {form.isSubmitting
                          ? "Mengirim..."
                          : "Kirim Pendaftaran"}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            <DaftarSidebar onSwitchTab={onSwitchTab} />
          </div>
        </>
      )}
    </>
  );

  if (embedded) return <div>{content}</div>;

  return (
    <section className="min-h-[calc(100vh-200px)] overflow-x-clip bg-[#F8FAFC] py-8 sm:py-12">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {content}
      </div>
    </section>
  );
}
