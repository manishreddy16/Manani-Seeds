import { media, type MediaAsset } from "@/data/media";

export type PlateId =
  | "farmer-field"
  | "farmer-harvest"
  | "farmer-in-paddy"
  | "farmer-portrait"
  | "farmer-couple"
  | "paddy-panicles";

export interface GalleryPlate {
  id: PlateId;
  asset: MediaAsset;
  chapter: 2;
  number: string;
  caption: string;
  detail: string;
  fit: "natural" | "contain";
  fallbackRatio: string;
  link?: { to: string; label: string };
}

const withAlt = (asset: MediaAsset, alt: string): MediaAsset => ({
  ...asset,
  alt,
});

export const galleryPlates: GalleryPlate[] = [
  {
    id: "farmer-field",
    asset: withAlt(media.farmers[0], "Farmers examining a paddy crop"),
    chapter: 2,
    number: "01",
    caption: "In the paddy",
    detail: "Examining the crop up close.",
    fit: "natural",
    fallbackRatio: "4 / 3",
  },
  {
    id: "farmer-harvest",
    asset: withAlt(media.hero.corridor[6], "Farmer holding harvested paddy stalks"),
    chapter: 2,
    number: "02",
    caption: "The harvest",
    detail: "Ripe paddy gathered from the field.",
    fit: "natural",
    fallbackRatio: "4 / 5",
  },
  {
    id: "farmer-in-paddy",
    asset: withAlt(media.hero.corridor[7], "Farmer standing in a green paddy field"),
    chapter: 2,
    number: "03",
    caption: "Among the crops",
    detail: "A farmer surrounded by the paddy crop.",
    fit: "natural",
    fallbackRatio: "4 / 5",
  },
  {
    id: "farmer-portrait",
    asset: withAlt(media.hero.corridor[10], "Portrait of a farmer in a field"),
    chapter: 2,
    number: "04",
    caption: "The people behind the harvest",
    detail: "A portrait from the field.",
    fit: "natural",
    fallbackRatio: "4 / 5",
  },
  {
    id: "farmer-couple",
    asset: withAlt(media.farmers[2], "Farmer couple holding harvested paddy"),
    chapter: 2,
    number: "05",
    caption: "A shared harvest",
    detail: "A farmer and his family with the paddy harvest.",
    fit: "contain",
    fallbackRatio: "4 / 5",
  },
  {
    id: "paddy-panicles",
    asset: withAlt(media.hero.corridor[11], "Close-up of ripe paddy panicles"),
    chapter: 2,
    number: "06",
    caption: "Ready for harvest",
    detail: "Paddy panicles ripening in the field.",
    fit: "natural",
    fallbackRatio: "4 / 5",
  },
];

export const galleryChapters = [
  { n: 2, numeral: "I", title: "The farmers" },
] as const;
