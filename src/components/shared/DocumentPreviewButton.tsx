"use client";

import { useState } from "react";
import { ExternalLink, Eye, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface DocumentPreviewButtonProps {
  fileName: string;
  fileUrl: string;
  documentLabel: string;
}

export function DocumentPreviewButton({
  fileName,
  fileUrl,
  documentLabel,
}: DocumentPreviewButtonProps) {
  const [open, setOpen] = useState(false);
  const isPdf =
    fileName.toLowerCase().endsWith(".pdf") ||
    fileUrl.toLowerCase().includes(".pdf");

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-blue-900"
          />
        }
      >
        <Eye className="mr-1.5 h-3.5 w-3.5" strokeWidth={1.75} />
        Pratinjau
      </DialogTrigger>

      <DialogContent className="max-w-3xl border border-slate-200 bg-white p-0 sm:max-w-3xl">
        <DialogHeader className="border-b border-slate-200 px-5 py-4 pr-12">
          <DialogTitle className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <FileText className="h-4 w-4 text-blue-700" strokeWidth={1.75} />
            <span>{documentLabel}</span>
          </DialogTitle>
          <DialogDescription className="truncate text-xs text-slate-500">
            {fileName}
          </DialogDescription>
        </DialogHeader>

        <div className="bg-slate-50 p-4">
          {isPdf ? (
            <iframe
              src={fileUrl}
              title={fileName}
              className="h-[65vh] w-full rounded-md border border-slate-200 bg-white"
            />
          ) : (
            <div className="flex max-h-[65vh] items-center justify-center overflow-auto rounded-md border border-slate-200 bg-white p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={fileUrl}
                alt={documentLabel}
                className="max-h-[60vh] w-auto object-contain"
              />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 bg-white px-5 py-3">
          <span className="text-xs text-slate-500">
            Format berkas: {isPdf ? "Dokumen PDF" : "Gambar"}
          </span>
          <a
            href={fileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:underline"
          >
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
            Buka di Tab Baru
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
