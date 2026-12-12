"use client";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { macro, type MacroItem } from "@/lib/content";
import Reveal, { EASE } from "./Reveal";

interface Hotspot {
  id: string;
  x: number;
  y: number;
  title: string;
  detail: string;
}

const MACRO_HOTSPOTS: Hotspot[][] = [
  [
    {
      id: "cap",
      x: 50,
      y: 26,
      title: "Obsidian Geometric Cap",
      detail: "Matte black architectural crown calibrated for a weighted, airtight seal."
    },
    {
      id: "bevel",
      x: 38,
      y: 56,
      title: "Faceted Crystal Triangle",
      detail: "Tilted PRADA emblem engineered to rest dynamically on its sculpted corner."
    },
    {
      id: "base",
      x: 61,
      y: 72,
      title: "Refillable Glass Base",
      detail: "40% lighter recyclable crystal engineered for continuous maison refills."
    }
  ],
  [
    {
      id: "elixir",
      x: 48,
      y: 50,
      title: "Warm Ambergris Refraction",
      detail: "Bio-converted Ambrofix™ catches golden light through thick crystal walls."
    },
    {
      id: "meniscus",
      x: 62,
      y: 38,
      title: "Luminous Floral Infusion",
      detail: "First-bloom Tunisian neroli bud suspended in crystalline clarity."
    }
  ],
  [
    {
      id: "atomizer",
      x: 50,
      y: 44,
      title: "Micro-Diffusion Atomizer",
      detail: "Calibrated high-precision nozzle releases an ultra-fine floral veil."
    },
    {
      id: "mist",
      x: 64,
      y: 62,
      title: "Suspended Sillage Cloud",
      detail: "Weightless droplets disperse bright bergamot and jasmine evenly across skin."
    }
  ]
];

function EditorialFrame({ m, idx }: { m: MacroItem; idx: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    });
  };

  return (
    <Reveal delay={idx * 0.08}>
      <figure
        ref={ref}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={handleMove}
        className="stripe-card group relative overflow-hidden rounded-sm"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-ink">
          <motion.div style={{ y }} className="h-full w-full will-change-transform">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={m.src}
              alt={m.cap}
              loading="lazy"
              decoding="async"
              className="h-full w-full scale-[1.06] object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.1]"
            />
          </motion.div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(240px circle at ${pointer.x}% ${pointer.y}%, rgba(234, 208, 163, 0.22), transparent 72%)`
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_54%,rgba(12,11,10,0.65)_100%)]"
          />
          <div className="absolute left-4 top-4 rounded-sm border border-gold/30 bg-ink/80 px-2.5 py-1 backdrop-blur-md">
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
              0{idx + 1} · Macro Study
            </span>
          </div>
        </div>
        <figcaption className="flex flex-col gap-1.5 border-t border-gold/20 px-5 py-4 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-3 sm:px-6 sm:py-5">
          <span className="font-serif text-xl font-light italic text-ivory sm:text-2xl">
            {m.title}
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-beige">
            {m.cap}
          </span>
        </figcaption>
      </figure>
    </Reveal>
  );
}

export default function Macro({ showHeading = true }: { showHeading?: boolean }) {
  const [activeStudy, setActiveStudy] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(0);
  const prefersReduced = useReducedMotion();

  const currentMacro = macro[activeStudy] ?? macro[0];
  const hotspots = MACRO_HOTSPOTS[activeStudy] ?? MACRO_HOTSPOTS[0];
  const currentHotspot = hotspots[activeHotspot] ?? hotspots[0];

  const selectStudy = (idx: number) => {
    setActiveStudy(idx);
    setActiveHotspot(0);
  };

  return (
    <section id="story" aria-label="Craftsmanship details" className="py-14 sm:py-20 lg:py-24">
      <div className="container">
        {showHeading && (
          <Reveal className="mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label mb-3 text-gold">Craftsmanship</p>
              <h2 className="font-serif text-3xl font-light italic text-ivory sm:text-4xl md:text-5xl">
                Every facet, considered.
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-beige">
              Cut crystal, warm amber essence, and an effortless mist—captured at full clarity.
            </p>
          </Reveal>
        )}

        {/* Interactive Optical Loupe & Anatomical Inspector */}
        <Reveal>
          <div className="stripe-card overflow-hidden rounded-sm p-5 sm:p-7 lg:p-8">
            <div className="flex flex-col gap-4 border-b border-gold/20 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="label text-gold">Interactive Optical Inspector</p>
                <p className="mt-1 font-serif text-2xl font-light italic text-ivory sm:text-3xl">
                  Inspect each architectural layer
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {macro.map((item, idx) => {
                  const active = idx === activeStudy;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => selectStudy(idx)}
                      className={`relative rounded-sm px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
                        active
                          ? "text-ink"
                          : "border border-gold/25 bg-ink/60 text-beige hover:border-gold/60 hover:text-ivory"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="macroStudyTab"
                          transition={{ duration: 0.38, ease: EASE }}
                          className="absolute inset-0 rounded-sm bg-gold"
                        />
                      )}
                      <span className="relative z-10">{item.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.45fr_0.9fr] lg:items-stretch">
              {/* Interactive Hotspot Stage */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-gold/25 bg-ink">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentMacro.src}
                    src={currentMacro.src}
                    alt={currentMacro.cap}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(12,11,10,0.72)_100%)]"
                />

                {/* Animated Scanning Line */}
                {!prefersReduced && (
                  <motion.div
                    aria-hidden
                    animate={{ top: ["0%", "100%", "0%"] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent"
                  />
                )}

                {/* Clickable Hotspot Nodes */}
                {hotspots.map((spot, idx) => {
                  const selected = idx === activeHotspot;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveHotspot(idx)}
                      aria-label={`Inspect ${spot.title}`}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                    >
                      {!prefersReduced && (
                        <span
                          className={`absolute inset-0 -m-2 rounded-full border border-gold/70 ${
                            selected ? "animate-ping" : "opacity-0 group-hover:opacity-100"
                          }`}
                        />
                      )}
                      <span
                        className={`relative flex h-7 w-7 items-center justify-center rounded-full border text-[10px] font-semibold transition-all duration-300 ${
                          selected
                            ? "scale-110 border-gold-light bg-gold text-ink shadow-[0_0_20px_rgba(234,208,163,0.85)]"
                            : "border-gold/80 bg-ink/85 text-ivory backdrop-blur-md hover:scale-110 hover:border-gold"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Hotspot Detail Panel */}
              <div className="flex flex-col justify-between rounded-sm border border-gold/20 bg-ink/75 p-6">
                <div>
                  <div className="flex items-center justify-between border-b border-gold/20 pb-3">
                    <span className="label text-gold">Detail Pin 0{activeHotspot + 1}</span>
                    <span className="text-xs uppercase tracking-[0.18em] text-muted">
                      {currentMacro.title}
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentHotspot.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="mt-5"
                    >
                      <h3 className="font-serif text-2xl font-light italic text-ivory sm:text-3xl">
                        {currentHotspot.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-beige">
                        {currentHotspot.detail}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-6 space-y-2 border-t border-gold/15 pt-5">
                  <p className="label text-muted">Select Callout</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {hotspots.map((spot, idx) => (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveHotspot(idx)}
                        className={`rounded-sm border px-3 py-1.5 text-xs uppercase tracking-[0.14em] transition-colors ${
                          idx === activeHotspot
                            ? "border-gold bg-gold/20 text-gold"
                            : "border-gold/25 text-beige hover:border-gold/55 hover:text-ivory"
                        }`}
                      >
                        {spot.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Full Parallax Trio Gallery */}
        <div className="mt-8 grid gap-6 sm:gap-7 md:grid-cols-3">
          {macro.map((m, idx) => (
            <EditorialFrame key={m.title} m={m} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
