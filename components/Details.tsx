import Reveal from "./Reveal";
import {fragrance as F} from "@/lib/content";

export default function Details() {
  const rows: [string, string][] = [
    ["Family", F.family], ["Top", F.notes.top], ["Heart", F.notes.heart],
    ["Base", F.notes.base], ["Bottle", F.bottle], ["Sizes", F.sizes.join("  /  ")]
  ];
  return (
    <section id="fragrance" className="mx-auto grid max-w-6xl gap-16 px-6 py-32 md:grid-cols-[1fr_1.1fr] md:px-10 md:py-48">
      <Reveal>
        <h2 className="font-serif text-5xl font-light leading-none md:text-7xl">{F.name}</h2>
        <p className="mt-10 max-w-md font-serif text-xl leading-relaxed text-beige">{F.intro}</p>
        <a href={F.discoverHref} className="mt-12 inline-block border-b border-gold pb-1 text-xs uppercase tracking-[.3em] text-gold transition-colors duration-700 hover:text-ivory">Discover More</a>
      </Reveal>
      <Reveal delay={0.2}>
        <dl>
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6rem_1fr] gap-6 border-t border-gold/35 py-6">
              <dt className="label pt-1">{k}</dt>
              <dd className="font-light leading-relaxed">{v}</dd>
            </div>
          ))}
          <div className="rule" />
        </dl>
      </Reveal>
    </section>
  );
}
