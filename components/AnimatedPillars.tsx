"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { fragrance as F } from "@/lib/content";

function PillarGraphic({ index, active }: { index: number; active: boolean }) {
  const prefersReduced = useReducedMotion();

  if (index === 0) {
    // First-Bloom Neroli: concentric botanical bloom petals / rings
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden>
        <motion.circle
          cx="40"
          cy="40"
          r="28"
          fill="none"
          stroke="rgba(215,177,118,0.35)"
          strokeWidth="1"
          strokeDasharray="4 4"
          animate={prefersReduced ? undefined : { rotate: active ? 180 : 0 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
        />
        <motion.circle
          cx="40"
          cy="40"
          r={active ? 19 : 15}
          fill="rgba(215,177,118,0.14)"
          stroke="#D7B176"
          strokeWidth="1.2"
          transition={{ duration: 0.45 }}
        />
        <circle cx="40" cy="40" r="5" fill="#EAD0A3" />
      </svg>
    );
  }

  if (index === 1) {
    // Bio-Converted Amber: interlocking molecular triangle nodes
    return (
      <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden>
        <polygon
          points="40,14 66,58 14,58"
          fill="rgba(215,177,118,0.12)"
          stroke="#D7B176"
          strokeWidth="1.2"
        />
        <motion.circle
          cx="40"
          cy="14"
          r={active ? 5 : 3.5}
          fill="#EAD0A3"
          transition={{ duration: 0.35 }}
        />
        <motion.circle
          cx="66"
          cy="58"
          r={active ? 5 : 3.5}
          fill="#D7B176"
          transition={{ duration: 0.35 }}
        />
        <motion.circle
          cx="14"
          cy="58"
          r={active ? 5 : 3.5}
          fill="#D7B176"
          transition={{ duration: 0.35 }}
        />
      </svg>
    );
  }

  // Refillable Architecture: circular sustainability loop
  return (
    <svg viewBox="0 0 80 80" className="h-14 w-14" aria-hidden>
      <motion.path
        d="M 40 14 A 26 26 0 1 1 18 53"
        fill="none"
        stroke="#D7B176"
        strokeWidth="1.5"
        strokeLinecap="round"
        animate={prefersReduced ? undefined : { rotate: active ? 90 : 0 }}
        style={{ transformOrigin: "40px 40px" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
      <polygon points="40,26 52,48 28,48" fill="rgba(215,177,118,0.22)" stroke="#EAD0A3" strokeWidth="1.2" />
    </svg>
  );
}

const PILLAR_METRICS = ["Sunrise Harvest · Nabeul", "Bio-Fermentation · Ambrofix™", "-40% Glass Weight · Refillable"];

export default function AnimatedPillars() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100
    });
  };

  return (
    <div className="grid gap-6 md:grid-cols-3 md:gap-7">
      {F.pillars.map((p, idx) => {
        const isHovered = hoveredIdx === idx;
        return (
          <Reveal key={p.num} delay={idx * 0.09}>
            <article
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onMouseMove={handleMove}
              className="stripe-card group relative flex h-full flex-col justify-between overflow-hidden rounded-sm p-7 sm:p-8"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: isHovered ? 1 : 0,
                  background: `radial-gradient(240px circle at ${pointer.x}% ${pointer.y}%, rgba(215, 177, 118, 0.16), transparent 72%)`
                }}
              />
              <div className="relative">
                <div className="flex items-center justify-between border-b border-gold/20 pb-5">
                  <div>
                    <span className="label text-gold">{p.num}</span>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-muted">
                      {PILLAR_METRICS[idx]}
                    </p>
                  </div>
                  <PillarGraphic index={idx} active={isHovered} />
                </div>

                <h3 className="mt-6 font-serif text-2xl font-light italic text-ivory sm:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-beige">{p.body}</p>
              </div>

              <div className="relative mt-6 flex items-center gap-3 pt-4">
                <span className="h-px flex-1 bg-gold/25 transition-colors duration-300 group-hover:bg-gold/60" />
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
