"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AlertCircle } from "lucide-react";
import type {
  AdminRegistrationDetail,
  AdminRegistrationListItem,
  RegistrationStatusCode,
  StaffRole,
} from "@spmb/shared";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { AdminDocumentsView } from "./documents/AdminDocumentsView";
import { AdminHeader } from "./layout/AdminHeader";
import { AdminSidebar } from "./layout/AdminSidebar";
import { AdminOverviewView } from "./overview/AdminOverviewView";
import { AdminRegistrationsView } from "./registrations/AdminRegistrationsView";
import { AdminSettingsView } from "./settings/AdminSettingsView";
import {
  exportRegistrationsToExcel,
  type AdminSectionKey,
} from "./utils/admin-utils";
import { useAdminDashboardData } from "./hooks/useAdminDashboardData";

const RegistrationDetailModal = dynamic(
  () =>
    import("./registrations/RegistrationDetailModal").then(
      (m) => m.RegistrationDetailModal
    ),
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

export function AdminDashboardShell({ user }: AdminDashboardShellProps) {
  const [activeSection, setActiveSection] =
    useState<AdminSectionKey>("overview");
  const [rail, setRail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

  const {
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
  } = useAdminDashboardData();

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

  const jumpToRegistrations = (nextStatus?: "" | RegistrationStatusCode) => {
    if (nextStatus !== undefined) {
      setStatusFilter(nextStatus);
      setPage(1);
    }
    setActiveSection("registrations");
  };

  const activeUser = account
    ? { ...user, name: account.name, email: account.email }
    : user;

  return (
    <div className="flex h-dvh flex-col bg-[#F8FAFC] text-slate-900">
      <AdminHeader
        rail={rail}
        isRefreshing={coreLoading || regLoading}
        user={activeUser}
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
          user={activeUser}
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
                settings={settings}
                recentRegistrations={recentRegistrations}
                isExporting={isExporting}
                onExportExcel={() => void handleExportExcel()}
                onOpenSettings={() => setActiveSection("settings")}
                onViewAll={jumpToRegistrations}
                onSelectRegistration={(id) => void handleOpenDetail(id)}
              />
            ) : null}

            {activeSection === "registrations" ? (
              <AdminRegistrationsView
                items={items}
                loading={regLoading}
                search={search}
                jalurFilter={jalurFilter}
                statusFilter={statusFilter}
                page={page}
                totalPages={totalPages}
                totalCount={totalCount}
                isExporting={isExporting}
                onExportExcel={() => void handleExportExcel()}
                onSearchChange={(val) => {
                  setSearch(val);
                  setPage(1);
                }}
                onJalurChange={(val) => {
                  setJalurFilter(val);
                  setPage(1);
                }}
                onStatusChange={(st) => {
                  setStatusFilter(st);
                  setPage(1);
                }}
                onPageChange={setPage}
                onSelectRegistration={(id) => void handleOpenDetail(id)}
                onDeleteRegistration={(item) => setDeleteTarget(item)}
              />
            ) : null}

            {activeSection === "documents" ? (
              <AdminDocumentsView
                documents={academicDocs}
                loading={coreLoading}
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
                  refreshActive();
                }}
                onDeleted={(id) => {
                  setAcademicDocs((prev) => prev.filter((d) => d.id !== id));
                  showToast("Dokumen akademik dihapus.");
                  refreshActive();
                }}
              />
            ) : null}

            {activeSection === "settings" ? (
              <AdminSettingsView
                key={settings.updatedAt || "default"}
                settings={settings}
                account={account}
                fallbackUser={activeUser}
                auditLogs={auditLogs}
                loading={coreLoading}
                onSettingsSaved={(next) => {
                  setSettings(next);
                  showToast("Pengaturan SPMB berhasil disimpan.");
                  refreshActive();
                }}
                onAccountSaved={(updated, passwordChanged) => {
                  setAccount(updated);
                  showToast(
                    passwordChanged
                      ? "Kata sandi & profil admin diperbarui."
                      : "Profil akun admin diperbarui."
                  );
                  refreshActive();
                }}
              />
            ) : null}
          </div>
        </main>
      </div>

      {toast ? (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          {toast}
        </div>
      ) : null}

      {selectedId ? (
        <RegistrationDetailModal
          key={selectedDetail?.id ?? "loading"}
          detail={selectedDetail}
          loading={detailLoading}
          academicYear={settings.academicYear}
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

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Hapus Data Pendaftar?"
        description={
          deleteTarget
            ? `Data pendaftar "${deleteTarget.namaLengkap}" (${deleteTarget.registrationNumber}) beserta seluruh berkasnya akan dihapus permanen.`
            : ""
        }
        confirmLabel="Hapus Permanen"
        loading={deleting}
        onConfirm={() => void confirmDeleteRegistration()}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
