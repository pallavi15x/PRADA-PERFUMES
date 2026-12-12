"use client";

const ITEMS = [
  "PRADA MILANO",
  "DAL 1913",
  "FIRST-BLOOM TUNISIAN NEROLI",
  "BIO-CONVERTED AMBROFIX™",
  "REFILLABLE TRIANGLE ARCHITECTURE",
  "MILANESE CRAFTSMANSHIP"
];

export default function Marquee() {
  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y border-gold/25 bg-surface/90 py-4"
    >
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {[0, 1].map((loop) => (
          <div key={loop} className="flex items-center gap-12">
            {ITEMS.map((item) => (
              <span key={`${loop}-${item}`} className="flex items-center gap-12">
                <span className="text-xs font-medium uppercase tracking-[0.3em] text-beige">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
