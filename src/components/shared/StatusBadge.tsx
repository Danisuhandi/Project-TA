import type { StatusBerkas, StatusPendaftaran } from "@prisma/client";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type CombinedStatus = StatusPendaftaran | StatusBerkas;

const statusConfig: Record<
  CombinedStatus,
  { label: string; className: string }
> = {
  MENUNGGU_VERIFIKASI: {
    label: "Menunggu Verifikasi",
    className: "border-blue-200 bg-blue-50 text-blue-800",
  },
  PERLU_PERBAIKAN: {
    label: "Perlu Revisi",
    className: "border-amber-200 bg-amber-50 text-amber-800",
  },
  DITERIMA: {
    label: "Diterima",
    className: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  DITOLAK: {
    label: "Belum Diterima",
    className: "border-rose-200 bg-rose-50 text-rose-800",
  },
  MENUNGGU: {
    label: "Menunggu Review",
    className: "border-slate-200 bg-slate-100 text-slate-700",
  },
  VALID: {
    label: "Valid",
    className: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  REVISI: {
    label: "Revisi",
    className: "border-amber-200 bg-amber-50 text-amber-800",
  },
};

export function StatusBadge({ status }: { status: CombinedStatus }) {
  const config = statusConfig[status];
  return (
    <Badge
      variant="outline"
      className={cn("rounded-md font-medium", config.className)}
    >
      {config.label}
    </Badge>
  );
}
