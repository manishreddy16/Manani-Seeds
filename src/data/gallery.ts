// ---------------------------------------------------------------------------
// GALLERY CURATION (Milestone 07)
//
// The gallery shows only genuine photographs that already exist in /public.
// Paths come from `media.ts` (the single source of truth); this file only
// decides which images are featured, in what order, and how they are captioned.
// Captions describe what the existing alt text already says; nothing here
// invents an event, place, person, testimonial or achievement.
//
// Deliberately NOT used (see CHECKPOINT.md):
// - hero/corridor-*.jpg: six files of identical byte size, documented as demo
//   illustrations; they would read as repeats.
// - the other three paddy field/grain/pack copies: identical byte sizes to the
//   ones featured, so only one of each is shown.
// - farmer-couple.png: a hero cut-out ("sticker"), not a gallery photograph.
// - hero.mp4: 41 MB and its content is unknown.
// ---------------------------------------------------------------------------
import { media, type MediaAsset } from "@/data/media";

export type PlateId =
  | "farmer-field"
  | "farmer-portrait"
  | "seed-pack"
  | "seed-pack-manani-666"
  | "seed-pack-rudhraksha"
  | "seed-pack-chota-zoomba"
  | "seed-pack-agoda";

export interface GalleryPlate {
  id: PlateId;
  asset: MediaAsset;
  /** Chapter the photograph belongs to (1 fields, 2 farmers, 3 grain & seed). */
  chapter: 1 | 2 | 3;
  /** "01"… shown in captions and the viewer. */
  number: string;
  caption: string;
  detail: string;
  /**
   * `natural` photographs render at their own proportions (never cropped).
   * `contain` is for the transparent pack cut-out, shown whole on a panel.
   */
  fit: "natural" | "contain";
  /** Placeholder ratio used only until the photo has loaded. */
  fallbackRatio: string;
  link?: { to: string; label: string };
}

const withAlt = (asset: MediaAsset, alt: string): MediaAsset => ({
  ...asset,
  alt,
});

const all: GalleryPlate[] = [
  {
    id: "farmer-field",
    asset: withAlt(media.farmers[0], "Three men examining a paddy crop"),
    chapter: 2,
    number: "01",
    caption: "In the paddy",
    detail: "Examining the crop up close.",
    fit: "natural",
    fallbackRatio: "4 / 3",
  },
  {
    id: "farmer-portrait",
    asset: withAlt(media.farmers[1], "A man holding a ZOOMBA seed bag beside a motorbike"),
    chapter: 2,
    number: "02",
    caption: "With ZOOMBA",
    detail: "A ZOOMBA seed bag, ready to travel.",
    fit: "natural",
    fallbackRatio: "27 / 34",
  },
  {
    id: "seed-pack",
    asset: withAlt(media.products.zoomba.pack, "ZOOMBA paddy seeds package"),
    chapter: 3,
    number: "03",
    caption: "ZOOMBA",
    detail: "Paddy Seeds",
    fit: "contain",
    fallbackRatio: "4 / 5",
    link: { to: "/products/zoomba", label: "View ZOOMBA" },
  },
  {
    id: "seed-pack-manani-666",
    asset: withAlt(media.products["manani-666"].pack, "MANANI-666 paddy seeds package"),
    chapter: 3,
    number: "04",
    caption: "MANANI-666",
    detail: "Paddy Seeds",
    fit: "contain",
    fallbackRatio: "4 / 5",
    link: { to: "/products/manani-666", label: "View MANANI-666" },
  },
  {
    id: "seed-pack-rudhraksha",
    asset: withAlt(media.products.rudraksha.pack, "MANANI RUDHRAKSHA paddy seeds package"),
    chapter: 3,
    number: "05",
    caption: "MANANI RUDHRAKSHA",
    detail: "Paddy Seeds",
    fit: "contain",
    fallbackRatio: "4 / 5",
    link: { to: "/products/rudraksha", label: "View MANANI RUDHRAKSHA" },
  },
  {
    id: "seed-pack-chota-zoomba",
    asset: withAlt(media.products["chota-zoomba"].pack, "Chota Zoomba paddy seeds package"),
    chapter: 3,
    number: "06",
    caption: "Chota Zoomba",
    detail: "Paddy Seeds",
    fit: "contain",
    fallbackRatio: "4 / 5",
    link: { to: "/products/chota-zoomba", label: "View Chota Zoomba" },
  },
  {
    id: "seed-pack-agoda",
    asset: withAlt(media.products.agoda.pack, "AGODA hybrid maize seeds package"),
    chapter: 3,
    number: "07",
    caption: "AGODA",
    detail: "Hybrid Maize Seeds · Net Wt. 4 kg",
    fit: "contain",
    fallbackRatio: "4 / 5",
    link: { to: "/products/agoda", label: "View AGODA" },
  },
];

/** Only photographs flagged as real are ever shown. */
export const galleryPlates: GalleryPlate[] = all.filter((p) => p.asset.real);

export const galleryChapters = [
  { n: 2, numeral: "I", title: "The farmers" },
  { n: 3, numeral: "II", title: "The seed pack" },
] as const;
