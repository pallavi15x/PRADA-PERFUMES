"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  FRAME_COUNT,
  FILM_DURATION_SEC,
  frameSrc,
  frameAt,
  STAGES,
  stageState
} from "@/lib/frames";

const N = FRAME_COUNT;

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const lines = useRef<(HTMLDivElement | null)[]>([]);
  const [reduced, setReduced] = useState<boolean | null>(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced !== false) return;
    const canvas = cv.current!;
    const ctx = canvas.getContext("2d", { alpha: false })!;

    const blobs: (Blob | null)[] = new Array(N + 1).fill(null);
    const bitmaps: (ImageBitmap | null)[] = new Array(N + 1).fill(null);
    const decoding = new Set<number>();

    let progress = 0;
    let lastDrawnF = -1;
    let raf = 0;
    let dead = false;
    let ready = false;
    let inView = true;
    let lastTime = performance.now();

    const resize = () => {
      const r = wrap.current!.getBoundingClientRect();
      const d = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(r.width * d));
      canvas.height = Math.max(1, Math.round(r.height * d));
      lastDrawnF = -1;
    };

    const decodeIndex = async (i: number) => {
      if (dead || bitmaps[i] || decoding.has(i) || !blobs[i]) return;
      decoding.add(i);
      try {
        const bmp = await createImageBitmap(blobs[i]!);
        if (dead) {
          bmp.close();
          return;
        }
        bitmaps[i] = bmp;
      } catch {
        // ignore transient decode error
      } finally {
        decoding.delete(i);
      }
    };

    const maintainBuffer = (currentFrame: number) => {
      const ahead = 48;
      const behind = 16;

      for (let offset = 0; offset <= ahead; offset++) {
        const idx = ((currentFrame - 1 + offset) % N) + 1;
        if (blobs[idx] && !bitmaps[idx] && !decoding.has(idx)) {
          void decodeIndex(idx);
        }
      }

      for (let i = 1; i <= N; i++) {
        const bmp = bitmaps[i];
        if (!bmp) continue;
        const distForward = (i - currentFrame + N) % N;
        const distBack = (currentFrame - i + N) % N;
        if (distForward > ahead + 8 && distBack > behind) {
          bmp.close();
          bitmaps[i] = null;
        }
      }
    };

    let nextFetch = 1;
    const fetchWorker = async () => {
      while (!dead && nextFetch <= N) {
        const i = nextFetch++;
        try {
          const res = await fetch(frameSrc(i), { cache: "force-cache" });
          if (!res.ok || dead) continue;
          blobs[i] = await res.blob();
          if (i <= 48) void decodeIndex(i);
        } catch {
          // ignore network abort
        }
      }
    };
    for (let w = 0; w < 8; w++) void fetchWorker();

    const nearestBitmap = (f: number): ImageBitmap | null => {
      if (bitmaps[f]) return bitmaps[f];
      for (let k = 1; k < 40; k++) {
        if (f - k >= 1 && bitmaps[f - k]) return bitmaps[f - k];
        if (f + k <= N && bitmaps[f + k]) return bitmaps[f + k];
      }
      return null;
    };

    const drawFrame = (bmp: ImageBitmap, alpha: number) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = bmp.width;
      const ih = bmp.height;
      if (!iw || !ih) return;
      const s = Math.max(cw / iw, ch / ih);
      const dw = iw * s;
      const dh = ih * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(bmp, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    };

    const draw = (exactF: number, p: number) => {
      const f0 = Math.max(1, Math.min(N, Math.floor(exactF)));
      const f1 = Math.min(N, f0 + 1);
      const frac = exactF - f0;

      const bmp0 = nearestBitmap(f0);
      if (!bmp0) return;

      ctx.globalAlpha = 1;
      ctx.fillStyle = "#0C0B0A";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawFrame(bmp0, 1);

      if (frac > 0.01 && f1 !== f0 && bitmaps[f0] && bitmaps[f1]) {
        drawFrame(bitmaps[f1]!, frac);
      }

      let fadeAlpha = 0;
      if (p > 0.975) fadeAlpha = (p - 0.975) / 0.025;
      else if (p < 0.025 && ready) fadeAlpha = 1 - p / 0.025;
      if (fadeAlpha > 0.005) {
        ctx.globalAlpha = Math.min(0.8, fadeAlpha * 0.8);
        ctx.fillStyle = "#0C0B0A";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.globalAlpha = 1;
      if (!ready) {
        ready = true;
        canvas.style.opacity = "1";
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (inView) {
        const currentInt = Math.max(1, Math.min(N, Math.floor(frameAt(progress))));
        maintainBuffer(currentInt);

        if (bitmaps[currentInt] && ready) {
          progress += dt / FILM_DURATION_SEC;
          if (progress >= 1) progress -= 1;
        }

        const exactF = frameAt(progress);
        if (!ready || Math.abs(exactF - lastDrawnF) > 0.01) {
          lastDrawnF = exactF;
          draw(exactF, progress);

          STAGES.forEach((s, i) => {
            const el = els.current[i];
            if (!el) return;
            const { opacity, y } = stageState(progress, s.a, s.b, i === 0, i === STAGES.length - 1);
            el.style.opacity = String(opacity);
            el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
            el.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
            const line = lines.current[i];
            if (line) {
              line.style.transform = `scaleX(${Math.min(1, opacity * 1.15).toFixed(3)})`;
            }
          });
        }
      }

      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry ? entry.isIntersecting : true;
        if (inView) lastTime = performance.now();
      },
      { threshold: 0.05 }
    );
    if (section.current) io.observe(section.current);

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(tick);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      for (let i = 1; i <= N; i++) {
        bitmaps[i]?.close();
        bitmaps[i] = null;
      }
    };
  }, [reduced]);

  if (reduced === true) {
    return (
      <section className="relative aspect-[16/11] min-h-[420px] w-full overflow-hidden bg-ink sm:aspect-[16/10] sm:min-h-[480px] md:aspect-auto md:h-[94svh]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={frameSrc(85)}
          alt="PRADA perfume bottle on black marble"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/60" />
        <div className="container relative flex h-full items-center justify-center pt-16 text-center">
          <div className="max-w-2xl">
            <p className="label mb-3 text-gold">PRADA MILANO · THE ART OF FRAGRANCE</p>
            <h1 className="font-serif text-4xl font-light italic text-ivory sm:text-5xl md:text-7xl">
              An invisible signature.
            </h1>
            <p className="mt-4 text-base text-beige sm:text-lg">
              Sculpted in golden amber and luminous white neroli.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                href="/fragrance"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-colors hover:bg-gold-light"
              >
                <span>Discover the Fragrance</span>
                <span aria-hidden>→</span>
              </Link>
              <Link
                href="/atelier"
                className="inline-flex items-center rounded-sm border border-gold/55 bg-ink/70 px-6 py-3 text-xs font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-sm transition-colors hover:border-gold"
              >
                Personalize Flacon
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={section}
      className="relative aspect-[16/11] min-h-[420px] w-full overflow-hidden bg-ink sm:aspect-[16/10] sm:min-h-[480px] md:aspect-auto md:h-[94svh]"
      aria-label="The fragrance story"
    >
      <div ref={wrap} className="absolute inset-0 h-full w-full">
        <canvas
          ref={cv}
          role="img"
          aria-label="Ambient luxury film of a PRADA perfume bottle"
          className="h-full w-full opacity-0 transition-opacity duration-700"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/65 via-ink/15 to-ink/80"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_36%,rgba(12,11,10,0.68)_100%)]"
        />
      </div>

      <div className="pointer-events-none absolute inset-0">
        {STAGES.map((s, i) => (
          <div
            key={i}
            ref={(e) => {
              els.current[i] = e;
            }}
            style={{ opacity: i === 0 ? 1 : 0, willChange: "opacity, transform" }}
            className="container absolute inset-0 flex h-full items-center pt-16 pb-10 sm:pt-20 md:py-0"
          >
            <div className={`flex w-full ${s.pos}`}>
              <div className={s.big ? "mx-auto max-w-2xl" : "max-w-sm sm:max-w-md md:max-w-lg"}>
                <p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.24em] text-gold sm:mb-3 sm:text-xs sm:tracking-[0.3em]">
                  {s.eyebrow}
                </p>
                <div
                  ref={(e) => {
                    lines.current[i] = e;
                  }}
                  className={`mb-3 h-px w-12 bg-gold/85 sm:mb-4 sm:w-14 ${
                    s.pos.includes("text-center")
                      ? "mx-auto"
                      : s.pos.includes("text-right")
                        ? "ml-auto"
                        : ""
                  } origin-left`}
                  style={{ transform: i === 0 ? "scaleX(1)" : "scaleX(0)", willChange: "transform" }}
                />
                {s.big ? (
                  <h1
                    className="font-serif text-4xl font-light italic leading-[1.06] tracking-wide text-ivory sm:text-6xl md:text-7xl"
                    style={{ textShadow: "0 4px 36px rgba(12,11,10,0.9)" }}
                  >
                    {s.t}
                  </h1>
                ) : (
                  <h2
                    className="font-serif text-3xl font-light italic leading-[1.1] text-ivory sm:text-5xl md:text-6xl"
                    style={{ textShadow: "0 4px 30px rgba(12,11,10,0.92)" }}
                  >
                    {s.t}
                  </h2>
                )}
                {s.s && (
                  <p
                    className="mt-3 text-sm font-light leading-relaxed tracking-wide text-ivory/95 sm:mt-4 sm:text-base md:text-lg"
                    style={{ textShadow: "0 2px 20px rgba(12,11,10,0.92)" }}
                  >
                    {s.s}
                  </p>
                )}
                {s.cta && (
                  <div className="mt-5 flex flex-wrap justify-center gap-3 sm:mt-7">
                    <Link
                      href="/fragrance"
                      className="inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-ink transition-all duration-300 hover:bg-gold-light sm:px-7 sm:py-3"
                    >
                      <span>Discover the Fragrance</span>
                      <span aria-hidden>→</span>
                    </Link>
                    <Link
                      href="/atelier"
                      className="inline-flex items-center rounded-sm border border-gold/65 bg-ink/70 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur-md transition-colors duration-300 hover:border-gold hover:bg-char sm:px-7 sm:py-3"
                    >
                      Atelier Engraving
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center sm:bottom-6 md:bottom-8">
        <a
          href="#overview"
          className="pointer-events-auto flex flex-col items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-ivory/85 transition-colors duration-300 hover:text-gold sm:gap-2 sm:text-xs sm:tracking-[0.3em]"
        >
          <span>Scroll to Explore</span>
          <span className="h-4 w-px animate-pulse bg-gradient-to-b from-gold to-transparent sm:h-5" />
        </a>
      </div>
    </section>
  );
}
