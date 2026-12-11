"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal, { EASE } from "./Reveal";
import { fragrance as F } from "@/lib/content";
import { frameSrc } from "@/lib/frames";

export default function Atelier() {
  const [initials, setInitials] = useState("P.M");
  const [finish, setFinish] = useState<"gold" | "silver">("gold");
  const [ritualIdx, setRitualIdx] = useState(1);

  const ritual = F.rituals[ritualIdx] ?? F.rituals[0];

  const handleInitials = (val: string) => {
    const cleaned = val.toUpperCase().replace(/[^A-Z.]/g, "").slice(0, 4);
    setInitials(cleaned);
  };

  return (
    <section id="atelier" className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
      <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="label mb-3 text-gold">The Maison Atelier</p>
          <h2 className="font-serif text-4xl font-light italic md:text-6xl">
            Bespoke Engraving &amp; Ritual
          </h2>
        </div>
        <p className="max-w-sm text-sm font-light leading-relaxed text-beige">
          Preview custom monogramming on the crystal flacon and tailor your wearing ritual.
        </p>
      </Reveal>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        {/* Live Monogram Preview */}
        <Reveal>
          <div className="border border-gold/20 bg-char/40 p-5 md:p-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-ink">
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
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_52%,rgba(8,7,6,0.65)_100%)]"
              />
              {/* Live engraved monogram positioned neatly below the PRADA crest */}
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
                      className={`font-serif text-sm tracking-[0.35em] md:text-base ${
                        finish === "gold" ? "text-[#E6C38A]" : "text-ivory/90"
                      }`}
                      style={{
                        textShadow:
                          finish === "gold"
                            ? "0 1px 10px rgba(8,7,6,0.95), 0 0 12px rgba(201,160,108,0.45)"
                            : "0 1px 10px rgba(8,7,6,0.95)"
                      }}
                    >
                      {initials}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-gold/15 pt-5">
              <label className="flex items-center gap-3">
                <span className="label">Monogram</span>
                <input
                  type="text"
                  value={initials}
                  onChange={(e) => handleInitials(e.target.value)}
                  placeholder="P.M"
                  maxLength={4}
                  aria-label="Flacon monogram initials"
                  className="w-24 border border-gold/30 bg-ink px-3 py-1.5 text-center font-serif text-sm tracking-[0.28em] text-ivory focus:border-gold focus:outline-none"
                />
              </label>

              <div className="flex items-center gap-2">
                <span className="label mr-1">Finish</span>
                {(["gold", "silver"] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFinish(mode)}
                    className={`border px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.22em] transition-colors duration-300 ${
                      finish === mode
                        ? "border-gold bg-gold text-ink"
                        : "border-gold/25 text-beige hover:border-gold/60 hover:text-ivory"
                    }`}
                  >
                    {mode === "gold" ? "Gold Foil" : "Platinum Etch"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive Wearing Ritual Selector */}
        <Reveal delay={0.15}>
          <div className="flex h-full flex-col justify-between border border-gold/20 bg-char/40 p-6 md:p-8">
            <div>
              <p className="label mb-4 text-gold">Wearing Ritual</p>
              <div className="grid grid-cols-3 gap-2">
                {F.rituals.map((r, idx) => {
                  const active = idx === ritualIdx;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRitualIdx(idx)}
                      className={`relative border px-3 py-2.5 text-[0.65rem] uppercase tracking-[0.2em] transition-colors duration-300 ${
                        active
                          ? "border-gold text-ink"
                          : "border-gold/20 text-beige hover:border-gold/50 hover:text-ivory"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="ritualPill"
                          transition={{ duration: 0.4, ease: EASE }}
                          className="absolute inset-0 bg-gold"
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
                  className="mt-8"
                >
                  <p className="label">{ritual.timeOfDay}</p>
                  <h3 className="mt-2 font-serif text-3xl font-light italic text-ivory">
                    {ritual.name}
                  </h3>
                  <p className="mt-4 font-serif text-lg leading-relaxed text-beige">
                    {ritual.ritual}
                  </p>

                  <dl className="mt-7 space-y-4 border-t border-gold/20 pt-5">
                    <div className="flex justify-between gap-4">
                      <dt className="label">Dominant Accord</dt>
                      <dd className="text-right text-sm font-light text-ivory">{ritual.accord}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="label">Sillage Profile</dt>
                      <dd className="text-right text-sm font-light text-gold">{ritual.sillage}</dd>
                    </div>
                  </dl>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 border-t border-gold/15 pt-5 text-xs font-light text-beige/80">
              Complimentary atelier engraving previewed above for{" "}
              <span className="text-ivory">{initials || "PRADA"}</span> in{" "}
              <span className="text-gold">{finish === "gold" ? "Gold Foil" : "Platinum Etch"}</span>.
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
