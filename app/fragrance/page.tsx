import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Details from "@/components/Details";
import FlaconShowcase from "@/components/FlaconShowcase";
import { fragrance as F } from "@/lib/content";

export const metadata: Metadata = {
  title: "The Fragrance | PRADA Paradoxe",
  description:
    "Explore the Amber Floral olfactory pyramid of PRADA Paradoxe: Calabrian bergamot, Tunisian neroli bud, and bio-converted Ambrofix™."
};

export default function FragrancePage() {
  return (
    <main>
      <PageHeader
        eyebrow={F.subtitle}
        title="The Fragrance"
        description={F.intro}
        breadcrumb="The Fragrance"
        aside={
          <div className="stripe-card rounded-sm p-6">
            <p className="label text-gold">Signature Architecture</p>
            <dl className="mt-4 space-y-3 border-t border-gold/20 pt-4">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-xs uppercase tracking-[0.18em] text-muted">Olfactory Family</dt>
                <dd className="font-serif text-lg italic text-ivory">{F.family}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-xs uppercase tracking-[0.18em] text-muted">Longevity</dt>
                <dd className="font-serif text-lg italic text-ivory">10 – 12 Hours</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-xs uppercase tracking-[0.18em] text-muted">Flacon</dt>
                <dd className="text-right text-sm text-beige">Refillable Triangle Crystal</dd>
              </div>
            </dl>
          </div>
        }
      />

      <Details />
      <FlaconShowcase />
    </main>
  );
}
