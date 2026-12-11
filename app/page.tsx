import AmbientGlow from "@/components/AmbientGlow";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Details from "@/components/Details";
import Macro from "@/components/Macro";
import Atelier from "@/components/Atelier";
import Philosophy from "@/components/Philosophy";
import FinalCta from "@/components/FinalCta";

export default function Page() {
  return (
    <main className="relative">
      <AmbientGlow />
      <Nav />
      <Hero />
      <Marquee />
      <Details />
      <Macro />
      <Atelier />
      <Philosophy />
      <FinalCta />
    </main>
  );
}
