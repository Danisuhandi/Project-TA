"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  AdminOverviewStats,
  AdminRegistrationDetail,
  AdminRegistrationListItem,
  RegistrationStatusCode,
  StaffAccountItem,
  StaffRole,
} from "@spmb/shared";
import { AdminHeader } from "./AdminHeader";
import { AdminOverviewView } from "./AdminOverviewView";
import { AdminRbacView } from "./AdminRbacView";
import { AdminRegistrationsView } from "./AdminRegistrationsView";
import { AdminSidebar } from "./AdminSidebar";
import {
  exportRegistrationsToExcel,
  type AdminSectionKey,
} from "./admin-utils";
import { RegistrationDetailModal } from "./RegistrationDetailModal";

interface AdminDashboardShellProps {
  user: {
    id: string;
    name: string;
    email: string;
    role: StaffRole;
  };
}

const EMPTY_STATS: AdminOverviewStats = {
  total: 0,
  menungguVerifikasi: 0,
  perluRevisi: 0,
  diterima: 0,
  totalStaff: 2,
  activeStaff: 2,
};

export function AdminDashboardShell({ user }: AdminDashboardShellProps) {
  const [activeSection, setActiveSection] =
    useState<AdminSectionKey>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [stats, setStats] = useState<AdminOverviewStats>(EMPTY_STATS);
  const [recentRegistrations, setRecentRegistrations] = useState<
    AdminRegistrationListItem[]
  >([]);

  const [items, setItems] = useState<AdminRegistrationListItem[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"" | RegistrationStatusCode>(
    ""
  );
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [staffUsers, setStaffUsers] = useState<StaffAccountItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedDetail, setSelectedDetail] =
    useState<AdminRegistrationDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 3200);
  };

  const [refreshTick, setRefreshTick] = useState(0);

  const refreshActive = useCallback(async () => {
    setIsLoading(true);
    setRefreshTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let active = true;

    async function syncDashboard() {
      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
      });
      if (search.trim()) params.set("search", search.trim());
      if (statusFilter) params.set("status", statusFilter);

      try {
        const [overviewRes, regRes, usersRes] = await Promise.all([
          fetch("/api/admin/overview", { cache: "no-store" }),
          fetch(`/api/admin/registrations?${params.toString()}`, {
            cache: "no-store",
          }),
          user.role === "SUPERADMIN"
            ? fetch("/api/admin/users", { cache: "no-store" })
            : Promise.resolve(null),
        ]);

        if (!active) return;

        if (overviewRes.ok) {
          const data = (await overviewRes.json()) as {
            stats?: AdminOverviewStats;
            recentRegistrations?: AdminRegistrationListItem[];
          };
          if (active && data.stats) setStats(data.stats);
          if (active && data.recentRegistrations) {
            setRecentRegistrations(data.recentRegistrations);
          }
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

        if (usersRes && usersRes.ok) {
          const data = (await usersRes.json()) as {
            users?: StaffAccountItem[];
          };
          if (active) setStaffUsers(data.users ?? []);
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void syncDashboard();
    return () => {
      active = false;
    };
  }, [page, search, statusFilter, user.role, refreshTick]);

  const handleOpenDetail = async (id: string) => {
    setSelectedId(id);
    setSelectedDetail(null);
    setDetailLoading(true);
    try {
      const res = await fetch(`/api/admin/registrations/${id}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as {
          registration?: AdminRegistrationDetail;
        };
        setSelectedDetail(data.registration ?? null);
      }
    } finally {
      setDetailLoading(false);
    }
  };

  const handleDeleteRegistration = async (item: AdminRegistrationListItem) => {
    const confirmed = window.confirm(
      `Hapus permanen data pendaftar "${item.namaLengkap}" (${item.registrationNumber})?`
    );
    if (!confirmed) return;

    const res = await fetch(`/api/admin/registrations/${item.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showToast(`Data ${item.namaLengkap} dihapus.`);
      void refreshActive();
    } else {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      showToast(data.error ?? "Gagal menghapus pendaftar.");
    }
  };

  const handleExportExcel = async () => {
    setIsExporting(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (statusFilter) params.set("status", statusFilter);

      const res = await fetch(
        `/api/admin/registrations/export?${params.toString()}`,
        { cache: "no-store" }
      );
      if (!res.ok) return;
      const data = (await res.json()) as { items?: AdminRegistrationDetail[] };
      exportRegistrationsToExcel(data.items ?? []);
      showToast("File Excel berhasil diunduh.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-dvh bg-[#F5F7FB] text-slate-900">
      <AdminSidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        user={user}
      />

      <div className="flex min-h-dvh flex-col lg:pl-64">
        <AdminHeader
          activeSection={activeSection}
          role={user.role}
          isRefreshing={isLoading}
          isExporting={isExporting}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onRefresh={() => void refreshActive()}
          onExportExcel={() => void handleExportExcel()}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {toast ? (
            <div className="mb-4 rounded-xl bg-[#003696] px-4 py-2.5 text-xs font-semibold text-white shadow-sm">
              {toast}
            </div>
          ) : null}

          {activeSection === "overview" ? (
            <AdminOverviewView
              stats={stats}
              recentRegistrations={recentRegistrations}
              onViewAll={() => setActiveSection("registrations")}
              onSelectRegistration={(id) => void handleOpenDetail(id)}
            />
          ) : null}

          {activeSection === "registrations" ? (
            <AdminRegistrationsView
              items={items}
              loading={isLoading}
              search={search}
              statusFilter={statusFilter}
              page={page}
              totalPages={totalPages}
              totalCount={totalCount}
              role={user.role}
              onSearchChange={(val) => {
                setSearch(val);
                setPage(1);
              }}
              onStatusChange={(st) => {
                setStatusFilter(st);
                setPage(1);
              }}
              onPageChange={setPage}
              onSelectRegistration={(id) => void handleOpenDetail(id)}
              onDeleteRegistration={(item) =>
                void handleDeleteRegistration(item)
              }
            />
          ) : null}

          {activeSection === "rbac" && user.role === "SUPERADMIN" ? (
            <AdminRbacView
              users={staffUsers}
              loading={isLoading}
              onUpdated={(updated) => {
                setStaffUsers((prev) =>
                  prev.map((u) => (u.id === updated.id ? updated : u))
                );
                showToast(`Akun ${updated.name} berhasil diperbarui.`);
                void refreshActive();
              }}
            />
          ) : null}
        </main>
      </div>

      {selectedId ? (
        <RegistrationDetailModal
          key={selectedDetail?.id ?? "loading"}
          detail={selectedDetail}
          loading={detailLoading}
          onClose={() => {
            setSelectedId(null);
            setSelectedDetail(null);
          }}
          onSaved={(updated) => {
            setSelectedDetail(updated);
            showToast(`Verifikasi ${updated.namaLengkap} disimpan.`);
            void refreshActive();
          }}
        />
      ) : null}
    </div>
  );
}
