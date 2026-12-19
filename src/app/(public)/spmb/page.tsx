import { Suspense } from "react";
import type { Metadata } from "next";
import { ChatbotFloatingButton } from "@/components/chatbot/ChatbotFloatingButton";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SpmbHubSection } from "@/components/spmb/SpmbHubSection";

export const metadata: Metadata = {
  title: "SPMB Online | SD My Dolphin Christian School",
  description:
    "Informasi alur & syarat, formulir pendaftaran online, serta cek status berkas SPMB SD Swasta My Dolphin Christian School.",
};

export default function SpmbPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <div className="sticky top-0 z-40 print:hidden">
        <Navbar />
      </div>
      <main className="flex-1">
        <Suspense fallback={null}>
          <SpmbHubSection />
        </Suspense>
      </main>
      <div className="print:hidden">
        <Footer />
        <ChatbotFloatingButton />
      </div>
    </div>
  );
}
