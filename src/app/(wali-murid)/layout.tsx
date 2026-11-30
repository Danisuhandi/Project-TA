import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { Navbar } from "@/components/shared/Navbar";
import { Sidebar, type SidebarItem } from "@/components/shared/Sidebar";
import { ChatWidget } from "@/components/chatbot/ChatWidget";

const waliMenu: SidebarItem[] = [
  { label: "Ringkasan Status", href: "/dashboard", icon: "dashboard" },
  { label: "Biodata Calon Siswa", href: "/dashboard/biodata", icon: "biodata" },
  { label: "Upload Berkas", href: "/dashboard/berkas", icon: "berkas" },
];

export default async function WaliMuridLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-sky-50">
      <Navbar
        userName={session.user.name}
        userRole={session.user.role}
      />
      <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
        <Sidebar title="Portal Wali Murid" items={waliMenu} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
      <ChatWidget />
    </div>
  );
}
