import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Navbar } from "@/components/shared/Navbar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login-staf");
  }
  if (session.user.role !== "ADMIN") {
    redirect("/kepala-sekolah");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar userName={session.user.name} userRole={session.user.role} />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
