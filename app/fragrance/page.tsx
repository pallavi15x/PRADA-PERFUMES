import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Details from "@/components/Details";
import Reveal from "@/components/Reveal";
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

      {/* Flacon Editions Comparison Grid */}
      <section className="border-t border-gold/20 py-16 sm:py-20 lg:py-24">
        <div className="container">
          <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label mb-3 text-gold">Refillable Architecture</p>
              <h2 className="font-serif text-3xl font-light italic text-ivory sm:text-4xl md:text-5xl">
                Three Flacon Proportions
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-beige">
              {F.bottle}
            </p>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {F.sizes.map((size, idx) => (
              <Reveal key={size.ml} delay={idx * 0.08}>
                <article className="stripe-card flex h-full flex-col justify-between rounded-sm p-7 sm:p-8">
                  <div>
                    <div className="flex items-baseline justify-between gap-3 border-b border-gold/20 pb-4">
                      <h3 className="font-serif text-3xl font-light text-ivory sm:text-4xl">
                        {size.ml}
                      </h3>
                      <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
                        {size.sprays}
                      </span>
                    </div>
                    <p className="mt-5 text-sm font-medium uppercase tracking-[0.18em] text-ivory">
                      {size.edition}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-beige">{size.detail}</p>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-gold/15 pt-5">
                    <span className="text-xs uppercase tracking-[0.16em] text-muted">
                      {size.refillable}
                    </span>
                    <Link
                      href="/atelier"
                      className="text-xs font-medium uppercase tracking-[0.18em] text-gold transition-colors hover:text-ivory"
                    >
                      Engrave →
                    </Link>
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
