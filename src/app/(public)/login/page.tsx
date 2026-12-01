import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/forms/LoginForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ portal?: string }>;
}) {
  const { portal } = await searchParams;

  return (
    <div className="flex min-h-[calc(100vh-12rem)] flex-col items-center justify-center px-4 py-12">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Login Staf Internal SPMB
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Halaman ini khusus untuk Tata Usaha dan Kepala Sekolah SD My Dolphin
          Christian School.
        </p>
      </div>

      <LoginForm portalHint={portal} />

      <div className="mt-5 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          Kembali ke Portal Pendaftaran Orang Tua
        </Link>
      </div>
    </div>
  );
}
