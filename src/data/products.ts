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
    tagline: "Built for consistent field performance.",
    shortDescription:
      "A dependable paddy variety developed with a focus on field consistency.",
    description:
      "ZOOMBA is Manani Seeds' flagship paddy variety, developed to give farmers a dependable option across a range of field conditions. It is positioned as a consistent, trustworthy choice for farmers seeking predictable results season after season.",
    features: [
      "Consistent field performance",
      "Suited to standard paddy cultivation practices",
      "Backed by Manani Seeds quality checks",
      "Positioned for farmers who value predictability",
    ],
    duration: "Placeholder — to be confirmed",
    yieldInfo: "Placeholder — to be confirmed",
    suitableConditions: "Placeholder — to be confirmed",
    teluguContent: {
      heading: "నమ్మకమైన దిగుబడి కోసం ZOOMBA",
      body: "రైతుల అనుభవం ఆధారంగా రూపొందించిన ZOOMBA వరి రకం స్థిరమైన పనితీరు కోసం రూపొందించబడింది.",
    },
    images: media.products.zoomba,
    accent: "sky",
  },
  {
    name: "MANANI 666",
    slug: "manani-666",
    crop: "Paddy",
    tagline: "A trusted name farmers know by number.",
    shortDescription:
      "One of Manani Seeds' established paddy varieties, trusted across growing regions.",
    description:
      "MANANI 666 carries the Manani name directly into its identity — a signal of the confidence the company places behind it. It is developed for farmers looking for an established, well-regarded paddy option.",
    features: [
      "Established variety within the Manani range",
      "Developed for regional adaptability",
      "Quality-checked before distribution",
      "Supported by Manani's farmer-first approach",
    ],
    duration: "Placeholder — to be confirmed",
    yieldInfo: "Placeholder — to be confirmed",
    suitableConditions: "Placeholder — to be confirmed",
    teluguContent: {
      heading: "MANANI 666 – రైతుల నమ్మకం",
      body: "MANANI 666 అనేక ప్రాంతాలలో రైతుల విశ్వాసాన్ని పొందిన వరి రకం.",
    },
    images: media.products["manani-666"],
    accent: "leaf",
  },
  {
    name: "RUDRAKSHA",
    slug: "rudraksha",
    crop: "Paddy",
    tagline: "A name that carries strength and trust.",
    shortDescription:
      "A distinctively named variety in the Manani Seeds paddy lineup.",
    description:
      "RUDRAKSHA is part of Manani Seeds' current paddy lineup, offered to farmers as another dependable choice within the company's range of quality-checked seed varieties.",
    features: [
      "Part of Manani's quality-checked paddy range",
      "Offered as a dependable seasonal choice",
      "Developed with farmer feedback in mind",
      "Backed by the Manani Seeds name",
    ],
    duration: "Placeholder — to be confirmed",
    yieldInfo: "Placeholder — to be confirmed",
    suitableConditions: "Placeholder — to be confirmed",
    teluguContent: {
      heading: "RUDRAKSHA – బలానికి మారుపేరు",
      body: "RUDRAKSHA MANANI SEEDS శ్రేణిలో మరో నమ్మకమైన ఎంపిక.",
    },
    images: media.products.rudraksha,
    accent: "sky",
  },
  {
    name: "CHOTA ZOOMBA",
    slug: "chota-zoomba",
    crop: "Paddy",
    tagline: "Part of the Manani Seeds range.",
    shortDescription:
      "CHOTA ZOOMBA is part of the Manani Seeds product range.",
    description:
      "CHOTA ZOOMBA is part of the Manani Seeds product range. Contact us on WhatsApp for current details.",
    features: [],
    duration: "Placeholder — to be confirmed",
    yieldInfo: "Placeholder — to be confirmed",
    suitableConditions: "Placeholder — to be confirmed",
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
    subtitle: "Maize Seeds",
    tagline: "Maize seeds from Manani Seeds.",
    shortDescription:
      "AGODA is Manani Seeds' maize seed product.",
    description:
      "AGODA is Manani Seeds' maize seed product. Contact us on WhatsApp for current details.",
    features: [],
    duration: "Placeholder — to be confirmed",
    yieldInfo: "Placeholder — to be confirmed",
    suitableConditions: "Placeholder — to be confirmed",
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
