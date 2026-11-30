"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, LogIn, UserPlus } from "lucide-react";
import { loginAction, registerAction } from "@/actions/auth";
import {
  loginSchema,
  registerSchema,
  type LoginInput,
  type RegisterInput,
} from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const loginForm = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const registerForm = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", noWhatsapp: "", password: "" },
  });

  const onLoginSubmit = async (values: LoginInput) => {
    setFeedback(null);
    const result = await loginAction(values.email, values.password);
    if (!result.success) {
      setFeedback({ type: "error", text: result.message });
      return;
    }
    router.push(result.data?.redirectTo ?? "/dashboard");
    router.refresh();
  };

  const onRegisterSubmit = async (values: RegisterInput) => {
    setFeedback(null);
    const result = await registerAction(values);
    if (!result.success) {
      setFeedback({ type: "error", text: result.message });
      return;
    }
    setFeedback({ type: "success", text: result.message });
    registerForm.reset();
    setMode("login");
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-6 flex rounded-xl bg-sky-50 p-1">
        <button
          type="button"
          onClick={() => {
            setMode("login");
            setFeedback(null);
          }}
          className={`flex-1 rounded-lg py-2 text-sm font-semibold transition ${
            mode === "login"
              ? "bg-blue-600 text-white shadow-xs"
              : "text-slate-600 hover:text-blue-700"
          }`}
        >
          Masuk Akun
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("register");
            setFeedback(null);
          }}
          className={`flex-1 rounded-lg py-2 text-sm font-semibold transition ${
            mode === "register"
              ? "bg-blue-600 text-white shadow-xs"
              : "text-slate-600 hover:text-blue-700"
          }`}
        >
          Daftar Wali Murid
        </button>
      </div>

      {feedback ? (
        <div
          className={`mb-4 rounded-xl border px-4 py-3 text-sm ${
            feedback.type === "error"
              ? "border-rose-200 bg-rose-50 text-rose-700"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          }`}
        >
          {feedback.text}
        </div>
      ) : null}

      {mode === "login" ? (
        <form
          onSubmit={loginForm.handleSubmit(onLoginSubmit)}
          className="space-y-4"
        >
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Email
            </label>
            <Input
              type="email"
              placeholder="nama@email.com"
              {...loginForm.register("email")}
              className="border-sky-200 focus-visible:ring-blue-600"
            />
            {loginForm.formState.errors.email ? (
              <p className="mt-1 text-xs text-rose-600">
                {loginForm.formState.errors.email.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Password
            </label>
            <Input
              type="password"
              placeholder="Minimal 6 karakter"
              {...loginForm.register("password")}
              className="border-sky-200 focus-visible:ring-blue-600"
            />
            {loginForm.formState.errors.password ? (
              <p className="mt-1 text-xs text-rose-600">
                {loginForm.formState.errors.password.message}
              </p>
            ) : null}
          </div>

          <Button
            type="submit"
            disabled={loginForm.formState.isSubmitting}
            className="w-full bg-blue-600 text-white hover:bg-blue-700"
          >
            {loginForm.formState.isSubmitting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <LogIn className="mr-2 h-4 w-4" />
            )}
            Masuk ke Sistem
          </Button>
        </form>
      ) : (
        <form
          onSubmit={registerForm.handleSubmit(onRegisterSubmit)}
          className="space-y-4"
        >
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Nama Lengkap Orang Tua / Wali
            </label>
            <Input
              placeholder="Contoh: Budi Santoso"
              {...registerForm.register("name")}
              className="border-sky-200 focus-visible:ring-blue-600"
            />
            {registerForm.formState.errors.name ? (
              <p className="mt-1 text-xs text-rose-600">
                {registerForm.formState.errors.name.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Email Aktif
            </label>
            <Input
              type="email"
              placeholder="wali@email.com"
              {...registerForm.register("email")}
              className="border-sky-200 focus-visible:ring-blue-600"
            />
            {registerForm.formState.errors.email ? (
              <p className="mt-1 text-xs text-rose-600">
                {registerForm.formState.errors.email.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Nomor WhatsApp (Notifikasi Otomatis)
            </label>
            <Input
              placeholder="081234567890"
              {...registerForm.register("noWhatsapp")}
              className="border-sky-200 focus-visible:ring-blue-600"
            />
            {registerForm.formState.errors.noWhatsapp ? (
              <p className="mt-1 text-xs text-rose-600">
                {registerForm.formState.errors.noWhatsapp.message}
              </p>
            ) : null}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Password
            </label>
            <Input
              type="password"
              placeholder="Minimal 6 karakter"
              {...registerForm.register("password")}
              className="border-sky-200 focus-visible:ring-blue-600"
            />
            {registerForm.formState.errors.password ? (
              <p className="mt-1 text-xs text-rose-600">
                {registerForm.formState.errors.password.message}
              </p>
            ) : null}
          </div>

          <Button
            type="submit"
            disabled={registerForm.formState.isSubmitting}
            className="w-full bg-blue-600 text-white hover:bg-blue-700"
          >
            {registerForm.formState.isSubmitting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <UserPlus className="mr-2 h-4 w-4" />
            )}
            Buat Akun Wali Murid
          </Button>
        </form>
      )}
    </div>
  );
}
