import { IntroSplashScreen } from "@/components/home/IntroSplashScreen";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <IntroSplashScreen />
      {children}
    </div>
  );
}
