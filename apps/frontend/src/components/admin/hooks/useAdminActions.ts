"use client";

import { useEffect, useRef, useState } from "react";
import type {
  AdminRegistrationDetail,
  AdminRegistrationListItem,
  RegistrationStatusCode,
} from "@spmb/shared";
import {
  exportRegistrationsToExcel,
  type JalurFilter,
} from "../utils/admin-utils";

interface UseAdminActionsParams {
  debouncedSearch: string;
  statusFilter: "" | RegistrationStatusCode;
  jalurFilter: JalurFilter;
  refreshActive: () => void;
}

export function useAdminActions({
  debouncedSearch,
  statusFilter,
  jalurFilter,
  refreshActive,
}: UseAdminActionsParams) {
  const [isExporting, setIsExporting] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedDetail, setSelectedDetail] =
    useState<AdminRegistrationDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [deleteTarget, setDeleteTarget] =
    useState<AdminRegistrationListItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3400);
  };

  const handleOpenDetail = async (id: string) => {
    setSelectedId(id);
    setSelectedDetail(null);
    setDetailLoading(true);
    try {
      const res = await fetch(`/api/admin/registrations/${id}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setSelectedId(null);
        showToast(data.error ?? "Gagal memuat detail pendaftar.");
        return;
      }
      const data = (await res.json()) as {
        registration?: AdminRegistrationDetail;
      };
      setSelectedDetail(data.registration ?? null);
    } catch {
      setSelectedId(null);
      showToast("Gagal terhubung ke server saat memuat detail.");
    } finally {
      setDetailLoading(false);
    }
  };

  const confirmDeleteRegistration = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/registrations/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        showToast(`Data ${deleteTarget.namaLengkap} dihapus.`);
        setDeleteTarget(null);
        refreshActive();
      } else {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        showToast(data.error ?? "Gagal menghapus pendaftar.");
      }
    } catch {
      showToast("Gagal terhubung ke server saat menghapus data.");
    } finally {
      setDeleting(false);
    }
  };

  const handleExportExcel = async () => {
    setIsExporting(true);
    try {
      const params = new URLSearchParams();
      if (debouncedSearch) params.set("search", debouncedSearch);
      if (statusFilter) params.set("status", statusFilter);
      if (jalurFilter) params.set("jalur", jalurFilter);

      const res = await fetch(
        `/api/admin/registrations/export?${params.toString()}`,
        { cache: "no-store" }
      );
      if (!res.ok) {
        showToast("Gagal menyiapkan file Excel.");
        return;
      }
      const data = (await res.json()) as { items?: AdminRegistrationDetail[] };
      await exportRegistrationsToExcel(data.items ?? []);
      showToast("File Excel berhasil diunduh.");
    } catch {
      showToast("Gagal mengekspor Excel. Coba ulangi.");
    } finally {
      setIsExporting(false);
    }
  };

  return {
    isExporting,
    selectedId,
    setSelectedId,
    selectedDetail,
    setSelectedDetail,
    detailLoading,
    deleteTarget,
    setDeleteTarget,
    deleting,
    toast,
    showToast,
    handleOpenDetail,
    confirmDeleteRegistration,
    handleExportExcel,
  };
}
