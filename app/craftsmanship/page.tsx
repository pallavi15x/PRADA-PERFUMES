import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Macro from "@/components/Macro";
import Reveal from "@/components/Reveal";
import { fragrance as F } from "@/lib/content";

export const metadata: Metadata = {
  title: "Craftsmanship & Story | PRADA Paradoxe",
  description:
    "Cut crystal, warm amber essence, and an effortless floral mist—explore the craftsmanship behind PRADA Paradoxe."
};

export default function CraftsmanshipPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Craftsmanship · Milano"
        title="Every facet, considered."
        description="Cut crystal, warm amber essence, and an effortless mist—captured at full clarity."
        breadcrumb="Craftsmanship"
        aside={
          <div className="stripe-card rounded-sm p-6">
            <p className="label text-gold">Architectural Form</p>
            <p className="mt-3 text-base leading-relaxed text-beige">{F.bottle}</p>
            <Link
              href="/fragrance"
              className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:text-ivory"
            >
              <span>Inspect Olfactory Pyramid</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        }
      />

      <Macro showHeading={false} />

      <section className="border-t border-gold/20 py-16 sm:py-20 lg:py-24">
        <div className="container">
          <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label mb-3 text-gold">Material Integrity</p>
              <h2 className="font-serif text-3xl font-light italic text-ivory sm:text-4xl md:text-5xl">
                Three Pillars of Creation
              </h2>
            </div>
            <Link
              href="/atelier"
              className="inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-gold-light"
            >
              <span>Personalize in Atelier</span>
              <span aria-hidden>→</span>
            </Link>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {F.pillars.map((pillar, idx) => (
              <Reveal key={pillar.num} delay={idx * 0.08}>
                <article className="stripe-card group h-full rounded-sm p-7 sm:p-8">
                  <div className="flex items-center justify-between">
                    <span className="label text-gold">{pillar.num}</span>
                    <span className="h-px w-10 bg-gold/50 transition-all duration-500 group-hover:w-16 group-hover:bg-gold" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-light italic text-ivory sm:text-3xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-beige">{pillar.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
