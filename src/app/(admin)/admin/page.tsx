import Link from "next/link";
import { CheckCircle2, Clock, FileWarning, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";

export default async function AdminDashboardPage() {
  let stats = {
    total: 0,
    menunggu: 0,
    perbaikan: 0,
    diterima: 0,
  };
  let recentPendaftar: Awaited<ReturnType<typeof prisma.registration.findMany>> =
    [];

  try {
    const [total, menunggu, perbaikan, diterima, recent] = await Promise.all([
      prisma.registration.count(),
      prisma.registration.count({ where: { status: "MENUNGGU_VERIFIKASI" } }),
      prisma.registration.count({ where: { status: "PERLU_PERBAIKAN" } }),
      prisma.registration.count({ where: { status: "DITERIMA" } }),
      prisma.registration.findMany({
        take: 6,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    stats = { total, menunggu, perbaikan, diterima };
    recentPendaftar = recent;
  } catch {
    // Fallback jika database belum terkoneksi
  }

  const cards = [
    {
      label: "Total Pendaftar",
      value: stats.total,
      icon: Users,
      accent: "border-slate-200 bg-slate-50 text-blue-900",
    },
    {
      label: "Menunggu Verifikasi",
      value: stats.menunggu,
      icon: Clock,
      accent: "border-blue-200 bg-blue-50 text-blue-700",
    },
    {
      label: "Perlu Revisi",
      value: stats.perbaikan,
      icon: FileWarning,
      accent: "border-amber-200 bg-amber-50 text-amber-700",
    },
    {
      label: "Siswa Diterima",
      value: stats.diterima,
      icon: CheckCircle2,
      accent: "border-emerald-200 bg-emerald-50 text-emerald-700",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          Dasbor Operasional Tata Usaha SPMB
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Ringkasan pendaftaran calon siswa baru SD My Dolphin Christian School
          Bandar Lampung.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  {card.label}
                </span>
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-md border ${card.accent}`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-900 tabular-nums">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
          <h2 className="text-base font-semibold text-blue-900">
            Pendaftar Terbaru
          </h2>
          <Link href="/admin/pendaftar">
            <Button
              variant="outline"
              size="sm"
              className="border-slate-200 bg-white text-blue-900 hover:bg-slate-50"
            >
              Lihat Semua
            </Button>
          </Link>
        </div>

        {recentPendaftar.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500">
            Belum ada data pendaftar masuk.
          </p>
        ) : (
          <div className="divide-y divide-slate-200">
            {recentPendaftar.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3"
              >
                <div>
                  <p className="font-medium text-slate-900">
                    {item.namaLengkap}
                  </p>
                  <p className="text-xs text-slate-500 tabular-nums">
                    <span className="font-mono font-medium text-blue-700">
                      {item.registrationCode}
                    </span>{" "}
                    • WA: {item.noWhatsappOrtu}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={item.status} />
                  <Link href={`/admin/pendaftar/${item.id}`}>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-slate-200 bg-white text-blue-900 hover:bg-slate-50"
                    >
                      Periksa
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
