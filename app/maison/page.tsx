import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Philosophy from "@/components/Philosophy";
import FinalCta from "@/components/FinalCta";

export const metadata: Metadata = {
  title: "The Maison | PRADA Paradoxe",
  description:
    "Discover the philosophy behind PRADA Paradoxe: first-bloom Tunisian neroli, bio-converted amber, and refillable crystal architecture."
};

export default function MaisonPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Maison Philosophy · Dal 1913"
        title="The Maison"
        description="Where Milanese architectural restraint meets botanical luminosity and bio-converted craft."
        breadcrumb="The Maison"
        aside={
          <div className="stripe-card rounded-sm p-6">
            <p className="label text-gold">Milano Heritage</p>
            <p className="mt-3 text-base leading-relaxed text-beige">
              Every flacon is engineered for continuous refillability—reducing glass weight by 40%
              without compromising the weighted PRADA triangle.
            </p>
            <Link
              href="/craftsmanship"
              className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-gold transition-colors hover:text-ivory"
            >
              <span>View Craftsmanship Gallery</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        }
      />

      <Philosophy showPillars={true} />
      <FinalCta />
    </main>
  );
}
