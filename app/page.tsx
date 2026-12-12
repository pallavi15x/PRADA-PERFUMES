import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import HomeShowcase from "@/components/HomeShowcase";
import FinalCta from "@/components/FinalCta";

export default function HomePage() {
  return (
    <main className="relative">
      <Hero />
      <Marquee />
      <HomeShowcase />
      <FinalCta />
    </main>
  );
}
