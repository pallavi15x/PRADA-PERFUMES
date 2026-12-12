import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Atelier from "@/components/Atelier";
import RitualCards from "@/components/RitualCards";
import Reveal from "@/components/Reveal";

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

          <RitualCards />
        </div>
      </section>
    </main>
  );
}
