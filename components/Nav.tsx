"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "./Reveal";

const links = [
  ["The Fragrance", "#fragrance"],
  ["The Story", "#story"],
  ["Atelier", "#atelier"],
  ["The Collection", "#collection"],
  ["Discover", "#discover"]
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#fragrance");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = links
      .map(([, href]) => document.querySelector(href))
      .filter((el): el is Element => Boolean(el));

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((sec) => io.observe(sec));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 flex h-16 items-center justify-between px-6 transition-all duration-700 md:px-10 ${
        scrolled
          ? "border-b border-gold/20 bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent"
      }`}
    >
      <a href="#" className="font-serif text-xl tracking-[.4em] text-ivory">
        PRADA
      </a>
      <ul className="hidden gap-8 md:flex">
        {links.map(([label, href]) => {
          const isCurrent = scrolled && active === href;
          return (
            <li key={label} className="relative py-1">
              <a
                href={href}
                className={`label transition-colors duration-500 hover:text-ivory ${
                  isCurrent ? "text-gold" : ""
                }`}
              >
                {label}
              </a>
              {isCurrent && (
                <motion.span
                  layoutId="navUnderline"
                  transition={{ duration: 0.4, ease: EASE }}
                  className="absolute inset-x-0 -bottom-0.5 h-px bg-gold"
                />
              )}
            </li>
          );
        })}
      </ul>
      <a href="#atelier" className="label md:hidden">
        Atelier
      </a>
    </nav>
  );
}
