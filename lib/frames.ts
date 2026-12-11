export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const FRAME_COUNT = 485;
export const FILM_DURATION_SEC = 11;
export const frameSrc = (i: number) => `${BASE_PATH}/frames/f${String(i).padStart(4, "0")}.webp`;

/** [normalized time, frame number] — aligns the automatic film to the five scenes. */
const KEYS: [number, number][] = [
  [0, 1],
  [0.2, 64],
  [0.38, 118],
  [0.58, 240],
  [0.78, 345],
  [1, FRAME_COUNT]
];

export function frameAt(p: number): number {
  const clamped = Math.max(0, Math.min(1, p));
  for (let i = 1; i < KEYS.length; i++) {
    const [a, fa] = KEYS[i - 1];
    const [b, fb] = KEYS[i];
    if (clamped <= b) return fa + (fb - fa) * ((clamped - a) / (b - a));
  }
  return FRAME_COUNT;
}

export interface Stage {
  a: number;
  b: number;
  pos: string;
  eyebrow: string;
  t: string;
  s?: string;
  big?: boolean;
  cta?: boolean;
}

export const STAGES: Stage[] = [
  {
    a: 0,
    b: 0.2,
    pos: "justify-center text-center",
    eyebrow: "PRADA MILANO · THE ART OF FRAGRANCE",
    t: "An invisible signature.",
    s: "Sculpted in golden amber and luminous white neroli.",
    big: true
  },
  {
    a: 0.2,
    b: 0.38,
    pos: "justify-center text-center landscape:justify-start landscape:text-left",
    eyebrow: "01 · THE ARCHITECTURE",
    t: "Beauty, held in crystal.",
    s: "A faceted triangle of glass, crowned with obsidian precision."
  },
  {
    a: 0.38,
    b: 0.58,
    pos: "justify-center text-center landscape:justify-end landscape:text-right",
    eyebrow: "02 · THE GESTURE",
    t: "More than a ritual.",
    s: "An intimate dialogue between the wearer and light."
  },
  {
    a: 0.58,
    b: 0.78,
    pos: "justify-center text-center landscape:justify-start landscape:text-left",
    eyebrow: "03 · THE ESSENCE",
    t: "Elegance, within reach.",
    s: "Warm ambergris, blooming jasmine, and effortless poise."
  },
  {
    a: 0.78,
    b: 1,
    pos: "justify-center text-center",
    eyebrow: "04 · THE SILLAGE",
    t: "Leave a trace of yourself.",
    s: "A veil of fine mist that lingers long after you depart.",
    cta: true
  }
];

function smoothstep(x: number): number {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
}

export function stageState(
  p: number,
  a: number,
  b: number,
  first: boolean,
  last: boolean
): { opacity: number; y: number } {
  const span = b - a;
  const fade = span * 0.22;
  if (p < a || (p > b && !last)) return { opacity: 0, y: p < a ? 14 : -10 };

  let o = 1;
  let y = 0;

  if (!first && p < a + fade) {
    const t = smoothstep((p - a) / fade);
    o = t;
    y = (1 - t) * 14;
  } else if (!last && p > b - fade) {
    const t = smoothstep((b - p) / fade);
    o = Math.min(o, t);
    y = -(1 - t) * 10;
  } else if (last && p > b - 0.04) {
    const t = smoothstep((b - p) / 0.04);
    o = t;
    y = -(1 - t) * 8;
  }

  return { opacity: Math.max(0, Math.min(1, o)), y };
}
