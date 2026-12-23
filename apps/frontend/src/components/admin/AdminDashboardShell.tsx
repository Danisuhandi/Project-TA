"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AlertCircle } from "lucide-react";
import type { RegistrationStatusCode, StaffRole } from "@spmb/shared";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { AdminDocumentsView } from "./documents/AdminDocumentsView";
import { useAdminActions } from "./hooks/useAdminActions";
import { useAdminDashboardData } from "./hooks/useAdminDashboardData";
import { AdminHeader } from "./layout/AdminHeader";
import { AdminSidebar } from "./layout/AdminSidebar";
import { AdminOverviewView } from "./overview/AdminOverviewView";
import { AdminRegistrationsView } from "./registrations/AdminRegistrationsView";
import { AdminSettingsView } from "./settings/AdminSettingsView";
import type { AdminSectionKey } from "./utils/admin-utils";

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

  const data = useAdminDashboardData();
  const actions = useAdminActions({
    debouncedSearch: data.debouncedSearch,
    statusFilter: data.statusFilter,
    jalurFilter: data.jalurFilter,
    refreshActive: data.refreshActive,
  });

  const jumpToRegistrations = (nextStatus?: "" | RegistrationStatusCode) => {
    if (nextStatus !== undefined) {
      data.setStatusFilter(nextStatus);
      data.setPage(1);
    }
    setActiveSection("registrations");
  };

  const activeUser = data.account
    ? { ...user, name: data.account.name, email: data.account.email }
    : user;

  return (
    <div className="flex h-dvh flex-col bg-[#F8FAFC] text-slate-900">
      <AdminHeader
        rail={rail}
        isRefreshing={data.coreLoading || data.regLoading}
        user={activeUser}
        onToggleRail={() => setRail((prev) => !prev)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onRefresh={data.refreshActive}
      />

      <div className="flex min-h-0 flex-1">
        <AdminSidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          rail={rail}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          pendingCount={data.stats.menungguVerifikasi}
          user={activeUser}
        />

        <main className="min-w-0 flex-1 overflow-auto p-4">
          <div className="flex w-full flex-col gap-4">
            {data.loadError ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700">
                <div className="flex items-center gap-2 font-medium">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{data.loadError}</span>
                </div>
                <button
                  type="button"
                  onClick={data.refreshActive}
                  className="cursor-pointer rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                >
                  Coba Lagi
                </button>
              </div>
            ) : null}

            {activeSection === "overview" ? (
              <AdminOverviewView
                stats={data.stats}
                settings={data.settings}
                recentRegistrations={data.recentRegistrations}
                isExporting={actions.isExporting}
                onExportExcel={() => void actions.handleExportExcel()}
                onOpenSettings={() => setActiveSection("settings")}
                onViewAll={jumpToRegistrations}
                onSelectRegistration={(id) => void actions.handleOpenDetail(id)}
              />
            ) : null}

            {activeSection === "registrations" ? (
              <AdminRegistrationsView
                items={data.items}
                loading={data.regLoading}
                search={data.search}
                jalurFilter={data.jalurFilter}
                statusFilter={data.statusFilter}
                page={data.page}
                totalPages={data.totalPages}
                totalCount={data.totalCount}
                isExporting={actions.isExporting}
                onExportExcel={() => void actions.handleExportExcel()}
                onSearchChange={(val) => {
                  data.setSearch(val);
                  data.setPage(1);
                }}
                onJalurChange={(val) => {
                  data.setJalurFilter(val);
                  data.setPage(1);
                }}
                onStatusChange={(st) => {
                  data.setStatusFilter(st);
                  data.setPage(1);
                }}
                onPageChange={data.setPage}
                onSelectRegistration={(id) => void actions.handleOpenDetail(id)}
                onDeleteRegistration={(item) => actions.setDeleteTarget(item)}
              />
            ) : null}

            {activeSection === "documents" ? (
              <AdminDocumentsView
                documents={data.academicDocs}
                loading={data.coreLoading}
                onSaved={(saved, isNew) => {
                  data.setAcademicDocs((prev) =>
                    isNew
                      ? [saved, ...prev]
                      : prev.map((d) => (d.id === saved.id ? saved : d))
                  );
                  actions.showToast(
                    isNew
                      ? `Dokumen "${saved.title}" ditambahkan.`
                      : `Dokumen "${saved.title}" diperbarui.`
                  );
                  data.refreshActive();
                }}
                onDeleted={(id) => {
                  data.setAcademicDocs((prev) =>
                    prev.filter((d) => d.id !== id)
                  );
                  actions.showToast("Dokumen akademik dihapus.");
                  data.refreshActive();
                }}
              />
            ) : null}

            {activeSection === "settings" ? (
              <AdminSettingsView
                key={data.settings.updatedAt || "default"}
                settings={data.settings}
                account={data.account}
                fallbackUser={activeUser}
                auditLogs={data.auditLogs}
                loading={data.coreLoading}
                onSettingsSaved={(next) => {
                  data.setSettings(next);
                  actions.showToast("Pengaturan SPMB berhasil disimpan.");
                  data.refreshActive();
                }}
                onAccountSaved={(updated, passwordChanged) => {
                  data.setAccount(updated);
                  actions.showToast(
                    passwordChanged
                      ? "Kata sandi & profil admin diperbarui."
                      : "Profil akun admin diperbarui."
                  );
                  data.refreshActive();
                }}
              />
            ) : null}
          </div>
        </main>
      </div>

      {actions.toast ? (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          {actions.toast}
        </div>
      ) : null}

      {actions.selectedId ? (
        <RegistrationDetailModal
          key={actions.selectedDetail?.id ?? "loading"}
          detail={actions.selectedDetail}
          loading={actions.detailLoading}
          academicYear={data.settings.academicYear}
          onClose={() => {
            actions.setSelectedId(null);
            actions.setSelectedDetail(null);
          }}
          onSaved={(updated) => {
            actions.setSelectedDetail(updated);
            actions.showToast(`Verifikasi ${updated.namaLengkap} disimpan.`);
            data.refreshActive();
          }}
        />
      ) : null}

      <ConfirmDialog
        open={Boolean(actions.deleteTarget)}
        title="Hapus Data Pendaftar?"
        description={
          actions.deleteTarget
            ? `Data pendaftar "${actions.deleteTarget.namaLengkap}" (${actions.deleteTarget.registrationNumber}) beserta seluruh berkasnya akan dihapus permanen.`
            : ""
        }
        confirmLabel="Hapus Permanen"
        loading={actions.deleting}
        onConfirm={() => void actions.confirmDeleteRegistration()}
        onCancel={() => actions.setDeleteTarget(null)}
      />
    </div>
  );
}
