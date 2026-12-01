"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintReportButton() {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => window.print()}
      className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-blue-900"
    >
      <Printer className="mr-2 h-4 w-4" strokeWidth={1.75} />
      Cetak / PDF
    </Button>
  );
}
