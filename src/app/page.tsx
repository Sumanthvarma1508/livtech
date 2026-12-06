import { HomeExperience } from "@/components/home/HomeExperience";
import { HomeNav } from "@/components/home/HomeNav";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeIntro } from "@/components/home/HomeIntro";
import { HomeProducts } from "@/components/home/HomeProducts";
import { HomeStack } from "@/components/home/HomeStack";
import { HomeExperienceSection } from "@/components/home/ExperienceSection";
import { HomeCTA } from "@/components/home/HomeCTA";

export default function HomePage() {
  return (
    <HomeExperience>
      <HomeNav />
      <div className="home-grain" aria-hidden />

      {/* The hero stays pinned (CSS sticky) while the studio intro slides up over it. */}
      <div className="relative">
        <div className="sticky top-0 z-0">
          <HomeHero />
        </div>
        <HomeIntro />
      </div>

      <HomeProducts />
      <HomeStack />
      <HomeExperienceSection />
      <HomeCTA />
    </HomeExperience>
  );
}
