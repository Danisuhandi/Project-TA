import { IntroSplashScreen } from "@/components/home/IntroSplashScreen";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F5F7FB] text-slate-900">
      <IntroSplashScreen />
      {children}
    </div>
  );
}
