export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const FRAME_COUNT = 485;
export const frameSrc = (i: number) => `${BASE_PATH}/frames/f${String(i).padStart(4, "0")}.webp`;

/** [scroll progress, frame number] — aligns the footage to the five scenes. */
const KEYS: [number, number][] = [[0, 1], [0.2, 64], [0.35, 106], [0.55, 232], [0.75, 330], [1, FRAME_COUNT]];

export function frameAt(p: number): number {
  for (let i = 1; i < KEYS.length; i++) {
    const [a, fa] = KEYS[i - 1], [b, fb] = KEYS[i];
    if (p <= b) return fa + (fb - fa) * ((p - a) / (b - a));
  }
  return FRAME_COUNT;
}

export const STAGES = [
  { a: 0, b: 0.2, pos: "justify-center text-center", t: "The Art of Fragrance", s: "An invisible signature.", big: true },
  { a: 0.2, b: 0.35, pos: "justify-start text-left", t: "Beauty, captured in a moment.", s: "A sculpted triangle of crystal, holding a golden fragrance." },
  { a: 0.35, b: 0.55, pos: "justify-end text-right", t: "More than a ritual.", s: "An intimate moment between the wearer and her signature." },
  { a: 0.55, b: 0.75, pos: "justify-center text-center", t: "Elegance, within reach." },
  { a: 0.75, b: 1, pos: "justify-start text-left", t: "Leave a little of yourself behind.", cta: true }
] as { a: number; b: number; pos: string; t: string; s?: string; big?: boolean; cta?: boolean }[];

export function stageOpacity(p: number, a: number, b: number, first: boolean, last: boolean): number {
  const f = (b - a) * 0.2;
  let o = 1;
  if (!first && p < a + f) o = (p - a) / f;
  if (!last && p > b - f) o = Math.min(o, (b - p) / f);
  if (p < a || (p > b && !last)) return 0;
  return Math.max(0, Math.min(1, o));
}
