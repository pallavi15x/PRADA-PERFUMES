"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal, { EASE } from "./Reveal";
import AnimatedPillars from "./AnimatedPillars";

const PARADOX_DIMENSIONS = [
  {
    id: "olfactory",
    label: "Olfactory Paradox",
    leftPole: "Crisp White Neroli",
    rightPole: "Warm Bio-Amber",
    statement:
      "Freshly picked Tunisian neroli buds bring bright, green radiance—balanced immediately against deep, velvety Ambrofix™ amber.",
    angle: 0
  },
  {
    id: "material",
    label: "Material Paradox",
    leftPole: "Sunrise Botanicals",
    rightPole: "Biotechnology",
    statement:
      "Traditional steam distillation of orange blossom meets sugarcane bio-fermentation for extraordinary tenacity on skin.",
    angle: 60
  },
  {
    id: "architectural",
    label: "Architectural Paradox",
    leftPole: "Weighted Crystal",
    rightPole: "40% Lighter Refill",
    statement:
      "An asymmetrical triangle engineered to catch golden light while reducing glass weight through endless refillability.",
    angle: 120
  }
];

export default function Philosophy({ showPillars = true }: { showPillars?: boolean }) {
  const [dimIdx, setDimIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const dim = PARADOX_DIMENSIONS[dimIdx] ?? PARADOX_DIMENSIONS[0];

  return (
    <section id="collection" className="py-14 sm:py-20 lg:py-24">
      <div className="container">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <Reveal>
            <p className="label mb-4 text-gold">Maison Philosophy</p>
            <h2 className="font-serif text-4xl font-light leading-[1.06] text-ivory sm:text-5xl md:text-6xl xl:text-7xl">
              Some things are felt, never seen.
            </h2>
            <p className="mt-6 max-w-xl font-serif text-xl leading-relaxed text-beige sm:text-2xl">
              A fragrance is the most personal thing you wear. It arrives before you do and lingers
              after you leave, and it holds a memory no one else can read. It asks for no explanation.
              It is simply, quietly, yours.
            </p>
          </Reveal>

          {/* Interactive Paradox Equilibrium Visualizer */}
          <Reveal delay={0.15}>
            <div className="stripe-card rounded-sm p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/20 pb-5">
                <p className="label text-gold">The Paradox Equilibrium</p>
                <div className="flex flex-wrap gap-1.5">
                  {PARADOX_DIMENSIONS.map((d, idx) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDimIdx(idx)}
                      className={`rounded-sm border px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                        idx === dimIdx
                          ? "border-gold bg-gold text-ink"
                          : "border-gold/25 bg-ink/50 text-beige hover:border-gold/60 hover:text-ivory"
                      }`}
                    >
                      {d.id}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dual Intersecting Geometric Triangle Diagram */}
              <div className="relative mt-6 flex h-52 items-center justify-center overflow-hidden rounded-sm border border-gold/20 bg-ink/75">
                <motion.div
                  animate={prefersReduced ? undefined : { rotate: dim.angle }}
                  transition={{ duration: 0.9, ease: EASE }}
                  className="relative flex items-center justify-center"
                >
                  <svg viewBox="0 0 200 180" className="h-44 w-44" aria-hidden>
                    <circle
                      cx="100"
                      cy="90"
                      r="72"
                      fill="none"
                      stroke="rgba(215,177,118,0.2)"
                      strokeDasharray="4 4"
                      strokeWidth="1"
                    />
                    {/* Upward Ivory Botanical Triangle */}
                    <polygon
                      points="100,22 160,126 40,126"
                      fill="rgba(245,239,230,0.06)"
                      stroke="#F5EFE6"
                      strokeOpacity="0.65"
                      strokeWidth="1.2"
                    />
                    {/* Downward Gold Amber Triangle */}
                    <polygon
                      points="40,54 160,54 100,158"
                      fill="rgba(215,177,118,0.14)"
                      stroke="#D7B176"
                      strokeWidth="1.4"
                    />
                    <circle cx="100" cy="90" r="4" fill="#EAD0A3" />
                  </svg>
                </motion.div>

                <span className="absolute left-4 top-4 rounded-sm border border-ivory/25 bg-ink/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-ivory">
                  {dim.leftPole}
                </span>
                <span className="absolute bottom-4 right-4 rounded-sm border border-gold/40 bg-ink/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-gold">
                  {dim.rightPole}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={dim.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="mt-5"
                >
                  <h3 className="font-serif text-2xl font-light italic text-ivory">
                    {dim.label}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-beige">{dim.statement}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        {showPillars && (
          <div className="mt-14 border-t border-gold/25 pt-12 sm:mt-16">
            <AnimatedPillars />
          </div>
        )}
      </div>
    </section>
  );
}
