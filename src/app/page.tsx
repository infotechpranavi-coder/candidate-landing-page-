import { HomeHero } from "@/components/home-hero";
import { HomeLazyContent } from "@/components/home-lazy-content";

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#f7f8f4] text-zinc-950">
      <HomeHero />
      <HomeLazyContent />
    </main>
  );
}
