import { Hero, HeroFeatures } from "@/components/hero";
import { SportsSection } from "@/components/sports-section";
import { FAQ } from "@/components/faq";

export default function Home() {
  return (
    <>
      <Hero />
      <SportsSection />
      <HeroFeatures />
      <FAQ />
    </>
  );
}