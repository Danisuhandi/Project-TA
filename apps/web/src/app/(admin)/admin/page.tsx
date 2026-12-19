import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { auth } from "@/lib/auth";
import { fetchRegistrationStats } from "@/lib/api-client";
import { StaffDashboardCard } from "@/components/shared/StaffDashboardCard";

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login-staf");
  }

  const registrationCount = await fetchRegistrationStats();

  return (
    <StaffDashboardCard
      roleBadgeText="Peran: Tata Usaha (ADMIN)"
      roleIcon={ShieldCheck}
      title="Dasbor Tata Usaha SPMB (Halaman Uji Autentikasi)"
      description="Anda berhasil masuk sebagai staf Tata Usaha SD My Dolphin Christian School."
      accessLabel="Staf Tata Usaha"
      user={session.user}
      registrationCount={registrationCount}
    />
  );
}
