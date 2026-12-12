"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Reveal, { EASE } from "./Reveal";
import { fragrance as F } from "@/lib/content";

const SPRAY_VALUES = [400, 680, 1200];
const SCALE_HEIGHTS = ["h-14", "h-20", "h-24"];

export default function FlaconShowcase() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  };

  return (
    <section className="border-t border-gold/20 py-16 sm:py-20 lg:py-24">
      <div className="container">
        <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label mb-3 text-gold">Refillable Architecture</p>
            <h2 className="font-serif text-3xl font-light italic text-ivory sm:text-4xl md:text-5xl">
              Three Flacon Proportions
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-beige">{F.bottle}</p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {F.sizes.map((size, idx) => {
            const isHovered = hoveredIdx === idx;
            const sprayPct = (SPRAY_VALUES[idx] / 1200) * 100;
            return (
              <Reveal key={size.ml} delay={idx * 0.08}>
                <article
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onMouseMove={handleMove}
                  className="stripe-card group relative flex h-full flex-col justify-between overflow-hidden rounded-sm p-7 sm:p-8"
                >
                  {/* Cursor-tracking Spotlight */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                      opacity: isHovered ? 1 : 0,
                      background: `radial-gradient(280px circle at ${pointer.x}% ${pointer.y}%, rgba(215, 177, 118, 0.18), transparent 70%)`
                    }}
                  />

                  <div className="relative">
                    {/* Visual Proportional Silhouette + Volume */}
                    <div className="flex items-end justify-between gap-4 border-b border-gold/20 pb-5">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                          {size.edition}
                        </p>
                        <h3 className="mt-1 font-serif text-4xl font-light text-ivory sm:text-5xl">
                          {size.ml}
                        </h3>
                      </div>

                      <div className="flex h-24 w-16 items-end justify-center">
                        <svg
                          viewBox="0 0 80 80"
                          className={`${SCALE_HEIGHTS[idx]} w-auto transition-transform duration-500 group-hover:-translate-y-1`}
                          aria-hidden
                        >
                          <rect x="33" y="4" width="14" height="10" rx="1" fill="#151210" stroke="#D7B176" strokeWidth="1.2" />
                          <polygon
                            points="8,18 72,18 40,76"
                            fill="rgba(215,177,118,0.22)"
                            stroke="#D7B176"
                            strokeWidth="1.5"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Vaporization Meter */}
                    <div className="mt-5">
                      <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.16em]">
                        <span className="text-muted">Vaporizations</span>
                        <span className="font-medium text-gold">{size.sprays}</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-gold/15">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: sprayPct / 100 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: idx * 0.12, ease: EASE }}
                          className="h-full w-full origin-left rounded-full bg-gradient-to-r from-gold/70 to-gold-light"
                        />
                      </div>
                    </div>

                    <p className="mt-5 text-base leading-relaxed text-beige">{size.detail}</p>
                  </div>

                  <div className="relative mt-7 flex items-center justify-between border-t border-gold/15 pt-5">
                    <span className="text-xs uppercase tracking-[0.16em] text-muted">
                      {size.refillable}
                    </span>
                    <Link
                      href="/atelier"
                      className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-gold transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ivory"
                    >
                      <span>Engrave</span>
                      <span aria-hidden>→</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
