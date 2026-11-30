import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Navbar } from "@/components/shared/Navbar";
import { Sidebar, type SidebarItem } from "@/components/shared/Sidebar";

const adminMenu: SidebarItem[] = [
  { label: "Dashboard Admin", href: "/admin", icon: "dashboard" },
  { label: "Data Pendaftar", href: "/admin/pendaftar", icon: "users" },
  { label: "Knowledge Chatbot", href: "/admin/chatbot", icon: "chatbot" },
  { label: "Laporan & Export", href: "/admin/laporan", icon: "laporan" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  if (session.user.role !== "ADMIN") {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-sky-50">
      <Navbar
        userName={session.user.name}
        userRole={session.user.role}
      />
      <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
        <Sidebar title="Panel Panitia SPMB" items={adminMenu} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
