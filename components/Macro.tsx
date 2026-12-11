"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { macro, type MacroItem } from "@/lib/content";
import Reveal from "./Reveal";

function EditorialFrame({ m, featured = false }: { m: MacroItem; featured?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-2.5%", "2.5%"]);

  return (
    <Reveal className={featured ? "md:col-span-2" : ""}>
      <figure
        ref={ref}
        className="group overflow-hidden border border-gold/20 bg-char/60"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-ink">
          <motion.div
            style={{ y }}
            className="h-full w-full will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={m.src}
              alt={m.cap}
              loading="lazy"
              decoding="async"
              className="h-full w-full scale-[1.05] object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.08]"
            />
          </motion.div>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(8,7,6,0.55)_100%)]"
          />
        </div>
        <figcaption className="flex flex-col gap-1 border-t border-gold/15 px-4 py-3.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-3 sm:px-5 sm:py-4">
          <span className="font-serif text-lg font-light italic text-ivory">{m.title}</span>
          <span className="label text-beige/80">{m.cap}</span>
        </figcaption>
      </figure>
    </Reveal>
  );
}

export default function Macro() {
  const [lead, ...rest] = macro;
  return (
    <section id="story" aria-label="Craftsmanship details" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20 md:px-10 md:py-28">
      <Reveal className="mb-10 flex flex-col gap-3 sm:mb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="label mb-3 text-gold">Craftsmanship</p>
          <h2 className="font-serif text-3xl font-light italic sm:text-4xl md:text-5xl">Every facet, considered.</h2>
        </div>
        <p className="max-w-sm text-sm font-light leading-relaxed text-beige">
          Cut crystal, warm amber essence, and an effortless mist—captured at full clarity.
        </p>
      </Reveal>
      <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
        {lead && <EditorialFrame m={lead} featured />}
        {rest.map((m) => (
          <EditorialFrame key={m.title} m={m} />
        ))}
      </div>
    </section>
  );
}
