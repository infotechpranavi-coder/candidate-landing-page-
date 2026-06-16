import { HomeHero } from "@/components/home-hero";
import { HomeLazyContent } from "@/components/home-lazy-content";

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#edf7ff] text-orange-950">
      <HomeHero />
      <HomeLazyContent />
    </main>
  );
}
