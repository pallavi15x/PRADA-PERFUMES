"use client";
import Reveal from "./Reveal";
import { fragrance as F } from "@/lib/content";

export default function Philosophy({ showPillars = true }: { showPillars?: boolean }) {
  return (
    <section id="collection" className="py-16 sm:py-20 lg:py-28">
      <div className="container">
        <div className="grid gap-10 sm:gap-12 md:grid-cols-2 md:gap-16">
          <Reveal>
            <p className="label mb-4 text-gold">Maison Philosophy</p>
            <h2 className="font-serif text-4xl font-light leading-[1.06] text-ivory sm:text-5xl md:text-6xl xl:text-7xl">
              Some things are felt, never seen.
            </h2>
          </Reveal>
          <Reveal delay={0.2} className="self-end">
            <p className="max-w-xl font-serif text-xl leading-relaxed text-beige sm:text-2xl">
              A fragrance is the most personal thing you wear. It arrives before you do and lingers
              after you leave, and it holds a memory no one else can read. It asks for no explanation.
              It is simply, quietly, yours.
            </p>
          </Reveal>
        </div>

        {showPillars && (
          <div className="mt-12 grid gap-6 border-t border-gold/25 pt-10 sm:mt-16 sm:pt-12 md:grid-cols-3 md:gap-7">
            {F.pillars.map((p, idx) => (
              <Reveal key={p.num} delay={idx * 0.1}>
                <article className="stripe-card group h-full rounded-sm p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="label text-gold">{p.num}</span>
                    <span className="h-px w-10 bg-gold/50 transition-all duration-500 group-hover:w-16 group-hover:bg-gold" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-light italic text-ivory sm:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-beige">{p.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
