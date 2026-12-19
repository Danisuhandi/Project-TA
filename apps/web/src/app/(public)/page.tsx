import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroBanner } from "@/components/home/HeroBanner";
import { SchoolOverviewSection } from "@/components/home/SchoolOverviewSection";
import { PrincipalWelcomeSection } from "@/components/home/PrincipalWelcomeSection";
import { TeachersStaffSection } from "@/components/home/TeachersStaffSection";
import { VideoGallerySection } from "@/components/home/VideoGallerySection";
import { NewsAnnouncementsSection } from "@/components/home/NewsAnnouncementsSection";
import { ChatbotFloatingButton } from "@/components/chatbot/ChatbotFloatingButton";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#F5F7FB] text-slate-900">
      <ScrollProgressBar />

      <Navbar variant="hero" />

      <main className="pb-2 sm:pb-4">
        <HeroBanner />

        <SchoolOverviewSection />

        <PrincipalWelcomeSection />

        <TeachersStaffSection />

        <VideoGallerySection />

        <NewsAnnouncementsSection />
      </main>

      <Footer />

      <ChatbotFloatingButton />
    </div>
  );
}
