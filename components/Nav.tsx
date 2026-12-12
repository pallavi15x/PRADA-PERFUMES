"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "./Reveal";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "The Fragrance", href: "/fragrance" },
  { label: "Craftsmanship", href: "/craftsmanship" },
  { label: "Atelier", href: "/atelier" },
  { label: "The Maison", href: "/maison" }
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`border-b transition-all duration-300 ${
          menuOpen
            ? "border-gold/35 bg-[#0E0C0A]/98 backdrop-blur-xl shadow-[0_16px_48px_rgba(0,0,0,0.75)]"
            : scrolled
              ? "border-gold/35 bg-[#0E0C0A]/92 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
              : "border-gold/20 bg-[#0E0C0A]/78 backdrop-blur-lg shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="container flex h-16 items-center justify-between gap-4 sm:h-[72px]"
        >
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group flex items-baseline gap-3 whitespace-nowrap"
          >
            <span className="font-serif text-xl font-normal tracking-[0.34em] text-ivory transition-colors duration-300 group-hover:text-gold sm:text-2xl sm:tracking-[0.38em]">
              PRADA
            </span>
            <span className="hidden border-l border-gold/35 pl-3 text-[11px] font-medium uppercase tracking-[0.24em] text-gold sm:inline-block">
              Paradoxe
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <ul className="hidden items-center gap-7 lg:flex xl:gap-9">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href} className="relative py-2">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-[13px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 ${
                      active ? "text-gold" : "text-ivory/85 hover:text-ivory"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {active && (
                    <motion.span
                      layoutId="navUnderline"
                      transition={{ duration: 0.35, ease: EASE }}
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gold"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA & Mobile Controls */}
          <div className="flex items-center gap-3">
            <Link
              href="/fragrance"
              className="hidden text-[13px] font-medium tracking-[0.04em] text-beige transition-colors duration-300 hover:text-ivory xl:inline-flex"
            >
              Olfactory Notes
            </Link>

            <Link
              href="/atelier"
              className="hidden items-center gap-2 rounded-sm border border-gold bg-gold px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-ink shadow-[0_6px_20px_-6px_rgba(215,177,118,0.55)] transition-all duration-300 hover:bg-gold-light hover:shadow-[0_10px_26px_-6px_rgba(215,177,118,0.7)] sm:inline-flex"
            >
              <span>Personalize</span>
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex items-center gap-2.5 rounded-sm border border-gold/35 bg-surface/90 px-3.5 py-2 text-xs font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              <span className="flex flex-col gap-1.5" aria-hidden>
                <span
                  className={`block h-[1.5px] w-4 bg-gold transition-transform duration-300 ${
                    menuOpen ? "translate-y-[3.75px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-4 bg-gold transition-transform duration-300 ${
                    menuOpen ? "-translate-y-[3.75px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="border-b border-gold/30 bg-[#0E0C0A]/98 backdrop-blur-xl lg:hidden"
          >
            <div className="container py-6">
              <ul className="flex flex-col divide-y divide-gold/15">
                {NAV_LINKS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between py-4 text-sm font-medium uppercase tracking-[0.2em] transition-colors ${
                          active ? "text-gold" : "text-ivory/90 hover:text-gold"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="text-gold/75">→</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 flex flex-col gap-3 border-t border-gold/20 pt-5 sm:flex-row">
                <Link
                  href="/atelier"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-gold px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-gold-light"
                >
                  <span>Personalize Your Flacon</span>
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/fragrance"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex flex-1 items-center justify-center rounded-sm border border-gold/40 bg-surface px-5 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:border-gold"
                >
                  Olfactory Pyramid
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
