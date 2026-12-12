"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import Reveal, { EASE } from "./Reveal";
import { fragrance as F } from "@/lib/content";

export default function Details() {
  const [activeNote, setActiveNote] = useState<"top" | "heart" | "base">("heart");
  const [activeSize, setActiveSize] = useState(1);

  const note = F.noteStages.find((n) => n.id === activeNote) ?? F.noteStages[0];
  const size = F.sizes[activeSize] ?? F.sizes[1];

  return (
    <section id="fragrance" className="py-16 sm:py-20 lg:py-28">
      <div className="container grid gap-10 md:gap-14 lg:grid-cols-[0.95fr_1.15fr] xl:gap-20">
        <Reveal>
          <p className="label mb-3 text-gold">{F.subtitle}</p>
          <h2 className="font-serif text-4xl font-light leading-none text-ivory sm:text-5xl md:text-6xl xl:text-7xl">
            {F.name}
          </h2>
          <p className="mt-6 max-w-lg font-serif text-xl leading-relaxed text-beige sm:mt-8 sm:text-2xl">
            {F.intro}
          </p>

          {/* Interactive Size & Edition Selector */}
          <div className="mt-8 border-t border-gold/25 pt-7 sm:mt-10 sm:pt-8">
            <p className="label mb-4 text-gold">Select Flacon Format</p>
            <div className="flex w-full gap-1.5 rounded-sm border border-gold/30 bg-surface p-1.5 sm:inline-flex sm:w-auto sm:gap-2">
              {F.sizes.map((s, idx) => {
                const selected = idx === activeSize;
                return (
                  <button
                    key={s.ml}
                    type="button"
                    onClick={() => setActiveSize(idx)}
                    className={`relative flex-1 rounded-sm px-4 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 sm:flex-none sm:px-5 sm:tracking-[0.22em] ${
                      selected ? "text-ink" : "text-beige hover:text-ivory"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="flaconSizePill"
                        transition={{ duration: 0.45, ease: EASE }}
                        className="absolute inset-0 rounded-sm bg-gold"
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
                className="mt-6 space-y-2.5"
              >
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-gold sm:gap-3">
                  <span>{size.edition}</span>
                  <span className="text-gold/45">·</span>
                  <span className="text-ivory">{size.sprays}</span>
                </div>
                <p className="max-w-lg text-base leading-relaxed text-beige">
                  {size.detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 sm:mt-10">
            <Link
              href={F.discoverHref}
              className="inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-ink transition-colors duration-300 hover:bg-gold-light"
            >
              <span>Personalize Your Flacon</span>
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/craftsmanship"
              className="inline-flex items-center gap-2 rounded-sm border border-gold/35 bg-surface px-6 py-3 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:border-gold"
            >
              <span>Inspect Flacon Craft</span>
            </Link>
          </div>
        </Reveal>

        {/* Interactive Olfactory Architecture */}
        <Reveal delay={0.15}>
          <div className="stripe-card rounded-sm p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-5 border-b border-gold/25 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="label text-gold">Olfactory Pyramid</p>
                <p className="mt-1.5 font-serif text-2xl font-light italic text-ivory sm:text-3xl">
                  {F.family}
                </p>
              </div>
              <div className="grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto">
                {F.noteStages.map((n) => {
                  const active = n.id === activeNote;
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => setActiveNote(n.id)}
                      className={`relative rounded-sm px-4 py-2.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 sm:px-4 ${
                        active
                          ? "text-ink"
                          : "border border-gold/25 bg-ink/50 text-beige hover:border-gold/60 hover:text-ivory"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="olfactoryTab"
                          transition={{ duration: 0.4, ease: EASE }}
                          className="absolute inset-0 rounded-sm bg-gold"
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
                className="pt-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="label text-gold">{note.label}</span>
                  <span className="text-xs font-medium tracking-[0.18em] text-beige">
                    {note.time}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-light text-ivory sm:text-3xl md:text-4xl">
                  {note.notes}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-beige">
                  {note.description}
                </p>

                <dl className="mt-7 grid gap-5 border-t border-gold/20 pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="label text-muted">Provenance</dt>
                    <dd className="mt-1.5 text-base text-ivory">{note.origin}</dd>
                  </div>
                  <div>
                    <dt className="label text-muted">Craft Technique</dt>
                    <dd className="mt-1.5 text-base text-ivory">{note.extraction}</dd>
                  </div>
                </dl>

                {/* Animated Accord Projection Bar */}
                <div className="mt-7">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="label text-muted">Scent Intensity</span>
                    <span className="text-sm font-medium tracking-[0.18em] text-gold">
                      {note.intensity}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-gold/20">
                    <motion.div
                      key={note.id + "-bar"}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: note.intensity / 100 }}
                      transition={{ duration: 0.8, ease: EASE }}
                      className="h-full w-full origin-left rounded-full bg-gradient-to-r from-gold/75 to-gold-light"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-gold/20 pt-6 text-left sm:grid-cols-3 sm:gap-4 sm:text-center">
              <div className="flex items-baseline justify-between sm:block">
                <p className="label text-muted">Architecture</p>
                <p className="mt-1 font-serif text-base italic text-ivory">Faceted Triangle</p>
              </div>
              <div className="flex items-baseline justify-between sm:block">
                <p className="label text-muted">Longevity</p>
                <p className="mt-1 font-serif text-base italic text-ivory">10 – 12 Hours</p>
              </div>
              <div className="flex items-baseline justify-between sm:block">
                <p className="label text-muted">Refill</p>
                <p className="mt-1 font-serif text-base italic text-ivory">{size.refillable}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
