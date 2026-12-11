"use client";
import Reveal from "./Reveal";
import { fragrance as F } from "@/lib/content";

export default function Philosophy() {
  return (
    <section id="collection" className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
      <div className="grid gap-14 md:grid-cols-2">
        <Reveal>
          <p className="label mb-4 text-gold">Maison Philosophy</p>
          <h2 className="font-serif text-5xl font-light leading-[1.02] md:text-7xl">
            Some things are felt, never seen.
          </h2>
        </Reveal>
        <Reveal delay={0.2} className="self-end">
          <p className="max-w-md font-serif text-xl leading-loose text-beige">
            A fragrance is the most personal thing you wear. It arrives before you do and lingers
            after you leave, and it holds a memory no one else can read. It asks for no explanation.
            It is simply, quietly, yours.
          </p>
        </Reveal>
      </div>

      {/* 3 Craftsmanship Pillars */}
      <div className="mt-16 grid gap-6 border-t border-gold/25 pt-12 md:grid-cols-3">
        {F.pillars.map((p, idx) => (
          <Reveal key={p.num} delay={idx * 0.1}>
            <article className="group h-full border border-gold/15 bg-char/35 p-6 transition-colors duration-500 hover:border-gold/50">
              <div className="flex items-center justify-between">
                <span className="label text-gold">{p.num}</span>
                <span className="h-px w-8 bg-gold/40 transition-all duration-500 group-hover:w-14 group-hover:bg-gold" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-light italic text-ivory">{p.title}</h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-beige">{p.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
