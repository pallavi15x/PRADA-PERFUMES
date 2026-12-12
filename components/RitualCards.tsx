"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { fragrance as F } from "@/lib/content";

const RITUAL_ARC = [
  { label: "01 · Morning", arcAngle: 35 },
  { label: "02 · Dusk", arcAngle: 110 },
  { label: "03 · Midnight", arcAngle: 165 }
];

export default function RitualCards() {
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
    <div className="grid gap-6 md:grid-cols-3">
      {F.rituals.map((ritual, idx) => {
        const hovered = hoveredIdx === idx;
        const arc = RITUAL_ARC[idx] ?? RITUAL_ARC[0];
        return (
          <Reveal key={ritual.id} delay={idx * 0.08}>
            <article
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              onMouseMove={handleMove}
              className="stripe-card relative flex h-full flex-col justify-between overflow-hidden rounded-sm p-7 sm:p-8"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: hovered ? 1 : 0,
                  background: `radial-gradient(240px circle at ${pointer.x}% ${pointer.y}%, rgba(215, 177, 118, 0.16), transparent 72%)`
                }}
              />

              <div className="relative">
                <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                  <div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                      {arc.label}
                    </span>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">
                      {ritual.timeOfDay}
                    </p>
                  </div>

                  {/* Solar / Lunar Horizon Dial */}
                  <svg viewBox="0 0 64 40" className="h-9 w-14" aria-hidden>
                    <path
                      d="M 8 34 A 24 24 0 0 1 56 34"
                      fill="none"
                      stroke="rgba(215,177,118,0.3)"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <line x1="6" y1="34" x2="58" y2="34" stroke="rgba(215,177,118,0.25)" strokeWidth="1" />
                    <motion.circle
                      cx={32 - 24 * Math.cos((arc.arcAngle * Math.PI) / 180)}
                      cy={34 - 24 * Math.sin((arc.arcAngle * Math.PI) / 180)}
                      r={hovered ? 4.5 : 3.5}
                      fill="#EAD0A3"
                      transition={{ duration: 0.3 }}
                    />
                  </svg>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-light italic text-ivory sm:text-3xl">
                  {ritual.name}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-beige">{ritual.ritual}</p>
              </div>

              <div className="relative mt-6 border-t border-gold/20 pt-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted">Accord</p>
                <p className="mt-1 text-sm font-medium text-ivory">{ritual.accord}</p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
