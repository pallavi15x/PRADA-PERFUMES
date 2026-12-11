"use client";
import {useRef} from "react";
import {motion, useScroll, useTransform} from "framer-motion";
import {macro} from "@/lib/content";

function Panel({m}: {m: (typeof macro)[number]}) {
  const ref = useRef<HTMLDivElement>(null);
  const {scrollYProgress} = useScroll({target: ref, offset: ["start end", "end start"]});
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <div ref={ref} className="relative h-[70svh] overflow-hidden bg-ink md:h-[90svh]">
      <motion.div style={{y, scale: 1.2}} className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={m.src} alt={m.cap} loading="lazy" decoding="async" className="h-full w-full object-cover"
          style={{objectPosition: m.ox, transform: `scale(${m.scale / 1.2})`, transformOrigin: m.ox}} />
      </motion.div>
      <p className="label absolute bottom-8 left-6 md:left-10">{m.cap}</p>
    </div>
  );
}

export default function Macro() {
  return <section id="story" aria-label="Details">{macro.map(m => <Panel key={m.cap} m={m} />)}</section>;
}
