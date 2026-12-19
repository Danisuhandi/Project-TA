import { AchievementBannerCard } from "./AchievementBannerCard";
import { PrincipalGreetingCard } from "./PrincipalGreetingCard";

export function PrincipalWelcomeSection() {
  return (
    <section className="w-full bg-[#F5F7FB] pb-10 sm:pb-16">
      <div className="mx-auto max-w-[1320px] space-y-6 px-4 sm:space-y-8 sm:px-6 lg:px-8">
        <AchievementBannerCard />
        <PrincipalGreetingCard />
      </div>
    </section>
  );
}
