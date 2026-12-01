"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Plus } from "lucide-react";
import { createKnowledgeAction } from "@/actions/chatbot";
import { knowledgeSchema, type KnowledgeInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function KnowledgeForm() {
  const [feedback, setFeedback] = useState<string | null>(null);

  const form = useForm<KnowledgeInput>({
    resolver: zodResolver(knowledgeSchema),
    defaultValues: {
      judul: "",
      kategori: "Persyaratan",
      konten: "",
      isActive: true,
    },
  });

  const onSubmit = async (values: KnowledgeInput) => {
    setFeedback(null);
    const result = await createKnowledgeAction(values);
    setFeedback(result.message);
    if (result.success) {
      form.reset({
        judul: "",
        kategori: "Persyaratan",
        konten: "",
        isActive: true,
      });
    }
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-4 rounded-lg border border-slate-200 bg-white p-6"
    >
      <h3 className="border-b border-slate-200 pb-3 text-base font-semibold text-blue-900">
        Tambah Basis Pengetahuan Chatbot AI
      </h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Judul Informasi
          </label>
          <Input
            {...form.register("judul")}
            placeholder="Contoh: Jadwal Pendaftaran Gelombang I"
            className="border-slate-200 focus-visible:ring-blue-700"
          />
          {form.formState.errors.judul ? (
            <p className="mt-1 text-xs text-rose-600">
              {form.formState.errors.judul.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Kategori
          </label>
          <select
            {...form.register("kategori")}
            className="flex h-9 w-full rounded-md border border-slate-200 bg-white px-3 py-1 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
          >
            <option value="Persyaratan">Persyaratan</option>
            <option value="Jadwal">Jadwal</option>
            <option value="Biaya">Biaya Pendidikan</option>
            <option value="Kurikulum">Kurikulum & Fasilitas</option>
            <option value="Umum">Informasi Umum</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-slate-700">
          Detail Konten Pengetahuan
        </label>
        <textarea
          {...form.register("konten")}
          rows={4}
          placeholder="Tuliskan informasi lengkap yang akan dijadikan referensi jawaban oleh Gemini AI..."
          className="w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
        />
        {form.formState.errors.konten ? (
          <p className="mt-1 text-xs text-rose-600">
            {form.formState.errors.konten.message}
          </p>
        ) : null}
      </div>

      {feedback ? (
        <p className="rounded-md border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-900">
          {feedback}
        </p>
      ) : null}

      <Button
        type="submit"
        disabled={form.formState.isSubmitting}
        className="bg-blue-900 text-white hover:bg-blue-800"
      >
        {form.formState.isSubmitting ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" strokeWidth={1.75} />
        ) : (
          <Plus className="mr-2 h-4 w-4" strokeWidth={1.75} />
        )}
        Tambah Knowledge
      </Button>
    </form>
  );
}
