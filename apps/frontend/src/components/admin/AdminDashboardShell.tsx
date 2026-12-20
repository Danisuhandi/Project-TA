"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";
import type {
  AdminOverviewStats,
  AdminRegistrationDetail,
  AdminRegistrationListItem,
  RegistrationStatusCode,
  SerializedAcademicDocument,
  StaffAccountItem,
  StaffRole,
} from "@spmb/shared";
import { AdminDocumentsView } from "./AdminDocumentsView";
import { AdminHeader } from "./AdminHeader";
import { AdminOverviewView } from "./AdminOverviewView";
import { AdminRbacView } from "./AdminRbacView";
import { AdminRegistrationsView } from "./AdminRegistrationsView";
import { AdminSidebar } from "./AdminSidebar";
import {
  exportRegistrationsToExcel,
  type AdminSectionKey,
} from "./admin-utils";

const RegistrationDetailModal = dynamic(
  () =>
    import("./RegistrationDetailModal").then((m) => m.RegistrationDetailModal),
  { ssr: false }
);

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
  const [rail, setRail] = useState(false);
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
  const [academicDocs, setAcademicDocs] = useState<
    SerializedAcademicDocument[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [selectedDetail, setSelectedDetail] =
    useState<AdminRegistrationDetail | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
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
        const [overviewRes, regRes, docsRes, usersRes] = await Promise.all([
          fetch("/api/admin/overview", { cache: "no-store" }),
          fetch(`/api/admin/registrations?${params.toString()}`, {
            cache: "no-store",
          }),
          fetch("/api/admin/academic-documents", { cache: "no-store" }),
          user.role === "SUPERADMIN"
            ? fetch("/api/admin/users", { cache: "no-store" })
            : Promise.resolve(null),
        ]);

        if (!active) return;

        if (overviewRes.status === 401 || regRes.status === 401) {
          setLoadError("Sesi login Anda telah berakhir. Silakan login kembali.");
          return;
        }

        if (!overviewRes.ok || !regRes.ok) {
          setLoadError(
            "Sebagian data gagal dimuat dari server. Silakan coba muat ulang."
          );
        } else {
          setLoadError(null);
        }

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
          setLoadError("Gagal terhubung ke server. Periksa koneksi internet Anda.");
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
      await exportRegistrationsToExcel(data.items ?? []);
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
    <div className="flex h-dvh flex-col bg-[#F8FAFC] text-slate-900">
      <AdminHeader
        rail={rail}
        isRefreshing={isLoading}
        user={user}
        onToggleRail={() => setRail((prev) => !prev)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onRefresh={refreshActive}
      />

      <div className="flex min-h-0 flex-1">
        <AdminSidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          rail={rail}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          pendingCount={stats.menungguVerifikasi}
          user={user}
        />

        <main className="min-w-0 flex-1 overflow-auto p-4">
          <div className="flex w-full flex-col gap-4">
            {loadError ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
                <div className="flex items-center gap-2 font-medium">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{loadError}</span>
                </div>
                <button
                  type="button"
                  onClick={refreshActive}
                  className="cursor-pointer rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  Coba Lagi
                </button>
              </div>
            ) : null}
            {activeSection === "overview" ? (
              <AdminOverviewView
                stats={stats}
                recentRegistrations={recentRegistrations}
                isExporting={isExporting}
                onExportExcel={() => void handleExportExcel()}
                onViewAll={jumpToRegistrations}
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
                isExporting={isExporting}
                onExportExcel={() => void handleExportExcel()}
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

            {activeSection === "documents" ? (
              <AdminDocumentsView
                documents={academicDocs}
                loading={isLoading}
                onSaved={(saved, isNew) => {
                  setAcademicDocs((prev) =>
                    isNew
                      ? [saved, ...prev]
                      : prev.map((d) => (d.id === saved.id ? saved : d))
                  );
                  showToast(
                    isNew
                      ? `Dokumen "${saved.title}" ditambahkan.`
                      : `Dokumen "${saved.title}" diperbarui.`
                  );
                }}
                onDeleted={(id) => {
                  setAcademicDocs((prev) => prev.filter((d) => d.id !== id));
                  showToast("Dokumen akademik dihapus.");
                }}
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
          </div>
        </main>
      </div>

      {toast ? (
        <div className="fixed right-4 bottom-4 z-50 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg">
          {toast}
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
