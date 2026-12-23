import { media } from "./media";

// ---------------------------------------------------------------------------
// PRODUCT DATA ARCHITECTURE
// Update names, descriptions, specs and Telugu content here only.
// No visual component needs to change when this data changes.
//
// IMPORTANT: fields left as "—" or with a placeholder note are intentionally
// unset. Never fill these with invented agricultural specifications —
// replace them only once confirmed by the business.
// ---------------------------------------------------------------------------

export interface Product {
  name: string;
  slug: string;
  /** null = not yet confirmed by the business. */
  crop: string | null;
  /** Shown beside the name, e.g. "Maize Seeds". */
  subtitle?: string;
  tagline: string;
  shortDescription: string;
  description: string;
  features: string[];
  duration: string;
  yieldInfo: string;
  suitableConditions: string;
  /** Printed package net weight, when the supplied packaging confirms it. */
  netWeight?: string;
  /** Omitted until approved Telugu copy exists. */
  teluguContent?: {
    heading: string;
    body: string;
  };
  images: {
    pack: (typeof media.products)["zoomba"]["pack"];
    field: (typeof media.products)["zoomba"]["field"];
    grain: (typeof media.products)["zoomba"]["grain"];
  };
  accent: "sky" | "lime" | "leaf" | "earth";
}

// Official lineup. Array order is the display order everywhere.
export const products: Product[] = [
  {
    name: "ZOOMBA",
    slug: "zoomba",
    crop: "Paddy",
    tagline: "",
    shortDescription: "",
    description: "",
    features: [],
    duration: "Placeholder — to be confirmed",
    yieldInfo: "Placeholder — to be confirmed",
    suitableConditions: "Placeholder — to be confirmed",
    teluguContent: {
      heading: "ZOOMBA – వరి విత్తనాలు",
      body: "ZOOMBA – వరి విత్తనాలు.",
    },
    images: media.products.zoomba,
    accent: "sky",
  },
  {
    name: "MANANI-666",
    slug: "manani-666",
    crop: "Paddy",
    tagline: "",
    shortDescription: "",
    description: "",
    features: [],
    duration: "Placeholder — to be confirmed",
    yieldInfo: "Placeholder — to be confirmed",
    suitableConditions: "Placeholder — to be confirmed",
    teluguContent: {
      heading: "MANANI-666 – వరి విత్తనాలు",
      body: "MANANI-666 – వరి విత్తనాలు.",
    },
    images: media.products["manani-666"],
    accent: "leaf",
  },
  {
    name: "MANANI RUDHRAKSHA",
    slug: "rudraksha",
    crop: "Paddy",
    tagline: "",
    shortDescription: "",
    description: "",
    features: [],
    duration: "Placeholder — to be confirmed",
    yieldInfo: "Placeholder — to be confirmed",
    suitableConditions: "Placeholder — to be confirmed",
    teluguContent: {
      heading: "MANANI RUDHRAKSHA – వరి విత్తనాలు",
      body: "MANANI RUDHRAKSHA – వరి విత్తనాలు.",
    },
    images: media.products.rudraksha,
    accent: "sky",
  },
  {
    name: "Chota Zoomba",
    slug: "chota-zoomba",
    crop: "Paddy",
    tagline: "",
    shortDescription: "",
    description: "",
    features: [],
    duration: "Placeholder — to be confirmed",
    yieldInfo: "Placeholder — to be confirmed",
    suitableConditions: "Placeholder — to be confirmed",
    teluguContent: {
      heading: "Chota Zoomba – వరి విత్తనాలు",
      body: "Chota Zoomba – వరి విత్తనాలు.",
    },
    images: media.products["chota-zoomba"],
    accent: "leaf",
  },
  {
    name: "BHOOMI",
    slug: "bhoomi",
    crop: "Paddy",
    tagline: "Named for the land it grows from.",
    shortDescription:
      "A variety named after the earth itself — developed with soil-first thinking.",
    description:
      "BHOOMI — meaning 'earth' — reflects Manani Seeds' commitment to varieties developed with the land in mind. It is offered to farmers as part of Manani's broader paddy portfolio.",
    features: [
      "Developed with soil-conscious agronomy in mind",
      "Part of Manani's core paddy portfolio",
      "Processed under Manani's quality standards",
      "Positioned for everyday farming needs",
    ],
    duration: "Placeholder — to be confirmed",
    yieldInfo: "Placeholder — to be confirmed",
    suitableConditions: "Placeholder — to be confirmed",
    teluguContent: {
      heading: "BHOOMI – మట్టికి తగిన విత్తనం",
      body: "BHOOMI పేరుకు తగినట్టుగా, ఈ రకం మట్టిని దృష్టిలో ఉంచుకుని రూపొందించబడింది.",
    },
    images: media.products.bhoomi,
    accent: "earth",
  },
  {
    name: "AGODA",
    slug: "agoda",
    crop: "Maize",
    subtitle: "Hybrid Maize Seeds",
    netWeight: "4 kg",
    tagline: "",
    shortDescription: "",
    description: "",
    features: [],
    duration: "Placeholder — to be confirmed",
    yieldInfo: "Placeholder — to be confirmed",
    suitableConditions: "Placeholder — to be confirmed",
    teluguContent: {
      heading: "AGODA – హైబ్రిడ్ మొక్కజొన్న విత్తనాలు",
      body: "AGODA – హైబ్రిడ్ మొక్కజొన్న విత్తనాలు. నికర బరువు: 4 కిలోలు.",
    },
    images: media.products["agoda"],
    accent: "lime",
  },
];

export const getProductBySlug = (slug: string) =>
  products.find((p) => p.slug === slug);

/** Old addresses that must keep working. */
export const legacySlugs: Record<string, string> = {
  rudhraksha: "rudraksha",
  maize: "agoda",
};

export const productFullName = (p: Product) =>
  p.subtitle ? `${p.name} – ${p.subtitle}` : p.name;

export const productCropLabel = (p: Product) =>
  p.subtitle ?? p.crop ?? "Crop to be confirmed";
