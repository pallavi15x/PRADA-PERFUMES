"use client";
import {motion} from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;

export default function Reveal({children, className = "", delay = 0}: {children: React.ReactNode; className?: string; delay?: number}) {
  return (
    <motion.div className={className} initial={{opacity: 0}} whileInView={{opacity: 1}}
      viewport={{once: true, margin: "-12%"}} transition={{duration: 1.8, ease: EASE, delay}}>
      {children}
    </motion.div>
  );
}
