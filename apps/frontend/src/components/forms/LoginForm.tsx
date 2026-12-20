"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { loginAction } from "@/actions/auth";
import { loginSchema, type LoginInput } from "@spmb/shared";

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
    <div>
      <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
        Masuk Akun
      </h2>
      <p className="mt-1 text-xs text-slate-500 sm:text-sm">
        Gunakan akun Admin atau Superadmin terdaftar.
      </p>

      <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="login-email"
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Email
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400">
              <Mail className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="admin@sdmydolphin.sch.id"
              {...form.register("email")}
              className="h-11 w-full rounded-xl bg-[#F5F7FB] pr-3.5 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:bg-white focus:ring-2 focus:ring-[#003696]/25 focus:outline-none"
            />
          </div>
          {form.formState.errors.email ? (
            <p className="mt-1 text-xs text-rose-600">
              {form.formState.errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-1.5 block text-xs font-semibold text-slate-700"
          >
            Kata Sandi
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400">
              <Lock className="h-4 w-4" strokeWidth={1.85} />
            </span>
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              {...form.register("password")}
              className="h-11 w-full rounded-xl bg-[#F5F7FB] pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 transition focus:bg-white focus:ring-2 focus:ring-[#003696]/25 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-slate-400 transition-colors hover:text-slate-700"
              aria-label={
                showPassword
                  ? "Sembunyikan kata sandi"
                  : "Tampilkan kata sandi"
              }
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" strokeWidth={1.85} />
              ) : (
                <Eye className="h-4 w-4" strokeWidth={1.85} />
              )}
            </button>
          </div>
          {form.formState.errors.password ? (
            <p className="mt-1 text-xs text-rose-600">
              {form.formState.errors.password.message}
            </p>
          ) : null}
        </div>

        {errorMessage ? (
          <div
            role="alert"
            className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
          >
            {errorMessage}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="mt-2 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#003696] text-sm font-bold text-white shadow-xs transition hover:bg-[#002875] active:scale-[0.99] disabled:opacity-60"
        >
          {form.formState.isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
              <span>Memverifikasi...</span>
            </>
          ) : (
            <>
              <span>Masuk</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
