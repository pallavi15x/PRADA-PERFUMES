import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Atelier from "@/components/Atelier";
import Reveal from "@/components/Reveal";
import { fragrance as F } from "@/lib/content";

export const metadata: Metadata = {
  title: "The Maison Atelier | PRADA Paradoxe",
  description:
    "Preview custom Gold Foil or Platinum Etch monogram engraving on the PRADA Paradoxe crystal flacon and tailor your wearing ritual."
};

export default function AtelierPage() {
  return (
    <main>
      <PageHeader
        eyebrow="The Maison Atelier"
        title="Bespoke Engraving & Ritual"
        description="Preview custom monogramming on the crystal flacon and tailor your wearing ritual."
        breadcrumb="Atelier"
        aside={
          <div className="stripe-card rounded-sm p-6">
            <p className="label text-gold">Atelier Service</p>
            <p className="mt-3 text-base leading-relaxed text-beige">
              Up to 4-character monogramming in Gold Foil or Platinum Etch across 30 ml, 50 ml, and
              90 ml refillable formats.
            </p>
            <Link
              href="/fragrance"
              className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:text-ivory"
            >
              <span>Compare Flacon Formats</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        }
      />

      <Atelier showHeading={false} />

      <section className="border-t border-gold/20 py-16 sm:py-20 lg:py-24">
        <div className="container">
          <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label mb-3 text-gold">Application Guide</p>
              <h2 className="font-serif text-3xl font-light italic text-ivory sm:text-4xl md:text-5xl">
                Three Moments of Sillage
              </h2>
            </div>
            <Link
              href="/maison"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:text-ivory"
            >
              <span>Read Maison Philosophy</span>
              <span aria-hidden>→</span>
            </Link>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {F.rituals.map((ritual, idx) => (
              <Reveal key={ritual.id} delay={idx * 0.08}>
                <article className="stripe-card h-full rounded-sm p-7 sm:p-8">
                  <p className="label text-gold">{ritual.timeOfDay}</p>
                  <h3 className="mt-3 font-serif text-2xl font-light italic text-ivory sm:text-3xl">
                    {ritual.name}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-beige">{ritual.ritual}</p>
                  <div className="mt-6 border-t border-gold/20 pt-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted">Accord</p>
                    <p className="mt-1 text-sm font-medium text-ivory">{ritual.accord}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
