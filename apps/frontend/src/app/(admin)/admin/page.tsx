import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { AdminDashboardShell } from "@/components/admin/AdminDashboardShell";

export default async function AdminPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login-staf");
  }

  return (
    <AdminDashboardShell
      user={{
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
        role: session.user.role,
      }}
    />
  );
}
