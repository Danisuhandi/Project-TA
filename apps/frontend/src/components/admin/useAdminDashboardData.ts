"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  AdminOverviewStats,
  AdminRegistrationListItem,
  RegistrationStatusCode,
  SerializedAcademicDocument,
  StaffAccountItem,
  StaffRole,
} from "@spmb/shared";

const EMPTY_STATS: AdminOverviewStats = {
  total: 0,
  menungguVerifikasi: 0,
  perluRevisi: 0,
  diterima: 0,
  totalStaff: 2,
  activeStaff: 2,
};

export function useAdminDashboardData(role: StaffRole) {
  const [stats, setStats] = useState<AdminOverviewStats>(EMPTY_STATS);
  const [recentRegistrations, setRecentRegistrations] = useState<
    AdminRegistrationListItem[]
  >([]);
  const [items, setItems] = useState<AdminRegistrationListItem[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"" | RegistrationStatusCode>(
    ""
  );
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [staffUsers, setStaffUsers] = useState<StaffAccountItem[]>([]);
  const [academicDocs, setAcademicDocs] = useState<
    SerializedAcademicDocument[]
  >([]);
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

  // Muat ringkasan, dokumen akademik, & daftar staf saat mount atau refresh eksplisit
  useEffect(() => {
    let active = true;

    async function syncCore() {
      try {
        const [overviewRes, docsRes, usersRes] = await Promise.all([
          fetch("/api/admin/overview", { cache: "no-store" }),
          fetch("/api/admin/academic-documents", { cache: "no-store" }),
          role === "SUPERADMIN"
            ? fetch("/api/admin/users", { cache: "no-store" })
            : Promise.resolve(null),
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

        if (usersRes && usersRes.ok) {
          const data = (await usersRes.json()) as {
            users?: StaffAccountItem[];
          };
          if (active) setStaffUsers(data.users ?? []);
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
  }, [role, refreshTick]);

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
  }, [page, debouncedSearch, statusFilter, refreshTick]);

  return {
    stats,
    recentRegistrations,
    items,
    search,
    setSearch,
    debouncedSearch,
    statusFilter,
    setStatusFilter,
    page,
    setPage,
    totalPages,
    totalCount,
    staffUsers,
    setStaffUsers,
    academicDocs,
    setAcademicDocs,
    coreLoading,
    regLoading,
    loadError,
    refreshActive,
  };
}
