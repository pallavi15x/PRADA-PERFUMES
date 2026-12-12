"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal, { EASE } from "./Reveal";
import { fragrance as F } from "@/lib/content";
import { frameSrc } from "@/lib/frames";

type StageId = "top" | "heart" | "base";

interface SensoryMetrics {
  luminosity: number;
  floralcy: number;
  warmth: number;
  projection: number;
  longevity: number;
}

const STAGE_VISUALS: Record<
  StageId,
  {
    frame: number;
    aura: string;
    metrics: SensoryMetrics;
    timelineStop: number; // percentage across 0-12h evolution bar
    windowLabel: string;
  }
> = {
  top: {
    frame: 400,
    aura: "radial-gradient(circle at 50% 40%, rgba(234, 208, 163, 0.28), transparent 68%)",
    metrics: { luminosity: 96, floralcy: 52, warmth: 38, projection: 78, longevity: 40 },
    timelineStop: 16,
    windowLabel: "First Impression · 0 — 30 min"
  },
  heart: {
    frame: 253,
    aura: "radial-gradient(circle at 50% 45%, rgba(215, 177, 118, 0.32), transparent 70%)",
    metrics: { luminosity: 82, floralcy: 98, warmth: 68, projection: 92, longevity: 76 },
    timelineStop: 50,
    windowLabel: "Radiant Core · 30 min — 4 hrs"
  },
  base: {
    frame: 85,
    aura: "radial-gradient(circle at 50% 55%, rgba(196, 138, 72, 0.34), transparent 72%)",
    metrics: { luminosity: 58, floralcy: 64, warmth: 98, projection: 96, longevity: 98 },
    timelineStop: 86,
    windowLabel: "Midnight Sillage · 4 — 12+ hrs"
  }
};

const RADAR_AXES: { key: keyof SensoryMetrics; label: string; angleDeg: number }[] = [
  { key: "luminosity", label: "Luminosity", angleDeg: -90 },
  { key: "floralcy", label: "Floralcy", angleDeg: -18 },
  { key: "warmth", label: "Warmth", angleDeg: 54 },
  { key: "longevity", label: "Longevity", angleDeg: 126 },
  { key: "projection", label: "Sillage", angleDeg: 198 }
];

function polarPoint(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad)
  };
}

function buildRadarPoints(metrics: SensoryMetrics, cx = 110, cy = 104, maxR = 66) {
  return RADAR_AXES.map((axis) => {
    const val = metrics[axis.key] / 100;
    const pt = polarPoint(cx, cy, maxR * val, axis.angleDeg);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(" ");
}

const SIZE_SCALE = [0.74, 0.87, 1.0];

export default function Details() {
  const [activeNote, setActiveNote] = useState<StageId>("heart");
  const [activeSize, setActiveSize] = useState(1);
  const [autoEvolve, setAutoEvolve] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!autoEvolve || prefersReduced) return;
    const order: StageId[] = ["top", "heart", "base"];
    const timer = window.setInterval(() => {
      setActiveNote((prev) => {
        const nextIdx = (order.indexOf(prev) + 1) % order.length;
        return order[nextIdx];
      });
    }, 3400);
    return () => window.clearInterval(timer);
  }, [autoEvolve, prefersReduced]);

  const note = F.noteStages.find((n) => n.id === activeNote) ?? F.noteStages[0];
  const size = F.sizes[activeSize] ?? F.sizes[1];
  const visual = STAGE_VISUALS[activeNote];
  const noteTokens = note.notes.split(" · ");
  const radarPoints = buildRadarPoints(visual.metrics);

  return (
    <section id="fragrance" className="py-14 sm:py-20 lg:py-28">
      <div className="container grid items-start gap-10 md:gap-12 lg:grid-cols-[0.9fr_1.25fr] xl:gap-16">
        {/* Left Column: Flacon Architecture Studio */}
        <Reveal>
          <p className="label mb-3 text-gold">{F.subtitle}</p>
          <h2 className="font-serif text-4xl font-light leading-none text-ivory sm:text-5xl md:text-6xl">
            {F.name}
          </h2>
          <p className="mt-5 max-w-lg font-serif text-xl leading-relaxed text-beige sm:text-2xl">
            {F.intro}
          </p>

          {/* Interactive Architectural Flacon Visualizer */}
          <div className="stripe-card relative mt-8 overflow-hidden rounded-sm p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/20 pb-4">
              <div>
                <p className="label text-gold">Flacon Proportion Studio</p>
                <p className="mt-1 font-serif text-xl italic text-ivory">{size.edition}</p>
              </div>
              <div className="flex gap-1.5 rounded-sm border border-gold/30 bg-ink/80 p-1">
                {F.sizes.map((s, idx) => {
                  const selected = idx === activeSize;
                  return (
                    <button
                      key={s.ml}
                      type="button"
                      onClick={() => setActiveSize(idx)}
                      className={`relative rounded-sm px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                        selected ? "text-ink" : "text-beige hover:text-ivory"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="flaconSizePill"
                          transition={{ duration: 0.4, ease: EASE }}
                          className="absolute inset-0 rounded-sm bg-gold"
                        />
                      )}
                      <span className="relative z-10">{s.ml}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Animated Geometric Triangle Flacon Silhouette */}
            <div className="relative mt-5 flex h-56 items-center justify-center overflow-hidden rounded-sm border border-gold/15 bg-ink/75 sm:h-64">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={frameSrc(85)}
                alt="PRADA Paradoxe faceted flacon silhouette"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-30"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(215, 177, 118, 0.16) 0%, rgba(12, 11, 10, 0.88) 76%)"
                }}
              />

              {/* Orbiting Light Halo */}
              <motion.div
                aria-hidden
                animate={prefersReduced ? undefined : { rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute h-44 w-44 rounded-full border border-dashed border-gold/25 sm:h-48 sm:w-48"
              />

              {/* Scaling Faceted Triangle Vector */}
              <motion.div
                animate={{ scale: SIZE_SCALE[activeSize] ?? 0.87 }}
                transition={{ duration: 0.55, ease: EASE }}
                className="relative z-10 flex flex-col items-center"
              >
                <svg
                  viewBox="0 0 180 170"
                  className="h-40 w-40 drop-shadow-[0_14px_30px_rgba(215,177,118,0.28)] sm:h-44 sm:w-44"
                  aria-hidden
                >
                  <defs>
                    <linearGradient id="crystalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgba(234,208,163,0.45)" />
                      <stop offset="50%" stopColor="rgba(215,177,118,0.18)" />
                      <stop offset="100%" stopColor="rgba(196,138,72,0.38)" />
                    </linearGradient>
                  </defs>
                  {/* Obsidian Cap */}
                  <rect
                    x="74"
                    y="12"
                    width="32"
                    height="22"
                    rx="2"
                    fill="#14110F"
                    stroke="#D7B176"
                    strokeWidth="1.2"
                  />
                  {/* Tilted Prada Triangle Crystal Body */}
                  <polygon
                    points="22,42 158,42 90,156"
                    fill="url(#crystalGrad)"
                    stroke="#D7B176"
                    strokeWidth="1.5"
                  />
                  {/* Inner Facet Lines */}
                  <line x1="22" y1="42" x2="90" y2="86" stroke="rgba(245,239,230,0.28)" strokeWidth="1" />
                  <line x1="158" y1="42" x2="90" y2="86" stroke="rgba(245,239,230,0.18)" strokeWidth="1" />
                  <line x1="90" y1="156" x2="90" y2="86" stroke="rgba(215,177,118,0.45)" strokeWidth="1" />
                  <text
                    x="90"
                    y="72"
                    textAnchor="middle"
                    fill="#F5EFE6"
                    fontSize="10"
                    letterSpacing="4"
                    fontFamily="serif"
                  >
                    PRADA
                  </text>
                </svg>
              </motion.div>

              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs uppercase tracking-[0.18em]">
                <span className="text-gold">{size.ml}</span>
                <span className="text-ivory/90">{size.sprays}</span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={size.ml}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="mt-5 space-y-2"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em]">
                  <span className="text-gold">{size.refillable}</span>
                  <span className="text-muted">Asymmetrical Weighted Glass</span>
                </div>
                <p className="text-sm leading-relaxed text-beige sm:text-base">{size.detail}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href={F.discoverHref}
              className="inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-gold-light"
            >
              <span>Personalize Your Flacon</span>
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/craftsmanship"
              className="inline-flex items-center gap-2 rounded-sm border border-gold/35 bg-surface px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:border-gold"
            >
              <span>Inspect Flacon Craft</span>
            </Link>
          </div>
        </Reveal>

        {/* Right Column: Interactive Olfactory Pyramid, Radar & Skin Evolution */}
        <Reveal delay={0.12}>
          <div className="stripe-card relative overflow-hidden rounded-sm p-6 sm:p-8 lg:p-10">
            {/* Dynamic Aura Backdrop per Note Stage */}
            <motion.div
              aria-hidden
              animate={{ opacity: 1 }}
              key={activeNote + "-aura"}
              className="pointer-events-none absolute inset-0 transition-all duration-700"
              style={{ background: visual.aura }}
            />

            <div className="relative">
              {/* Top Bar + Auto-Evolution Toggle */}
              <div className="flex flex-col gap-4 border-b border-gold/25 pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="label text-gold">Interactive Olfactory Architecture</p>
                  <p className="mt-1 font-serif text-2xl font-light italic text-ivory sm:text-3xl">
                    {F.family} · Dynamic Sensory Map
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setAutoEvolve((v) => !v)}
                  className={`inline-flex items-center gap-2.5 self-start rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 sm:self-auto ${
                    autoEvolve
                      ? "border-gold bg-gold text-ink shadow-[0_0_20px_rgba(215,177,118,0.4)]"
                      : "border-gold/35 bg-ink/70 text-ivory hover:border-gold"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      autoEvolve ? "animate-ping bg-ink" : "bg-gold"
                    }`}
                  />
                  <span>{autoEvolve ? "Evolving Live" : "Play Scent Evolution"}</span>
                </button>
              </div>

              {/* Dual Visual Studio: Interactive Pyramid Triangle + Live Sensory Radar */}
              <div className="mt-7 grid gap-6 md:grid-cols-2">
                {/* 1. Interactive Triangular Olfactory Pyramid */}
                <div className="rounded-sm border border-gold/20 bg-ink/70 p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="label text-muted">Click Pyramid Tier</span>
                    <span className="text-xs font-medium tracking-[0.16em] text-gold">
                      {note.label}
                    </span>
                  </div>

                  <svg viewBox="0 0 280 210" className="mx-auto w-full max-w-[260px]" role="group" aria-label="Olfactory pyramid tier selector">
                    {/* Top Tier (Apex) */}
                    <g
                      onClick={() => {
                        setAutoEvolve(false);
                        setActiveNote("top");
                      }}
                      className="cursor-pointer"
                    >
                      <polygon
                        points="140,14 96,74 184,74"
                        fill={activeNote === "top" ? "rgba(215,177,118,0.36)" : "rgba(30,25,21,0.75)"}
                        stroke={activeNote === "top" ? "#EAD0A3" : "rgba(215,177,118,0.35)"}
                        strokeWidth={activeNote === "top" ? "2" : "1.1"}
                        className="transition-all duration-300"
                      />
                      <text
                        x="140"
                        y="56"
                        textAnchor="middle"
                        fill={activeNote === "top" ? "#F5EFE6" : "#D9CDBE"}
                        fontSize="10"
                        letterSpacing="2.4"
                        fontWeight="600"
                      >
                        TOP
                      </text>
                    </g>

                    {/* Heart Tier (Center) */}
                    <g
                      onClick={() => {
                        setAutoEvolve(false);
                        setActiveNote("heart");
                      }}
                      className="cursor-pointer"
                    >
                      <polygon
                        points="92,80 188,80 226,136 54,136"
                        fill={activeNote === "heart" ? "rgba(215,177,118,0.36)" : "rgba(30,25,21,0.75)"}
                        stroke={activeNote === "heart" ? "#EAD0A3" : "rgba(215,177,118,0.35)"}
                        strokeWidth={activeNote === "heart" ? "2" : "1.1"}
                        className="transition-all duration-300"
                      />
                      <text
                        x="140"
                        y="112"
                        textAnchor="middle"
                        fill={activeNote === "heart" ? "#F5EFE6" : "#D9CDBE"}
                        fontSize="11"
                        letterSpacing="3"
                        fontWeight="600"
                      >
                        HEART
                      </text>
                    </g>

                    {/* Base Tier (Foundation) */}
                    <g
                      onClick={() => {
                        setAutoEvolve(false);
                        setActiveNote("base");
                      }}
                      className="cursor-pointer"
                    >
                      <polygon
                        points="50,142 230,142 268,196 12,196"
                        fill={activeNote === "base" ? "rgba(215,177,118,0.36)" : "rgba(30,25,21,0.75)"}
                        stroke={activeNote === "base" ? "#EAD0A3" : "rgba(215,177,118,0.35)"}
                        strokeWidth={activeNote === "base" ? "2" : "1.1"}
                        className="transition-all duration-300"
                      />
                      <text
                        x="140"
                        y="174"
                        textAnchor="middle"
                        fill={activeNote === "base" ? "#F5EFE6" : "#D9CDBE"}
                        fontSize="11"
                        letterSpacing="3"
                        fontWeight="600"
                      >
                        BASE
                      </text>
                    </g>
                  </svg>

                  {/* Accessible Stage Pill Fallback */}
                  <div className="mt-3 grid grid-cols-3 gap-1.5">
                    {F.noteStages.map((n) => {
                      const active = n.id === activeNote;
                      return (
                        <button
                          key={n.id}
                          type="button"
                          onClick={() => {
                            setAutoEvolve(false);
                            setActiveNote(n.id);
                          }}
                          className={`relative rounded-sm py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                            active
                              ? "bg-gold text-ink"
                              : "border border-gold/25 text-beige hover:border-gold/60 hover:text-ivory"
                          }`}
                        >
                          {n.id}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Live Morphing Sensory Radar + Visual Stage Frame */}
                <div className="relative flex flex-col justify-between overflow-hidden rounded-sm border border-gold/20 bg-ink/70 p-5">
                  <div className="flex items-center justify-between">
                    <span className="label text-muted">Accord Radar</span>
                    <span className="text-xs font-medium tracking-[0.16em] text-gold">
                      Intensity {note.intensity}%
                    </span>
                  </div>

                  <svg viewBox="0 0 220 205" className="mx-auto my-1 w-full max-w-[230px]" aria-label="Sensory accord profile radar">
                    {/* Concentric Grid Pentagons */}
                    {[0.35, 0.65, 1].map((scale) => (
                      <polygon
                        key={scale}
                        points={RADAR_AXES.map((a) => {
                          const p = polarPoint(110, 104, 66 * scale, a.angleDeg);
                          return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                        }).join(" ")}
                        fill="none"
                        stroke="rgba(215,177,118,0.18)"
                        strokeWidth="1"
                      />
                    ))}

                    {/* Axis Spokes & Labels */}
                    {RADAR_AXES.map((axis) => {
                      const end = polarPoint(110, 104, 66, axis.angleDeg);
                      const lbl = polarPoint(110, 104, 83, axis.angleDeg);
                      return (
                        <g key={axis.key}>
                          <line
                            x1="110"
                            y1="104"
                            x2={end.x}
                            y2={end.y}
                            stroke="rgba(215,177,118,0.18)"
                            strokeWidth="1"
                          />
                          <text
                            x={lbl.x}
                            y={lbl.y + 3}
                            textAnchor="middle"
                            fill="#D9CDBE"
                            fontSize="8.5"
                            letterSpacing="1.1"
                          >
                            {axis.label.toUpperCase()}
                          </text>
                        </g>
                      );
                    })}

                    {/* Morphing Sensory Polygon */}
                    <motion.polygon
                      animate={{ points: radarPoints }}
                      transition={{ duration: 0.65, ease: EASE }}
                      fill="rgba(215, 177, 118, 0.28)"
                      stroke="#EAD0A3"
                      strokeWidth="1.8"
                    />
                  </svg>

                  <p className="text-center text-[11px] uppercase tracking-[0.18em] text-muted">
                    {visual.windowLabel}
                  </p>
                </div>
              </div>

              {/* 12-Hour Interactive Skin Evolution Scrubber */}
              <div className="mt-6 rounded-sm border border-gold/20 bg-ink/60 p-4 sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="label text-muted">12-Hour Skin Evolution</span>
                  <span className="text-xs font-medium tracking-[0.18em] text-gold">
                    {note.time}
                  </span>
                </div>
                <div className="relative h-2 w-full rounded-full bg-gold/15">
                  <motion.div
                    animate={{ width: `${visual.timelineStop}%` }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="h-full rounded-full bg-gradient-to-r from-gold/60 via-gold to-gold-light"
                  />
                  <motion.div
                    animate={{ left: `${visual.timelineStop}%` }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-gold-light shadow-[0_0_16px_rgba(234,208,163,0.9)]"
                  />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                  {F.noteStages.map((stage) => (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => {
                        setAutoEvolve(false);
                        setActiveNote(stage.id);
                      }}
                      className={`text-xs transition-colors ${
                        activeNote === stage.id
                          ? "font-medium text-gold"
                          : "text-muted hover:text-ivory"
                      }`}
                    >
                      {stage.time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Animated Stage Details + Visual Frame Preview */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={note.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="mt-7 grid gap-6 border-t border-gold/20 pt-7 md:grid-cols-[1fr_190px]"
                >
                  <div>
                    <p className="label text-gold">{note.label}</p>
                    {/* Animated Botanical Ingredient Chips */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {noteTokens.map((token, idx) => (
                        <motion.span
                          key={token}
                          initial={{ opacity: 0, scale: 0.92, y: 6 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          transition={{ duration: 0.35, delay: idx * 0.06, ease: EASE }}
                          className="inline-flex items-center gap-2 rounded-sm border border-gold/35 bg-surface px-3.5 py-2 font-serif text-base italic text-ivory sm:text-lg"
                        >
                          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                          <span>{token}</span>
                        </motion.span>
                      ))}
                    </div>

                    <p className="mt-4 text-base leading-relaxed text-beige">
                      {note.description}
                    </p>

                    <dl className="mt-5 grid gap-4 border-t border-gold/15 pt-4 sm:grid-cols-2">
                      <div>
                        <dt className="label text-muted">Provenance</dt>
                        <dd className="mt-1 text-sm font-medium text-ivory">{note.origin}</dd>
                      </div>
                      <div>
                        <dt className="label text-muted">Craft Technique</dt>
                        <dd className="mt-1 text-sm font-medium text-ivory">{note.extraction}</dd>
                      </div>
                    </dl>
                  </div>

                  {/* Stage Frame Aperture */}
                  <div className="relative overflow-hidden rounded-sm border border-gold/25 bg-ink">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={frameSrc(visual.frame)}
                      alt={`${note.label} visual mood`}
                      className="h-44 w-full object-cover md:h-full"
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/20"
                    />
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                        Stage Capture
                      </p>
                      <p className="font-serif text-sm italic text-ivory">{note.label}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
