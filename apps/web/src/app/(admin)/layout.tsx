import { StaffPortalLayout } from "@/components/shared/StaffPortalLayout";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StaffPortalLayout requiredRole="ADMIN" fallbackPath="/kepala-sekolah">
      {children}
    </StaffPortalLayout>
  );
}
