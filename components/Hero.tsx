"use client";
import { useEffect, useRef, useState } from "react";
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
      // Portrait / narrow screens fit the whole bottle cleanly without giant zoom; landscape fills edge-to-edge
      const isPortraitStage = window.innerHeight > window.innerWidth;
      const s = isPortraitStage ? Math.min(cw / iw, ch / ih) : Math.max(cw / iw, ch / ih);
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
      ctx.fillStyle = "#080706";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawFrame(bmp0, 1);

      if (frac > 0.01 && f1 !== f0 && bitmaps[f0] && bitmaps[f1]) {
        drawFrame(bitmaps[f1]!, frac);
      }

      let fadeAlpha = 0;
      if (p > 0.975) fadeAlpha = (p - 0.975) / 0.025;
      else if (p < 0.025 && ready) fadeAlpha = 1 - p / 0.025;
      if (fadeAlpha > 0.005) {
        ctx.globalAlpha = Math.min(0.85, fadeAlpha * 0.85);
        ctx.fillStyle = "#080706";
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
      <section className="relative flex h-[100svh] w-full flex-col overflow-hidden bg-ink landscape:block">
        <div className="relative mt-14 h-[44svh] w-full shrink-0 landscape:absolute landscape:inset-0 landscape:mt-0 landscape:h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={frameSrc(85)}
            alt="PRADA perfume bottle on black marble"
            className="h-full w-full object-contain landscape:object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        </div>
        <div className="flex flex-1 items-center justify-center px-6 pb-10 text-center landscape:absolute landscape:inset-0 landscape:pb-0">
          <div>
            <p className="label mb-3 text-gold">PRADA MILANO · THE ART OF FRAGRANCE</p>
            <h1 className="font-serif text-4xl font-light italic md:text-6xl">An invisible signature.</h1>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={section}
      className="relative flex h-[100svh] w-full flex-col overflow-hidden bg-ink landscape:block"
      aria-label="The fragrance story"
    >
      <div
        ref={wrap}
        className="relative mt-14 h-[42svh] w-full shrink-0 sm:h-[46svh] landscape:absolute landscape:inset-0 landscape:mt-0 landscape:h-full"
      >
        <canvas
          ref={cv}
          role="img"
          aria-label="Ambient luxury film of a PRADA perfume bottle"
          className="h-full w-full opacity-0 transition-opacity duration-700"
        />
        {/* Seamless edge blending in portrait, subtle readability scrims in landscape */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/85 via-transparent to-ink/90 landscape:from-ink/55 landscape:to-ink/65"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(8,7,6,0.55)_100%)]"
        />
      </div>

      <div className="pointer-events-none relative flex-1 landscape:absolute landscape:inset-0 landscape:flex-none">
        {STAGES.map((s, i) => (
          <div
            key={i}
            ref={(e) => {
              els.current[i] = e;
            }}
            style={{ opacity: i === 0 ? 1 : 0, willChange: "opacity, transform" }}
            className={`absolute inset-0 flex items-center px-5 pb-14 sm:px-8 landscape:px-[7vw] landscape:pb-0 ${s.pos}`}
          >
            <div className={s.big ? "mx-auto max-w-2xl" : "w-full max-w-[22rem] sm:max-w-[26rem] landscape:max-w-md"}>
              <p className="mb-2.5 text-[0.6rem] uppercase tracking-[0.26em] text-gold sm:mb-3 sm:text-[0.65rem] sm:tracking-[0.36em]">
                {s.eyebrow}
              </p>
              <div
                ref={(e) => {
                  lines.current[i] = e;
                }}
                className={`mb-3.5 h-px w-12 bg-gold/70 sm:mb-4 ${
                  s.pos.includes("landscape:text-left")
                    ? "mx-auto landscape:mx-0"
                    : s.pos.includes("landscape:text-right")
                      ? "mx-auto landscape:ml-auto landscape:mr-0"
                      : "mx-auto"
                } origin-left`}
                style={{ transform: i === 0 ? "scaleX(1)" : "scaleX(0)", willChange: "transform" }}
              />
              {s.big ? (
                <h1
                  className="font-serif text-3xl font-light italic leading-[1.08] tracking-wide text-ivory sm:text-5xl landscape:text-6xl xl:text-7xl"
                  style={{ textShadow: "0 4px 36px rgba(8,7,6,0.9)" }}
                >
                  {s.t}
                </h1>
              ) : (
                <h2
                  className="font-serif text-2xl font-light italic leading-[1.14] text-ivory sm:text-4xl landscape:text-5xl"
                  style={{ textShadow: "0 4px 30px rgba(8,7,6,0.92)" }}
                >
                  {s.t}
                </h2>
              )}
              {s.s && (
                <p
                  className="mt-2.5 text-xs font-light leading-relaxed tracking-wide text-ivory/85 sm:mt-3 sm:text-sm landscape:mt-4 landscape:text-base"
                  style={{ textShadow: "0 2px 20px rgba(8,7,6,0.95)" }}
                >
                  {s.s}
                </p>
              )}
              {s.cta && (
                <a
                  href="#fragrance"
                  className="mt-4 inline-block border border-gold/70 bg-ink/60 px-6 py-2.5 text-[0.65rem] uppercase tracking-[0.26em] text-gold backdrop-blur-sm transition-all duration-500 hover:bg-gold hover:text-ink sm:mt-6 sm:px-7 sm:py-3 sm:text-[0.68rem] sm:tracking-[0.32em]"
                >
                  Discover the Fragrance
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center sm:bottom-6">
        <a
          href="#fragrance"
          className="pointer-events-auto flex flex-col items-center gap-1.5 text-[0.6rem] uppercase tracking-[0.28em] text-beige/90 transition-colors duration-500 hover:text-gold sm:gap-2 sm:text-[0.65rem] sm:tracking-[0.34em]"
        >
          <span>Scroll to Explore</span>
          <span className="h-4 w-px animate-pulse bg-gradient-to-b from-gold/80 to-transparent sm:h-5" />
        </a>
      </div>
    </section>
  );
}
