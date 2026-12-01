import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Navbar } from "@/components/shared/Navbar";

export default async function KepalaSekolahLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  if (session.user.role !== "KEPALA_SEKOLAH") {
    redirect("/admin");
  }

  return (
    <div className="min-h-screen bg-slate-50 print:bg-white">
      <Navbar userName={session.user.name} userRole={session.user.role} />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8 print:px-0 print:py-0">
        {children}
      </main>
    </div>
  );
}
