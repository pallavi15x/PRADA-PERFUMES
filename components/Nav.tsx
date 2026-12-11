"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.75);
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
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Primary navigation"
        className={`flex h-14 items-center justify-between px-4 transition-colors duration-500 sm:h-16 sm:px-6 md:px-10 ${
          menuOpen
            ? "bg-ink/95 backdrop-blur-lg"
            : scrolled
              ? "bg-ink/75 backdrop-blur-md"
              : "bg-transparent"
        }`}
        style={{ textShadow: "0 1px 14px rgba(8,7,6,0.9)" }}
      >
        <a
          href="#"
          onClick={() => setMenuOpen(false)}
          className="font-serif text-lg tracking-[.32em] text-ivory sm:text-xl sm:tracking-[.4em]"
        >
          PRADA
        </a>

        <ul className="hidden gap-6 md:flex lg:gap-8">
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

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="label flex items-center gap-2 py-2 pl-3 md:hidden"
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span className="flex flex-col gap-1">
            <span
              className={`block h-px w-4 bg-gold transition-transform duration-300 ${
                menuOpen ? "translate-y-[2.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-4 bg-gold transition-transform duration-300 ${
                menuOpen ? "-translate-y-[2.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="border-b border-gold/25 bg-ink/95 px-5 py-6 backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col divide-y divide-gold/15">
              {links.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between py-3.5 text-xs uppercase tracking-[0.28em] transition-colors ${
                      active === href ? "text-gold" : "text-ivory/90"
                    }`}
                  >
                    <span>{label}</span>
                    <span className="text-gold/60">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
