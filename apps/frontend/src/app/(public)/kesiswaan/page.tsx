import { Suspense } from "react";
import type { Metadata } from "next";
import { ChatbotFloatingButton } from "@/components/chatbot/ChatbotFloatingButton";
import { KesiswaanContentSection } from "@/components/kesiswaan/KesiswaanContentSection";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: "Kesiswaan & Tata Tertib | SD My Dolphin Christian School",
  description:
    "Tata tertib, pembinaan karakter 5S, prestasi siswa, dan kegiatan ekstrakurikuler SD Swasta My Dolphin Christian School.",
};

export default function KesiswaanPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFB]">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={null}>
          <KesiswaanContentSection />
        </Suspense>
      </main>
      <Footer />
      <ChatbotFloatingButton />
    </div>
  );
}
