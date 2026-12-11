import Reveal from "./Reveal";
import {fragrance as F} from "@/lib/content";
import {frameSrc} from "@/lib/frames";

const mask = "radial-gradient(ellipse at center,#000 42%,transparent 72%)";

export default function FinalCta() {
  return (
    <section id="discover" className="relative flex min-h-[85svh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      <div aria-hidden className="absolute inset-0" style={{background: "radial-gradient(ellipse 45% 40% at 50% 38%,rgba(201,160,108,.22),transparent 70%)"}} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={frameSrc(85)} alt="PRADA perfume bottle" loading="lazy" decoding="async"
        className="relative aspect-[16/9] w-[min(86vw,38rem)] object-cover" style={{WebkitMaskImage: mask, maskImage: mask}} />
      <Reveal className="relative -mt-4">
        <h2 className="font-serif text-5xl font-light italic md:text-7xl">Make it unforgettable.</h2>
        <p className="mt-6 font-light text-beige">Discover the art of your signature fragrance.</p>
        <a href={F.collectionHref} className="mt-12 inline-block border border-gold px-10 py-4 text-xs uppercase tracking-[.3em] text-gold transition-colors duration-[900ms] hover:bg-gold hover:text-ink">Explore the Collection</a>
      </Reveal>
      <footer className="relative mt-28 text-[.65rem] uppercase tracking-[.3em] text-beige/60">PRADA — Concept site</footer>
    </section>
  );
}
