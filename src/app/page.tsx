import React from "react";
import { HeroZunarIntro } from "@/components/HeroZunarIntro";
import { AboutIntroSection } from "@/components/AboutIntroSection";
import { ExpandShowcaseSection } from "@/components/ExpandShowcaseSection";
import { FeaturedPropertiesSection } from "@/components/FeaturedPropertiesSection";
import { SpotlightSection } from "@/components/SpotlightSection";
import { WhyStackSection } from "@/components/WhyStackSection";
import { ApproachSection } from "@/components/ApproachSection";
import { ClosingCtaSection } from "@/components/ClosingCtaSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#EFEAE2] text-[#141311]">
      <HeroZunarIntro />
      <AboutIntroSection />
      <ExpandShowcaseSection />
      <FeaturedPropertiesSection />
      <SpotlightSection />
      <WhyStackSection />
      <ApproachSection />
      <ClosingCtaSection />
      <Footer />
    </main>
  );
}
