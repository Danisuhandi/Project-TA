"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, KeyRound, Loader2 } from "lucide-react";
import { loginAction } from "@/actions/auth";
import { loginSchema, type LoginInput } from "@/lib/validators";

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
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

  return (
    <div className="mt-7">
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label
            htmlFor="login-email"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Email Staf Sekolah
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="Contoh: admin@sdmydolphin.sch.id"
            {...form.register("email")}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15 focus:outline-none"
          />
          {form.formState.errors.email ? (
            <p className="mt-1.5 text-xs text-rose-700">
              {form.formState.errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Kata Sandi
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Masukkan kata sandi yang terdaftar"
              {...form.register("password")}
              className="h-11 w-full rounded-lg border border-slate-300 bg-white pr-10 pl-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 transition-colors hover:text-slate-700"
              aria-label={
                showPassword
                  ? "Sembunyikan kata sandi"
                  : "Tampilkan kata sandi"
              }
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <Eye className="h-4 w-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
          {form.formState.errors.password ? (
            <p className="mt-1.5 text-xs text-rose-700">
              {form.formState.errors.password.message}
            </p>
          ) : null}
        </div>

        {errorMessage ? (
          <div
            role="alert"
            className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700"
          >
            {errorMessage}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-700 text-sm font-semibold tracking-wide text-white uppercase transition-colors hover:bg-blue-800 disabled:opacity-60"
        >
          {form.formState.isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />
              <span>MEMVERIFIKASI...</span>
            </>
          ) : (
            <>
              <KeyRound className="h-4 w-4" strokeWidth={1.75} />
              <span>MASUK KE SISTEM</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-5 text-center">
        <Link
          href="/"
          className="text-xs font-medium text-blue-700 hover:underline"
        >
          Kembali ke Halaman Pendaftaran Wali Murid
        </Link>
      </div>
    </div>
  );
}
