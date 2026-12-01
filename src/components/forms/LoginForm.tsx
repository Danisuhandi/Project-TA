"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Loader2, LogIn } from "lucide-react";
import { loginAction } from "@/actions/auth";
import { loginSchema, type LoginInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface LoginFormProps {
  portalHint?: string;
}

export function LoginForm({ portalHint }: LoginFormProps) {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginInput) => {
    setErrorMessage(null);
    const result = await loginAction(values.email, values.password);
    if (!result.success) {
      setErrorMessage(result.message);
      return;
    }
    router.push(result.data?.redirectTo ?? "/admin");
    router.refresh();
  };

  const hintLabel =
    portalHint === "kepsek"
      ? "Portal Kepala Sekolah (Monitoring Read-Only)"
      : portalHint === "tu"
        ? "Portal Tata Usaha (Verifikasi & Operasional)"
        : "Portal Staf Internal Sekolah";

  return (
    <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
      <div className="mb-6 border-b border-slate-200 pb-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
          {hintLabel}
        </p>
        <h2 className="mt-1 text-lg font-semibold text-slate-900">
          Masuk Akun Staf Sekolah
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Gunakan email resmi sekolah untuk mengakses dasbor Tata Usaha atau
          Kepala Sekolah.
        </p>
      </div>

      {errorMessage ? (
        <div className="mb-4 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Email Staf Sekolah
          </label>
          <Input
            type="email"
            placeholder="nama@sdmydolphin.sch.id"
            {...form.register("email")}
            className="border-slate-200 focus-visible:ring-blue-700"
          />
          {form.formState.errors.email ? (
            <p className="mt-1 text-xs text-rose-600">
              {form.formState.errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Password
          </label>
          <Input
            type="password"
            placeholder="Masukkan password"
            {...form.register("password")}
            className="border-slate-200 focus-visible:ring-blue-700"
          />
          {form.formState.errors.password ? (
            <p className="mt-1 text-xs text-rose-600">
              {form.formState.errors.password.message}
            </p>
          ) : null}
        </div>

        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="w-full bg-blue-900 text-white hover:bg-blue-800"
        >
          {form.formState.isSubmitting ? (
            <Loader2
              className="mr-2 h-4 w-4 animate-spin"
              strokeWidth={1.75}
            />
          ) : (
            <LogIn className="mr-2 h-4 w-4" strokeWidth={1.75} />
          )}
          Masuk ke Portal Internal
        </Button>
      </form>
    </div>
  );
}
