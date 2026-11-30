import { LoginForm } from "@/components/forms/LoginForm";

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-10rem)] flex-col items-center justify-center px-4 py-12">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-slate-900">
          Portal SPMB My Dolphin
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Masuk sebagai Wali Murid atau Panitia SPMB untuk melanjutkan.
        </p>
      </div>
      <LoginForm />
    </div>
  );
}
