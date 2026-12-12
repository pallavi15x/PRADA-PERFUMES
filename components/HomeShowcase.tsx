"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { fragrance as F } from "@/lib/content";
import { frameSrc } from "@/lib/frames";

const CHAPTERS = [
  {
    num: "01",
    eyebrow: "Olfactory Architecture",
    title: "The Fragrance",
    description:
      "Explore the three-stage olfactory pyramid—from cold-pressed Calabrian bergamot to Tunisian neroli bud and bio-converted Ambrofix™.",
    highlight: "Interactive Radar & Evolution",
    href: "/fragrance",
    cta: "Explore Olfactory Pyramid",
    img: frameSrc(253),
    alt: "Warm amber elixir of PRADA Paradoxe"
  },
  {
    num: "02",
    eyebrow: "Architectural Crystal",
    title: "Craftsmanship & Story",
    description:
      "Examine every cut of the asymmetrical triangular flacon with interactive anatomical callouts, golden light refraction, and floral mist.",
    highlight: "Optical Inspector · 3 Pillars",
    href: "/craftsmanship",
    cta: "View Craftsmanship",
    img: frameSrc(400),
    alt: "Luminous floral mist of PRADA Paradoxe"
  },
  {
    num: "03",
    eyebrow: "Bespoke Studio",
    title: "The Maison Atelier",
    description:
      "Preview 3D-tilted laser engraving in Gold Foil or Platinum Etch directly on the crystal bottle and visualize your wearing sillage.",
    highlight: "3D Monogram · Sillage Waves",
    href: "/atelier",
    cta: "Open Bespoke Atelier",
    img: frameSrc(85),
    alt: "Faceted PRADA Paradoxe flacon ready for engraving"
  },
  {
    num: "04",
    eyebrow: "Heritage & Refill",
    title: "The Maison Philosophy",
    description:
      "Discover how first-bloom botanicals, biotechnology, and 40% lighter refillable glass unite in the Paradox Equilibrium.",
    highlight: "Milano · Dal 1913",
    href: "/maison",
    cta: "Read Maison Philosophy",
    img: frameSrc(160),
    alt: "PRADA Paradoxe architectural silhouette"
  }
];

const SIGNATURE_METRICS = [
  { label: "Olfactory Family", value: F.family },
  { label: "Longevity", value: "10 – 12 Hours" },
  { label: "Refillable Formats", value: "30 · 50 · 90 ml" },
  { label: "Glass Reduction", value: "40% Lighter Refill System" }
];

export default function HomeShowcase() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    });
  };

  return (
    <section id="overview" className="relative py-20 sm:py-24 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            "radial-gradient(60% 70% at 50% 0%, rgba(215, 177, 118, 0.09) 0%, transparent 75%)"
        }}
      />

      <div className="container relative">
        {/* Section Header */}
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="label mb-3 text-gold">{F.subtitle}</p>
            <h2 className="font-serif text-4xl font-light italic leading-[1.08] text-ivory sm:text-5xl lg:text-6xl">
              {F.name}, explored in four chapters.
            </h2>
          </div>
          <div className="max-w-md space-y-4">
            <p className="text-base leading-relaxed text-beige">{F.intro}</p>
            <Link
              href="/fragrance"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-gold transition-colors hover:text-ivory"
            >
              <span>Inspect Olfactory Architecture</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>

        {/* Stripe-inspired Spec Strip */}
        <Reveal delay={0.08} className="mt-10 sm:mt-12">
          <div className="grid grid-cols-1 divide-y divide-gold/20 rounded-sm border border-gold/25 bg-surface/90 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            {SIGNATURE_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.label}
                whileHover={{ backgroundColor: "rgba(30, 25, 21, 0.9)" }}
                transition={{ duration: 0.25 }}
                className="px-5 py-5 sm:px-6 sm:py-6"
              >
                <div className="flex items-center justify-between">
                  <p className="label text-muted">{metric.label}</p>
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold/60" />
                </div>
                <p className="mt-1.5 font-serif text-xl font-normal italic text-ivory sm:text-2xl">
                  {metric.value}
                </p>
                <span className="sr-only">Spec {idx + 1}</span>
              </motion.div>
            ))}
          </div>
        </Reveal>

        {/* 4-Chapter Multi-Page Gateway Grid with Cursor Spotlight */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:gap-7">
          {CHAPTERS.map((ch, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <Reveal key={ch.href} delay={idx * 0.07}>
                <Link
                  href={ch.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onMouseMove={handleMove}
                  className="stripe-card group relative flex h-full flex-col overflow-hidden rounded-sm"
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
                    style={{
                      opacity: isHovered ? 1 : 0,
                      background: `radial-gradient(320px circle at ${pointer.x}% ${pointer.y}%, rgba(215, 177, 118, 0.14), transparent 72%)`
                    }}
                  />

                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-ink">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ch.img}
                      alt={ch.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-transparent to-ink/30"
                    />
                    <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-sm border border-gold/35 bg-ink/85 px-3 py-1 backdrop-blur-md">
                      <span className="text-xs font-medium tracking-[0.2em] text-gold">{ch.num}</span>
                      <span className="h-3 w-px bg-gold/35" />
                      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-ivory">
                        {ch.eyebrow}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-20 flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <h3 className="font-serif text-3xl font-light italic text-ivory transition-colors group-hover:text-gold sm:text-4xl">
                        {ch.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-beige">
                        {ch.description}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-gold/20 pt-5">
                      <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                        {ch.highlight}
                      </span>
                      <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-gold transition-transform duration-300 group-hover:translate-x-1">
                        <span>{ch.cta}</span>
                        <span aria-hidden>→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
