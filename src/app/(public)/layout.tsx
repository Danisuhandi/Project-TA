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
    <div className="flex min-h-screen flex-col bg-sky-50">
      <Navbar
        userName={session?.user?.name}
        userRole={session?.user?.role}
      />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-sky-100 bg-white py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} SD My Dolphin Christian School — Smart
        Student Admission System
      </footer>
      <ChatWidget />
    </div>
  );
}
