"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { fragrance as F } from "@/lib/content";
import { frameSrc } from "@/lib/frames";

const mask = "radial-gradient(ellipse at center,#000 45%,transparent 75%)";

export default function FinalCta() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="discover"
      className="relative overflow-hidden border-t border-gold/20 py-20 text-center sm:py-28 lg:py-32"
    >
      <motion.div
        aria-hidden
        animate={prefersReduced ? undefined : { opacity: [0.75, 1, 0.75], scale: [0.98, 1.04, 0.98] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 38%, rgba(215, 177, 118, 0.22), transparent 72%)"
        }}
      />

      <div className="container relative flex flex-col items-center">
        <div className="relative flex items-center justify-center">
          {/* Concentric Orbital Rings */}
          {!prefersReduced && (
            <>
              <motion.div
                aria-hidden
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-dashed border-gold/25 sm:h-[380px] sm:w-[380px]"
              />
              <motion.div
                aria-hidden
                animate={{ rotate: -360 }}
                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-gold/15 sm:h-[460px] sm:w-[460px]"
              />
            </>
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={frameSrc(85)}
            alt="PRADA perfume bottle"
            loading="lazy"
            decoding="async"
            className="relative aspect-[16/9] w-[min(92vw,42rem)] object-cover"
            style={{ WebkitMaskImage: mask, maskImage: mask }}
          />
        </div>

        <Reveal className="relative -mt-2 max-w-2xl sm:-mt-4">
          <p className="label mb-3 text-gold">PRADA Paradoxe · Milano</p>
          <h2 className="font-serif text-4xl font-light italic text-ivory sm:text-5xl md:text-7xl">
            Make it unforgettable.
          </h2>
          <p className="mt-4 text-base text-beige sm:mt-6 sm:text-lg">
            Discover the art of your signature fragrance and bespoke crystal engraving.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:mt-10">
            <Link
              href={F.collectionHref}
              className="group inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-ink shadow-[0_12px_32px_-10px_rgba(215,177,118,0.55)] transition-all duration-300 hover:bg-gold-light sm:px-9 sm:py-4"
            >
              <span>Explore the Collection</span>
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href={F.discoverHref}
              className="inline-flex items-center rounded-sm border border-gold/45 bg-surface/90 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-ivory transition-colors duration-300 hover:border-gold hover:bg-char sm:px-9 sm:py-4"
            >
              Personalize Your Flacon
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
