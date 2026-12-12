import Link from "next/link";
import { fragrance as F } from "@/lib/content";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "The Fragrance", href: "/fragrance" },
  { label: "Craftsmanship", href: "/craftsmanship" },
  { label: "Maison Atelier", href: "/atelier" },
  { label: "The Maison", href: "/maison" }
];

export default function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-[#0F0D0B]">
      <div className="container py-14 sm:py-16 lg:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-flex items-baseline gap-3">
              <span className="font-serif text-2xl tracking-[0.36em] text-ivory">PRADA</span>
              <span className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
                Milano · Dal 1913
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-beige">
              {F.intro}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/atelier"
                className="inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-gold-light"
              >
                <span>Bespoke Engraving</span>
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/fragrance"
                className="inline-flex items-center rounded-sm border border-gold/35 bg-surface px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:border-gold"
              >
                Explore Notes
              </Link>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <p className="label text-gold">Navigation</p>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-beige transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Olfactory Architecture */}
          <div>
            <p className="label text-gold">Olfactory Pyramid</p>
            <ul className="mt-4 space-y-3">
              {F.noteStages.map((stage) => (
                <li key={stage.id}>
                  <Link href="/fragrance" className="group block">
                    <span className="block text-sm font-medium text-ivory transition-colors group-hover:text-gold">
                      {stage.label}
                    </span>
                    <span className="block text-xs text-muted">{stage.origin}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Flacon Formats */}
          <div>
            <p className="label text-gold">Refillable Flacons</p>
            <ul className="mt-4 space-y-3">
              {F.sizes.map((size) => (
                <li key={size.ml} className="flex items-baseline justify-between gap-3 border-b border-gold/15 pb-2">
                  <span className="text-sm font-medium text-ivory">{size.ml}</span>
                  <span className="text-xs text-beige">{size.edition}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-gold/20 pt-6 text-xs tracking-[0.16em] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="uppercase">PRADA Paradoxe — Eau de Parfum · Concept Experience</p>
          <p className="uppercase text-beige/80">Amber Floral · Refillable Crystal Architecture</p>
        </div>
      </div>
    </footer>
  );
}
