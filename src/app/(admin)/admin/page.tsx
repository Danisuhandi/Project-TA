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
  let recentPendaftar: Awaited<ReturnType<typeof prisma.pendaftaran.findMany>> =
    [];

  try {
    const [total, menunggu, perbaikan, diterima, recent] = await Promise.all([
      prisma.pendaftaran.count(),
      prisma.pendaftaran.count({ where: { status: "MENUNGGU_VERIFIKASI" } }),
      prisma.pendaftaran.count({ where: { status: "PERLU_PERBAIKAN" } }),
      prisma.pendaftaran.count({ where: { status: "DITERIMA" } }),
      prisma.pendaftaran.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    stats = { total, menunggu, perbaikan, diterima };
    recentPendaftar = recent;
  } catch {
    // Fallback jika database belum dijalankan
  }

  const cards = [
    {
      label: "Total Pendaftar",
      value: stats.total,
      icon: Users,
      accent: "text-blue-600 bg-sky-50",
    },
    {
      label: "Menunggu Verifikasi",
      value: stats.menunggu,
      icon: Clock,
      accent: "text-blue-600 bg-sky-50",
    },
    {
      label: "Perlu Perbaikan",
      value: stats.perbaikan,
      icon: FileWarning,
      accent: "text-amber-600 bg-amber-50",
    },
    {
      label: "Siswa Diterima",
      value: stats.diterima,
      icon: CheckCircle2,
      accent: "text-emerald-600 bg-emerald-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs">
        <h1 className="text-xl font-bold text-slate-900">
          Dashboard Panitia SPMB
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Ringkasan data penerimaan murid baru SD My Dolphin Christian School.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-sky-100 bg-white p-5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                  {card.label}
                </span>
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-3 text-2xl font-bold text-slate-900">
                {card.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">
            Pendaftar Terbaru
          </h2>
          <Link href="/admin/pendaftar">
            <Button
              variant="outline"
              size="sm"
              className="border-sky-200 text-blue-700 hover:bg-sky-50"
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
          <div className="divide-y divide-sky-100">
            {recentPendaftar.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 py-3"
              >
                <div>
                  <p className="font-medium text-slate-900">
                    {item.namaLengkap}
                  </p>
                  <p className="text-xs text-slate-500">
                    {item.noPendaftaran} • WA: {item.noWhatsappOrtu}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={item.status} />
                  <Link href={`/admin/pendaftar/${item.id}`}>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-blue-600 hover:bg-sky-50"
                    >
                      Detail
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
