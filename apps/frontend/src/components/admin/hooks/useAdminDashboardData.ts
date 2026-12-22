"use client";

import { useCallback, useEffect, useState } from "react";
import {
  DEFAULT_SITE_SETTINGS,
  type AdminAuditLogItem,
  type AdminOverviewStats,
  type AdminRegistrationListItem,
  type PublicSiteSettings,
  type RegistrationStatusCode,
  type SerializedAcademicDocument,
  type StaffAccountItem,
} from "@spmb/shared";
import type { JalurFilter } from "../utils/admin-utils";

const EMPTY_STATS: AdminOverviewStats = {
  total: 0,
  menungguVerifikasi: 0,
  perluRevisi: 0,
  diterima: 0,
  totalStaff: 1,
  activeStaff: 1,
};

export function useAdminDashboardData() {
  const [stats, setStats] = useState<AdminOverviewStats>(EMPTY_STATS);
  const [recentRegistrations, setRecentRegistrations] = useState<
    AdminRegistrationListItem[]
  >([]);
  const [items, setItems] = useState<AdminRegistrationListItem[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [jalurFilter, setJalurFilter] = useState<JalurFilter>("");
  const [statusFilter, setStatusFilter] = useState<"" | RegistrationStatusCode>(
    ""
  );
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [academicDocs, setAcademicDocs] = useState<
    SerializedAcademicDocument[]
  >([]);
  const [settings, setSettings] = useState<PublicSiteSettings>(
    DEFAULT_SITE_SETTINGS
  );
  const [account, setAccount] = useState<StaffAccountItem | null>(null);
  const [auditLogs, setAuditLogs] = useState<AdminAuditLogItem[]>([]);

  const [coreLoading, setCoreLoading] = useState(true);
  const [regLoading, setRegLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);

  const refreshActive = useCallback(() => {
    setCoreLoading(true);
    setRegLoading(true);
    setRefreshTick((prev) => prev + 1);
  }, []);

  // Debounce pencarian 300ms agar tidak menembak API setiap ketikan huruf
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  // Muat ringkasan, dokumen akademik, pengaturan, akun & audit log saat mount atau refresh eksplisit
  useEffect(() => {
    let active = true;

    async function syncCore() {
      try {
        const [overviewRes, docsRes, settingsRes, accountRes, logsRes] =
          await Promise.all([
            fetch("/api/admin/overview", { cache: "no-store" }),
            fetch("/api/admin/academic-documents", { cache: "no-store" }),
            fetch("/api/admin/settings", { cache: "no-store" }),
            fetch("/api/admin/account", { cache: "no-store" }),
            fetch("/api/admin/settings/audit-logs", { cache: "no-store" }),
          ]);

        if (!active) return;

        if (overviewRes.status === 401) {
          setLoadError("Sesi login Anda telah berakhir. Silakan login kembali.");
          return;
        }

        if (!overviewRes.ok) {
          setLoadError("Sebagian data gagal dimuat. Silakan coba muat ulang.");
        } else {
          setLoadError(null);
          const data = (await overviewRes.json()) as {
            stats?: AdminOverviewStats;
            recentRegistrations?: AdminRegistrationListItem[];
          };
          if (active && data.stats) setStats(data.stats);
          if (active && data.recentRegistrations) {
            setRecentRegistrations(data.recentRegistrations);
          }
        }

        if (docsRes.ok) {
          const data = (await docsRes.json()) as {
            items?: SerializedAcademicDocument[];
          };
          if (active) setAcademicDocs(data.items ?? []);
        }

        if (settingsRes.ok) {
          const data = (await settingsRes.json()) as {
            settings?: PublicSiteSettings;
          };
          if (active && data.settings) setSettings(data.settings);
        }

        if (accountRes.ok) {
          const data = (await accountRes.json()) as {
            account?: StaffAccountItem;
          };
          if (active && data.account) setAccount(data.account);
        }

        if (logsRes.ok) {
          const data = (await logsRes.json()) as {
            logs?: AdminAuditLogItem[];
          };
          if (active) setAuditLogs(data.logs ?? []);
        }
      } catch {
        if (active) {
          setLoadError(
            "Gagal terhubung ke server. Periksa koneksi internet Anda."
          );
        }
      } finally {
        if (active) setCoreLoading(false);
      }
    }

    void syncCore();
    return () => {
      active = false;
    };
  }, [refreshTick]);

  // Muat daftar pendaftar terpisah agar filter/search tidak memuat ulang overview & dokumen
  useEffect(() => {
    let active = true;

    async function syncRegistrations() {
      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
      });
      if (debouncedSearch) params.set("search", debouncedSearch);
      if (statusFilter) params.set("status", statusFilter);
      if (jalurFilter) params.set("jalur", jalurFilter);

      try {
        const regRes = await fetch(
          `/api/admin/registrations?${params.toString()}`,
          { cache: "no-store" }
        );
        if (!active) return;
        if (regRes.status === 401) {
          setLoadError("Sesi login Anda telah berakhir. Silakan login kembali.");
          return;
        }
        if (regRes.ok) {
          const data = (await regRes.json()) as {
            items?: AdminRegistrationListItem[];
            pagination?: { totalPages: number; total: number };
          };
          if (active) {
            setItems(data.items ?? []);
            setTotalPages(data.pagination?.totalPages ?? 1);
            setTotalCount(data.pagination?.total ?? 0);
          }
        }
      } catch {
        if (active) {
          setLoadError("Gagal memuat daftar pendaftar.");
        }
      } finally {
        if (active) setRegLoading(false);
      }
    }

    void syncRegistrations();
    return () => {
      active = false;
    };
  }, [page, debouncedSearch, statusFilter, jalurFilter, refreshTick]);

  return {
    stats,
    recentRegistrations,
    items,
    search,
    setSearch,
    debouncedSearch,
    jalurFilter,
    setJalurFilter,
    statusFilter,
    setStatusFilter,
    page,
    setPage,
    totalPages,
    totalCount,
    academicDocs,
    setAcademicDocs,
    settings,
    setSettings,
    account,
    setAccount,
    auditLogs,
    coreLoading,
    regLoading,
    loadError,
    refreshActive,
  };
}
