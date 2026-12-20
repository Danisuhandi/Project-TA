import { StaffPortalLayout } from "@/components/shared/StaffPortalLayout";

export default async function KepalaSekolahLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StaffPortalLayout requiredRole="KEPALA_SEKOLAH" fallbackPath="/admin">
      {children}
    </StaffPortalLayout>
  );
}
