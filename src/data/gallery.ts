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
  | "paddy-field"
  | "maize-field"
  | "farmer-portrait"
  | "farmer-field"
  | "paddy-grain"
  | "seed-pack";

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

const zoomba = media.products.zoomba;

const all: GalleryPlate[] = [
  {
    id: "paddy-field",
    asset: withAlt(zoomba.field, "A paddy field"),
    chapter: 1,
    number: "01",
    caption: "Paddy fields",
    detail: "Paddy cultivation.",
    fit: "natural",
    fallbackRatio: "4 / 3",
  },
  {
    id: "maize-field",
    asset: withAlt(media.products.agoda.field, "A maize field"),
    chapter: 1,
    number: "02",
    caption: "Maize",
    detail: "A maize field.",
    fit: "natural",
    fallbackRatio: "4 / 3",
  },
  {
    id: "farmer-portrait",
    asset: withAlt(media.farmers[1], "A farmer inspecting the crop"),
    chapter: 2,
    number: "03",
    caption: "In the crop",
    detail: "A farmer inspecting the crop.",
    fit: "natural",
    fallbackRatio: "27 / 34",
  },
  {
    id: "farmer-field",
    asset: withAlt(media.farmers[0], "A farmer in a paddy field"),
    chapter: 2,
    number: "04",
    caption: "In the paddy",
    detail: "A farmer in a paddy field.",
    fit: "natural",
    fallbackRatio: "4 / 3",
  },
  {
    id: "paddy-grain",
    asset: withAlt(zoomba.grain, "A close-up of paddy grain"),
    chapter: 3,
    number: "05",
    caption: "Paddy grain",
    detail: "A close look at the grain.",
    fit: "natural",
    fallbackRatio: "2 / 1",
  },
  {
    id: "seed-pack",
    asset: withAlt(zoomba.pack, "ZOOMBA seed pack"),
    chapter: 3,
    number: "06",
    caption: "ZOOMBA",
    detail: "The ZOOMBA seed pack.",
    fit: "contain",
    fallbackRatio: "4 / 5",
    link: { to: "/products/zoomba", label: "View ZOOMBA" },
  },
];

/** Only photographs flagged as real are ever shown. */
export const galleryPlates: GalleryPlate[] = all.filter((p) => p.asset.real);

export const galleryChapters = [
  {
    n: 1,
    numeral: "I",
    id: "gallery-fields",
    title: "The fields",
    lead: "Paddy and maize, seen in the open field.",
  },
  {
    n: 2,
    numeral: "II",
    id: "gallery-farmers",
    title: "The farmers",
    lead: "The people who sow, tend and harvest, season after season.",
  },
  {
    n: 3,
    numeral: "III",
    id: "gallery-seed",
    title: "The grain & the seed",
    lead: "Down to the grain, and the pack that carries it to the farm.",
  },
] as const;
