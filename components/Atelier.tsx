"use client";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from "framer-motion";
import Reveal, { EASE } from "./Reveal";
import { fragrance as F } from "@/lib/content";
import { frameSrc } from "@/lib/frames";

const RITUAL_WAVE_STYLE = [
  { rings: 2, radiusLabel: "Soft Aura · 1.2m", glyph: "☀" },
  { rings: 3, radiusLabel: "Radiant Trail · 2.4m", glyph: "◐" },
  { rings: 4, radiusLabel: "Deep Sillage · 3.6m", glyph: "☾" }
];

export default function Atelier({ showHeading = true }: { showHeading?: boolean }) {
  const [initials, setInitials] = useState("P.M");
  const [finish, setFinish] = useState<"gold" | "silver">("gold");
  const [scriptStyle, setScriptStyle] = useState<"serif" | "italic">("serif");
  const [sizeIdx, setSizeIdx] = useState(1);
  const [ritualIdx, setRitualIdx] = useState(1);
  const [engravePulse, setEngravePulse] = useState(0);
  const [saved, setSaved] = useState(false);

  const prefersReduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 140, damping: 20 });
  const sy = useSpring(my, { stiffness: 140, damping: 20 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [4.5, -4.5]);

  const ritual = F.rituals[ritualIdx] ?? F.rituals[0];
  const selectedSize = F.sizes[sizeIdx] ?? F.sizes[1];
  const waveInfo = RITUAL_WAVE_STYLE[ritualIdx] ?? RITUAL_WAVE_STYLE[1];

  const handleInitials = (val: string) => {
    const cleaned = val.toUpperCase().replace(/[^A-Z.]/g, "").slice(0, 4);
    setInitials(cleaned);
    setEngravePulse((c) => c + 1);
    setSaved(false);
  };

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section id="atelier" className="py-14 sm:py-20 lg:py-24">
      <div className="container">
        {showHeading && (
          <Reveal className="mb-10 flex flex-col gap-4 sm:mb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label mb-3 text-gold">The Maison Atelier</p>
              <h2 className="font-serif text-3xl font-light italic text-ivory sm:text-4xl md:text-6xl">
                Bespoke Engraving &amp; Ritual
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-beige">
              Preview custom monogramming on the crystal flacon and tailor your wearing ritual.
            </p>
          </Reveal>
        )}

        <div className="grid gap-7 lg:grid-cols-[1.15fr_1fr] xl:gap-10">
          {/* Live 3D-Tilt & Laser Engraving Preview */}
          <Reveal>
            <div className="stripe-card rounded-sm p-5 sm:p-6 lg:p-8">
              <div
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                style={{ perspective: 1000 }}
              >
                <motion.div
                  style={prefersReduced ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
                  className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-gold/25 bg-ink"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={frameSrc(85)}
                    alt="PRADA bottle engraving preview"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full scale-[1.03] object-cover"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(12,11,10,0.72)_100%)]"
                  />

                  {/* Animated Laser Etch Sweep when initials or finish change */}
                  {!prefersReduced && (
                    <motion.div
                      key={`laser-${engravePulse}-${finish}`}
                      initial={{ left: "-20%", opacity: 0.9 }}
                      animate={{ left: "120%", opacity: 0 }}
                      transition={{ duration: 0.9, ease: EASE }}
                      aria-hidden
                      className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-gold-light/35 to-transparent blur-sm"
                    />
                  )}

                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-sm border border-gold/35 bg-ink/80 px-3 py-1.5 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ivory">
                      {selectedSize.ml} · {finish === "gold" ? "Gold Foil" : "Platinum Etch"}
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    {initials && (
                      <motion.div
                        key={`${initials}-${finish}-${scriptStyle}`}
                        initial={{ opacity: 0, scale: 0.88 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="pointer-events-none absolute left-1/2 top-[70%] -translate-x-1/2 -translate-y-1/2 text-center"
                      >
                        <span
                          className={`font-serif text-sm tracking-[0.3em] sm:text-base sm:tracking-[0.36em] md:text-lg ${
                            scriptStyle === "italic" ? "italic" : "not-italic"
                          } ${finish === "gold" ? "text-[#F2D399]" : "text-ivory"}`}
                          style={{
                            textShadow:
                              finish === "gold"
                                ? "0 1px 14px rgba(12,11,10,0.98), 0 0 18px rgba(215,177,118,0.65)"
                                : "0 1px 14px rgba(12,11,10,0.98), 0 0 12px rgba(245,239,230,0.35)"
                          }}
                        >
                          {initials}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Monogram, Finish & Typography Controls */}
              <div className="mt-6 grid gap-5 border-t border-gold/20 pt-6 sm:grid-cols-2 lg:grid-cols-[auto_1fr] lg:items-center">
                <label className="flex items-center justify-between gap-3 sm:justify-start">
                  <span className="label text-beige">Monogram</span>
                  <input
                    type="text"
                    value={initials}
                    onChange={(e) => handleInitials(e.target.value)}
                    placeholder="P.M"
                    maxLength={4}
                    aria-label="Flacon monogram initials"
                    className="w-28 rounded-sm border border-gold/35 bg-ink px-3 py-2.5 text-center font-serif text-base tracking-[0.28em] text-ivory focus:border-gold focus:outline-none"
                  />
                </label>

                <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                  <span className="label mr-1 text-beige">Finish</span>
                  {(["gold", "silver"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setFinish(mode);
                        setEngravePulse((c) => c + 1);
                        setSaved(false);
                      }}
                      className={`flex-1 rounded-sm border px-4 py-2.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-300 sm:flex-none ${
                        finish === mode
                          ? "border-gold bg-gold text-ink"
                          : "border-gold/30 bg-ink/50 text-beige hover:border-gold/65 hover:text-ivory"
                      }`}
                    >
                      {mode === "gold" ? "Gold Foil" : "Platinum Etch"}
                    </button>
                  ))}
                </div>
              </div>

              {/* Flacon Volume + Letterform Style */}
              <div className="mt-5 flex flex-col gap-4 border-t border-gold/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="label mr-1 text-beige">Format</span>
                  {F.sizes.map((s, idx) => (
                    <button
                      key={s.ml}
                      type="button"
                      onClick={() => {
                        setSizeIdx(idx);
                        setSaved(false);
                      }}
                      className={`rounded-sm border px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                        sizeIdx === idx
                          ? "border-gold bg-gold/20 text-gold"
                          : "border-gold/25 bg-ink/40 text-beige hover:border-gold/55 hover:text-ivory"
                      }`}
                    >
                      {s.ml}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="label mr-1 text-beige">Style</span>
                  {(["serif", "italic"] as const).map((styleMode) => (
                    <button
                      key={styleMode}
                      type="button"
                      onClick={() => {
                        setScriptStyle(styleMode);
                        setEngravePulse((c) => c + 1);
                        setSaved(false);
                      }}
                      className={`rounded-sm border px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                        scriptStyle === styleMode
                          ? "border-gold bg-gold/20 text-gold"
                          : "border-gold/25 bg-ink/40 text-beige hover:border-gold/55 hover:text-ivory"
                      }`}
                    >
                      {styleMode === "serif" ? "Roman" : "Italic"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Interactive Wearing Ritual + Concentric Sillage Wave Visualizer */}
          <Reveal delay={0.12}>
            <div className="stripe-card flex h-full flex-col justify-between rounded-sm p-6 sm:p-8 lg:p-9">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="label text-gold">Wearing Ritual</p>
                  <span className="text-xs uppercase tracking-[0.18em] text-muted">
                    {waveInfo.radiusLabel}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  {F.rituals.map((r, idx) => {
                    const active = idx === ritualIdx;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => {
                          setRitualIdx(idx);
                          setSaved(false);
                        }}
                        className={`relative rounded-sm border px-2 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors duration-300 sm:px-3 ${
                          active
                            ? "border-gold text-ink"
                            : "border-gold/25 bg-ink/40 text-beige hover:border-gold/60 hover:text-ivory"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="ritualPill"
                            transition={{ duration: 0.4, ease: EASE }}
                            className="absolute inset-0 rounded-sm bg-gold"
                          />
                        )}
                        <span className="relative z-10">{r.name.split(" ")[0]}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Animated Sillage Diffusion Aura */}
                <div className="relative mt-6 flex h-36 items-center justify-center overflow-hidden rounded-sm border border-gold/20 bg-ink/75">
                  {[1, 2, 3, 4].map((ring) => {
                    const visible = ring <= waveInfo.rings;
                    return (
                      <motion.div
                        key={ring}
                        animate={{
                          scale: visible ? [0.92, 1.06, 0.92] : 0.4,
                          opacity: visible ? 0.55 - ring * 0.1 : 0
                        }}
                        transition={
                          prefersReduced
                            ? { duration: 0.3 }
                            : {
                                duration: 3.2 + ring * 0.6,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }
                        }
                        style={{
                          width: `${ring * 48 + 34}px`,
                          height: `${ring * 48 + 34}px`
                        }}
                        className="pointer-events-none absolute rounded-full border border-gold/55"
                      />
                    );
                  })}
                  <div className="relative z-10 flex flex-col items-center">
                    <span className="font-serif text-2xl text-gold">{waveInfo.glyph}</span>
                    <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.24em] text-ivory">
                      {ritual.sillage}
                    </span>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={ritual.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="mt-6"
                  >
                    <p className="label text-muted">{ritual.timeOfDay}</p>
                    <h3 className="mt-1.5 font-serif text-3xl font-light italic text-ivory sm:text-4xl">
                      {ritual.name}
                    </h3>
                    <p className="mt-3 font-serif text-lg leading-relaxed text-beige sm:text-xl">
                      {ritual.ritual}
                    </p>

                    <dl className="mt-6 space-y-3 border-t border-gold/20 pt-5">
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                        <dt className="label text-muted">Dominant Accord</dt>
                        <dd className="text-base text-ivory sm:text-right">{ritual.accord}</dd>
                      </div>
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                        <dt className="label text-muted">Sillage Profile</dt>
                        <dd className="text-base font-medium text-gold sm:text-right">
                          {ritual.sillage}
                        </dd>
                      </div>
                    </dl>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-7 border-t border-gold/20 pt-5">
                <p className="text-sm leading-relaxed text-beige">
                  Engraving preview:{" "}
                  <span className="font-medium text-ivory">{initials || "PRADA"}</span> (
                  {scriptStyle === "italic" ? "Italic" : "Roman"}) on{" "}
                  <span className="font-medium text-ivory">{selectedSize.ml}</span> in{" "}
                  <span className="font-medium text-gold">
                    {finish === "gold" ? "Gold Foil" : "Platinum Etch"}
                  </span>
                  .
                </p>

                <button
                  type="button"
                  onClick={() => setSaved(true)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-sm border border-gold bg-gold px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-gold-light"
                >
                  <span>
                    {saved ? "Atelier Specification Prepared ✓" : "Prepare Bespoke Specification"}
                  </span>
                </button>

                {saved && (
                  <p className="mt-3 text-xs leading-relaxed text-gold">
                    Specification ready: {selectedSize.ml} ({selectedSize.edition}) · Monogram{" "}
                    {initials || "PRADA"} · {finish === "gold" ? "Gold Foil" : "Platinum Etch"} ·{" "}
                    {ritual.name}.
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
