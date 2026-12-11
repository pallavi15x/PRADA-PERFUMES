import Reveal from "./Reveal";
import {fragrance as F} from "@/lib/content";
import {frameSrc} from "@/lib/frames";

const mask = "radial-gradient(ellipse at center,#000 42%,transparent 72%)";

export default function FinalCta() {
  return (
    <section id="discover" className="relative flex min-h-[75svh] flex-col items-center justify-center overflow-hidden px-4 py-20 text-center sm:px-6 md:min-h-[85svh] md:py-24">
      <div aria-hidden className="absolute inset-0" style={{background: "radial-gradient(ellipse 45% 40% at 50% 38%,rgba(201,160,108,.22),transparent 70%)"}} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={frameSrc(85)} alt="PRADA perfume bottle" loading="lazy" decoding="async"
        className="relative aspect-[16/9] w-[min(92vw,38rem)] object-cover" style={{WebkitMaskImage: mask, maskImage: mask}} />
      <Reveal className="relative -mt-2 sm:-mt-4">
        <h2 className="font-serif text-4xl font-light italic sm:text-5xl md:text-7xl">Make it unforgettable.</h2>
        <p className="mt-4 text-sm font-light text-beige sm:mt-6 sm:text-base">Discover the art of your signature fragrance.</p>
        <a href={F.collectionHref} className="mt-9 inline-block border border-gold px-7 py-3.5 text-xs uppercase tracking-[.26em] text-gold transition-colors duration-[900ms] hover:bg-gold hover:text-ink sm:mt-12 sm:px-10 sm:py-4 sm:tracking-[.3em]">Explore the Collection</a>
      </Reveal>
      <footer className="relative mt-20 text-[.62rem] uppercase tracking-[.28em] text-beige/60 sm:mt-28 sm:text-[.65rem] sm:tracking-[.3em]">PRADA — Concept site</footer>
    </section>
  );
}
