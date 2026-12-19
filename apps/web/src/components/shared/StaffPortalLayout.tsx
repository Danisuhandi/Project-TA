import { redirect } from "next/navigation";
import type { StaffRole } from "@spmb/shared";
import { auth } from "@/lib/auth";
import { StaffNavbar } from "@/components/layout/StaffNavbar";

interface StaffPortalLayoutProps {
  requiredRole: StaffRole;
  fallbackPath: string;
  children: React.ReactNode;
}

export async function StaffPortalLayout({
  requiredRole,
  fallbackPath,
  children,
}: StaffPortalLayoutProps) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login-staf");
  }
  if (session.user.role !== requiredRole) {
    redirect(fallbackPath);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <StaffNavbar userName={session.user.name} userRole={session.user.role} />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
