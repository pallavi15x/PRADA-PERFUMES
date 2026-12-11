"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal, { EASE } from "./Reveal";
import { fragrance as F } from "@/lib/content";

export default function Details() {
  const [activeNote, setActiveNote] = useState<"top" | "heart" | "base">("heart");
  const [activeSize, setActiveSize] = useState(1);

  const note = F.noteStages.find((n) => n.id === activeNote) ?? F.noteStages[0];
  const size = F.sizes[activeSize] ?? F.sizes[1];

  return (
    <section
      id="fragrance"
      className="mx-auto grid max-w-6xl gap-14 px-6 py-24 md:grid-cols-[1fr_1.15fr] md:px-10 md:py-32"
    >
      <Reveal>
        <p className="label mb-3 text-gold">{F.subtitle}</p>
        <h2 className="font-serif text-5xl font-light leading-none md:text-7xl">{F.name}</h2>
        <p className="mt-8 max-w-md font-serif text-xl leading-relaxed text-beige">{F.intro}</p>

        {/* Interactive Size & Edition Selector */}
        <div className="mt-10 border-t border-gold/25 pt-7">
          <p className="label mb-4">Select Flacon Format</p>
          <div className="inline-flex gap-2 border border-gold/25 bg-char/50 p-1">
            {F.sizes.map((s, idx) => {
              const selected = idx === activeSize;
              return (
                <button
                  key={s.ml}
                  type="button"
                  onClick={() => setActiveSize(idx)}
                  className={`relative px-4 py-2 text-xs uppercase tracking-[0.25em] transition-colors duration-300 ${
                    selected ? "text-ink" : "text-beige hover:text-ivory"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="flaconSizePill"
                      transition={{ duration: 0.45, ease: EASE }}
                      className="absolute inset-0 bg-gold"
                    />
                  )}
                  <span className="relative z-10">{s.ml}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={size.ml}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-5 space-y-2"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-gold">
                <span>{size.edition}</span>
                <span className="text-gold/40">·</span>
                <span className="text-beige">{size.sprays}</span>
              </div>
              <p className="max-w-md text-sm font-light leading-relaxed text-beige/90">
                {size.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <a
          href={F.discoverHref}
          className="mt-10 inline-block border-b border-gold pb-1 text-xs uppercase tracking-[.3em] text-gold transition-colors duration-500 hover:text-ivory"
        >
          Personalize Your Flacon →
        </a>
      </Reveal>

      {/* Interactive Olfactory Architecture */}
      <Reveal delay={0.15}>
        <div className="border border-gold/20 bg-char/40 p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/20 pb-5">
            <div>
              <p className="label text-gold">Olfactory Pyramid</p>
              <p className="mt-1 font-serif text-2xl font-light italic text-ivory">
                {F.family}
              </p>
            </div>
            <div className="flex gap-1.5">
              {F.noteStages.map((n) => {
                const active = n.id === activeNote;
                return (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setActiveNote(n.id)}
                    className={`relative px-3.5 py-2 text-[0.65rem] uppercase tracking-[0.25em] transition-colors duration-300 ${
                      active ? "text-ink" : "border border-gold/20 text-beige hover:border-gold/50 hover:text-ivory"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="olfactoryTab"
                        transition={{ duration: 0.4, ease: EASE }}
                        className="absolute inset-0 bg-gold"
                      />
                    )}
                    <span className="relative z-10">{n.id}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="pt-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="label text-gold">{note.label}</span>
                <span className="text-xs tracking-[0.2em] text-beige/80">{note.time}</span>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-light text-ivory md:text-3xl">
                {note.notes}
              </h3>

              <p className="mt-4 text-sm font-light leading-relaxed text-beige">
                {note.description}
              </p>

              <dl className="mt-7 grid gap-4 border-t border-gold/15 pt-5 sm:grid-cols-2">
                <div>
                  <dt className="label">Provenance</dt>
                  <dd className="mt-1 text-sm font-light text-ivory/90">{note.origin}</dd>
                </div>
                <div>
                  <dt className="label">Craft Technique</dt>
                  <dd className="mt-1 text-sm font-light text-ivory/90">{note.extraction}</dd>
                </div>
              </dl>

              {/* Animated Accord Projection Bar */}
              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="label">Scent Intensity</span>
                  <span className="text-xs tracking-[0.2em] text-gold">{note.intensity}%</span>
                </div>
                <div className="h-[2px] w-full overflow-hidden bg-gold/15">
                  <motion.div
                    key={note.id + "-bar"}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: note.intensity / 100 }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className="h-full w-full origin-left bg-gradient-to-r from-gold/60 to-gold"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-7 grid grid-cols-3 gap-3 border-t border-gold/20 pt-5 text-center">
            <div>
              <p className="label">Architecture</p>
              <p className="mt-1 font-serif text-sm italic text-ivory">Faceted Triangle</p>
            </div>
            <div>
              <p className="label">Longevity</p>
              <p className="mt-1 font-serif text-sm italic text-ivory">10 – 12 Hours</p>
            </div>
            <div>
              <p className="label">Refill</p>
              <p className="mt-1 font-serif text-sm italic text-ivory">{size.refillable}</p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
