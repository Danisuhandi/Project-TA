import type { StatusBerkas, StatusPendaftaran } from "@prisma/client";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type CombinedStatus = StatusPendaftaran | StatusBerkas;

const statusConfig: Record<
  CombinedStatus,
  { label: string; className: string }
> = {
  DRAFT: {
    label: "Draft",
    className: "bg-slate-100 text-slate-700 border-slate-200",
  },
  MENUNGGU_VERIFIKASI: {
    label: "Menunggu Verifikasi",
    className: "bg-sky-100 text-blue-700 border-sky-200",
  },
  PERLU_PERBAIKAN: {
    label: "Perlu Perbaikan",
    className: "bg-amber-100 text-amber-800 border-amber-200",
  },
  DITERIMA: {
    label: "Diterima",
    className: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  DITOLAK: {
    label: "Tidak Diterima",
    className: "bg-rose-100 text-rose-800 border-rose-200",
  },
  MENUNGGU: {
    label: "Menunggu Review",
    className: "bg-sky-100 text-blue-700 border-sky-200",
  },
  VALID: {
    label: "Valid",
    className: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  TIDAK_VALID: {
    label: "Tidak Valid",
    className: "bg-rose-100 text-rose-800 border-rose-200",
  },
};

export function StatusBadge({ status }: { status: CombinedStatus }) {
  const config = statusConfig[status];
  return (
    <Badge
      variant="outline"
      className={cn("font-medium", config.className)}
    >
      {config.label}
    </Badge>
  );
}
