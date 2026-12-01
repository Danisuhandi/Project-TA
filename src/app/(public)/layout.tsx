import { auth } from "@/lib/auth";
import { Navbar } from "@/components/shared/Navbar";
import { ChatWidget } from "@/components/chatbot/ChatWidget";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar userName={session?.user?.name} userRole={session?.user?.role} />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} SD My Dolphin Christian School Bandar
          Lampung — Sistem Penerimaan Murid Baru (SPMB)
        </div>
      </footer>
      <ChatWidget />
    </div>
  );
}
