import Link from "next/link";
import Reveal from "./Reveal";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  aside?: React.ReactNode;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
  aside
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-gold/20 pt-28 pb-12 sm:pt-36 sm:pb-16 lg:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(65% 75% at 25% 0%, rgba(215, 177, 118, 0.14) 0%, transparent 70%), radial-gradient(50% 60% at 85% 20%, rgba(215, 177, 118, 0.07) 0%, transparent 75%)"
        }}
      />
      <div className="container relative">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted">
            <Link href="/" className="transition-colors hover:text-gold">
              Home
            </Link>
            <span aria-hidden className="text-gold/60">/</span>
            <span className="text-ivory">{breadcrumb}</span>
          </nav>

          <div className="grid items-end gap-8 lg:grid-cols-[1.35fr_0.9fr] lg:gap-12">
            <div>
              <p className="label mb-3 text-gold">{eyebrow}</p>
              <h1 className="font-serif text-4xl font-light italic leading-[1.06] text-ivory sm:text-5xl md:text-6xl lg:text-7xl">
                {title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-beige sm:text-lg">
                {description}
              </p>
            </div>
            {aside && <div>{aside}</div>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
