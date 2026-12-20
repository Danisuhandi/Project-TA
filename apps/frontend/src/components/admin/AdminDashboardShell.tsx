"use client";

import { useCallback, useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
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
  const [refreshTick, setRefreshTick] = useState(0);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 3200);
  };

  const refreshActive = useCallback(() => {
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
      refreshActive();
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

  const jumpToRegistrations = (nextStatus?: "" | RegistrationStatusCode) => {
    if (nextStatus !== undefined) {
      setStatusFilter(nextStatus);
      setPage(1);
    }
    setActiveSection("registrations");
  };

  return (
    <div className="min-h-dvh bg-[#F4F7FC] text-slate-900">
      <AdminSidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        pendingCount={stats.menungguVerifikasi}
        user={user}
      />

      <div className="flex min-h-dvh flex-col lg:pl-64">
        <AdminHeader
          activeSection={activeSection}
          role={user.role}
          quickSearch={search}
          isRefreshing={isLoading}
          isExporting={isExporting}
          onQuickSearchChange={(val) => {
            setSearch(val);
            setPage(1);
            if (val.trim()) setActiveSection("registrations");
          }}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onRefresh={refreshActive}
          onExportExcel={() => void handleExportExcel()}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 p-4 sm:p-6 lg:p-8">
          {activeSection === "overview" ? (
            <AdminOverviewView
              userName={user.name}
              role={user.role}
              stats={stats}
              recentRegistrations={recentRegistrations}
              onViewAll={jumpToRegistrations}
              onSelectRegistration={(id) => void handleOpenDetail(id)}
              onOpenRbac={() => setActiveSection("rbac")}
            />
          ) : null}

          {activeSection === "registrations" ? (
            <AdminRegistrationsView
              items={items}
              stats={stats}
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
                refreshActive();
              }}
            />
          ) : null}
        </main>
      </div>

      {/* Floating Toast */}
      {toast ? (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl bg-[#002875] px-4 py-3 text-xs font-bold text-white shadow-xl ring-1 ring-white/15">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" strokeWidth={2.2} />
          <span>{toast}</span>
        </div>
      ) : null}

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
            refreshActive();
          }}
        />
      ) : null}
    </div>
  );
}
