import { redirect } from "next/navigation";
import { Eye } from "lucide-react";
import { auth } from "@/lib/auth";
import { fetchRegistrationStats } from "@/lib/api-client";
import { StaffDashboardCard } from "@/components/shared/StaffDashboardCard";

export default async function KepalaSekolahPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login-staf");
  }

  const registrationCount = await fetchRegistrationStats();

  return (
    <StaffDashboardCard
      roleBadgeText="Peran: Kepala Sekolah (KEPALA_SEKOLAH)"
      roleIcon={Eye}
      title="Dasbor Kepala Sekolah SPMB (Halaman Uji Autentikasi)"
      description="Anda berhasil masuk sebagai Kepala SD My Dolphin Christian School dengan akses monitoring."
      accessLabel="Kepala Sekolah"
      user={session.user}
      registrationCount={registrationCount}
    />
  );
}
