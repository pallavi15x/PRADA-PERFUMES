import { BASE_PATH } from "./frames";

export interface NoteStage {
  id: "top" | "heart" | "base";
  label: string;
  time: string;
  notes: string;
  origin: string;
  extraction: string;
  intensity: number;
  description: string;
}

export interface FlaconSize {
  ml: string;
  edition: string;
  sprays: string;
  refillable: string;
  detail: string;
}

export interface RitualMood {
  id: string;
  name: string;
  timeOfDay: string;
  accord: string;
  sillage: string;
  ritual: string;
}

export interface Pillar {
  num: string;
  title: string;
  body: string;
}

export const fragrance = {
  name: "PRADA Paradoxe",
  subtitle: "Eau de Parfum · Milano",
  intro:
    "An invitation to explore and express the paradoxical dimensions of timeless elegance—where crisp white neroli meets warm, bio-converted amber.",
  family: "Amber Floral",
  bottle: "Faceted triangular crystal flacon, crowned with a geometric obsidian cap.",
  discoverHref: "/atelier",
  collectionHref: "/fragrance",
  noteStages: [
    {
      id: "top",
      label: "Top Notes",
      time: "0 — 30 min",
      notes: "Calabrian Bergamot · Tangerine Essence · Pear Accord",
      origin: "Reggio Calabria, Italy",
      extraction: "Cold-Pressed Zest",
      intensity: 78,
      description:
        "A luminous citrus opening cut with crisp green pear—bright, sparkling, and immediate upon skin contact."
    },
    {
      id: "heart",
      label: "Heart Notes",
      time: "30 min — 4 hrs",
      notes: "Neroli Bud · Tunisian Orange Blossom · Jasmine Sambac",
      origin: "Nabeul, Tunisia",
      extraction: "First-Bloom Steam Distillation",
      intensity: 92,
      description:
        "Freshly picked neroli buds capture the green, honeyed radiance of the flower just before it opens at dawn."
    },
    {
      id: "base",
      label: "Base Notes",
      time: "4 — 12+ hrs",
      notes: "Ambrofix™ Amber · Serenolide™ White Musk · Bourbon Vanilla",
      origin: "Madagascar & Bio-Atelier",
      extraction: "Bio-Fermented Amber & Infusion",
      intensity: 96,
      description:
        "Velvety white musk and radiant amber wrap the florals in an intimate, skin-warm trail that lingers past midnight."
    }
  ] as NoteStage[],
  sizes: [
    {
      ml: "30 ml",
      edition: "Signature Travel Flacon",
      sprays: "~400 vaporizations",
      refillable: "Refill-ready glass",
      detail: "Sculpted for effortless evening carry without compromising the faceted PRADA triangle."
    },
    {
      ml: "50 ml",
      edition: "Maison Classic",
      sprays: "~680 vaporizations",
      refillable: "Refillable flacon",
      detail: "Balanced architectural proportions—crafted to catch warm golden light on a dressing table."
    },
    {
      ml: "90 ml",
      edition: "Collector's Flacon",
      sprays: "~1,200 vaporizations",
      refillable: "Refillable master bottle",
      detail: "Designed for daily ritual with 100 ml refill compatibility, reducing glass weight by 40%."
    }
  ] as FlaconSize[],
  rituals: [
    {
      id: "dawn",
      name: "Dawn Radiance",
      timeOfDay: "Morning · Crisp Daylight",
      accord: "Neroli Bud & Calabrian Bergamot",
      sillage: "Intimate & Luminous",
      ritual: "Mist once across collarbone and wrists to let bright citrus and green neroli awaken slowly."
    },
    {
      id: "golden",
      name: "Golden Hour",
      timeOfDay: "Dusk · Warm Skin",
      accord: "Orange Blossom & Jasmine Sambac",
      sillage: "Radiant & Sculpted",
      ritual: "Layer over bare pulse points and the nape of the neck as white florals bloom in warm air."
    },
    {
      id: "midnight",
      name: "Midnight Velvet",
      timeOfDay: "Evening · After Dark",
      accord: "Ambrofix™ Amber & Bourbon Vanilla",
      sillage: "Deep & Enveloping",
      ritual: "Two measured sprays behind the ears and along silk lapels leave an unmistakable amber trail."
    }
  ] as RitualMood[],
  pillars: [
    {
      num: "01",
      title: "First-Bloom Neroli",
      body: "Harvested exclusively at sunrise before full bloom, preserving the crisp, green brightness of Tunisian orange blossoms."
    },
    {
      num: "02",
      title: "Bio-Converted Amber",
      body: "Ambrofix™ transforms natural sugarcane fermentation into radiant, warm amber with remarkable tenacity on skin."
    },
    {
      num: "03",
      title: "Refillable Architecture",
      body: "An iconic asymmetrical triangle weighted at the base, engineered from recyclable glass for endless refills."
    }
  ] as Pillar[]
};

export interface MacroItem {
  src: string;
  title: string;
  cap: string;
}

export const macro: MacroItem[] = [
  {
    src: `${BASE_PATH}/frames/f0085.webp`,
    title: "The Flacon",
    cap: "Faceted triangular crystal, crowned in obsidian"
  },
  {
    src: `${BASE_PATH}/frames/f0253.webp`,
    title: "The Elixir",
    cap: "Warm ambergris caught in golden light"
  },
  {
    src: `${BASE_PATH}/frames/f0400.webp`,
    title: "The Mist",
    cap: "A luminous veil of white florals"
  }
];
