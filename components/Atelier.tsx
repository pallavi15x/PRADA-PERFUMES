"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal, { EASE } from "./Reveal";
import { fragrance as F } from "@/lib/content";
import { frameSrc } from "@/lib/frames";

export default function Atelier({ showHeading = true }: { showHeading?: boolean }) {
  const [initials, setInitials] = useState("P.M");
  const [finish, setFinish] = useState<"gold" | "silver">("gold");
  const [sizeIdx, setSizeIdx] = useState(1);
  const [ritualIdx, setRitualIdx] = useState(1);
  const [saved, setSaved] = useState(false);

  const ritual = F.rituals[ritualIdx] ?? F.rituals[0];
  const selectedSize = F.sizes[sizeIdx] ?? F.sizes[1];

  const handleInitials = (val: string) => {
    const cleaned = val.toUpperCase().replace(/[^A-Z.]/g, "").slice(0, 4);
    setInitials(cleaned);
    setSaved(false);
  };

  return (
    <section id="atelier" className="py-16 sm:py-20 lg:py-28">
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
          {/* Live Monogram Preview */}
          <Reveal>
            <div className="stripe-card rounded-sm p-5 sm:p-6 lg:p-8">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={frameSrc(85)}
                  alt="PRADA bottle engraving preview"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_52%,rgba(12,11,10,0.68)_100%)]"
                />
                <div className="absolute left-4 top-4 rounded-sm border border-gold/30 bg-ink/80 px-3 py-1.5 backdrop-blur-md">
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-ivory">
                    {selectedSize.ml} · {finish === "gold" ? "Gold Foil" : "Platinum Etch"}
                  </span>
                </div>
                <AnimatePresence mode="wait">
                  {initials && (
                    <motion.div
                      key={`${initials}-${finish}`}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="pointer-events-none absolute left-1/2 top-[70%] -translate-x-1/2 -translate-y-1/2 text-center"
                    >
                      <span
                        className={`font-serif text-sm tracking-[0.3em] sm:text-base sm:tracking-[0.36em] md:text-lg ${
                          finish === "gold" ? "text-[#F0CF98]" : "text-ivory"
                        }`}
                        style={{
                          textShadow:
                            finish === "gold"
                              ? "0 1px 12px rgba(12,11,10,0.95), 0 0 14px rgba(215,177,118,0.5)"
                              : "0 1px 12px rgba(12,11,10,0.95)"
                        }}
                      >
                        {initials}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Monogram & Finish Controls */}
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

              {/* Flacon Volume Selector */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gold/15 pt-5">
                <span className="label text-beige">Flacon Format</span>
                <div className="flex flex-wrap gap-2">
                  {F.sizes.map((s, idx) => (
                    <button
                      key={s.ml}
                      type="button"
                      onClick={() => {
                        setSizeIdx(idx);
                        setSaved(false);
                      }}
                      className={`rounded-sm border px-3.5 py-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                        sizeIdx === idx
                          ? "border-gold bg-gold/20 text-gold"
                          : "border-gold/25 bg-ink/40 text-beige hover:border-gold/55 hover:text-ivory"
                      }`}
                    >
                      {s.ml}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Interactive Wearing Ritual Selector */}
          <Reveal delay={0.15}>
            <div className="stripe-card flex h-full flex-col justify-between rounded-sm p-6 sm:p-8 lg:p-9">
              <div>
                <p className="label mb-4 text-gold">Wearing Ritual</p>
                <div className="grid grid-cols-3 gap-2">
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

                <AnimatePresence mode="wait">
                  <motion.div
                    key={ritual.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="mt-7 sm:mt-8"
                  >
                    <p className="label text-muted">{ritual.timeOfDay}</p>
                    <h3 className="mt-2 font-serif text-3xl font-light italic text-ivory sm:text-4xl">
                      {ritual.name}
                    </h3>
                    <p className="mt-4 font-serif text-lg leading-relaxed text-beige sm:text-xl">
                      {ritual.ritual}
                    </p>

                    <dl className="mt-7 space-y-4 border-t border-gold/20 pt-6">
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

              <div className="mt-8 border-t border-gold/20 pt-6">
                <p className="text-sm leading-relaxed text-beige">
                  Complimentary atelier engraving previewed for{" "}
                  <span className="font-medium text-ivory">{initials || "PRADA"}</span> on{" "}
                  <span className="font-medium text-ivory">{selectedSize.ml}</span> in{" "}
                  <span className="font-medium text-gold">
                    {finish === "gold" ? "Gold Foil" : "Platinum Etch"}
                  </span>
                  .
                </p>

                <button
                  type="button"
                  onClick={() => setSaved(true)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-sm border border-gold bg-gold px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-gold-light"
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
