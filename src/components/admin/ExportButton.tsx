"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  downloadPendaftarExcelClient,
  type ExportPendaftarRow,
} from "@/lib/export";

interface ExportButtonProps {
  rows: ExportPendaftarRow[];
}

export function ExportButton({ rows }: ExportButtonProps) {
  return (
    <Button
      type="button"
      onClick={() => downloadPendaftarExcelClient(rows)}
      disabled={rows.length === 0}
      className="bg-blue-900 text-white hover:bg-blue-800"
    >
      <Download className="mr-2 h-4 w-4" strokeWidth={1.75} />
      Export Excel (.xlsx)
    </Button>
  );
}
