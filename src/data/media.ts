// ---------------------------------------------------------------------------
// CENTRALIZED MEDIA MAP
// Every image/video path used across the site is declared here. Drop real
// files into /public/media/... using these exact names and the whole site
// updates automatically — no component edits required.
//
// `real: false` tells components to render the tasteful placeholder panel
// instead of requesting a file that doesn't exist yet. Flip it to `true`
// the moment the matching file is added to /public/media.
// ---------------------------------------------------------------------------

export interface MediaAsset {
  src: string;
  alt: string;
  real: boolean;
  /** Visible scale used for a source sticker intentionally made smaller. */
  scale?: number;
  /** Object-position override for portrait images in the moving hero corridor. */
  objectPosition?: string;
}

const asset = (src: string, alt: string, objectPosition?: string): MediaAsset => ({
  src,
  alt,
  real: true,
  ...(objectPosition ? { objectPosition } : {}),
});

// Use for any slot whose file has not been dropped into /public/media yet.
// MediaFrame renders a tasteful gradient placeholder instead of a broken
// <img> icon. Flip to `asset()` the moment the real file exists.
const placeholder = (src: string, alt: string): MediaAsset => ({
  src,
  alt,
  real: false,
});

const jpegAsset = (name: string, alt: string): MediaAsset =>
  asset(`/media/farmers/${name}.jpeg`, alt);

export const media = {
  logo: asset("/media/logo/manani-seeds-logo.png", "Manani Seeds logo"),

  hero: {
    corridor: [
      asset("/media/hero/corridor/corridor-1.jpg", "Paddy field in morning light"),
      asset("/media/hero/corridor/corridor-2.jpg", "Farmer working in a paddy field"),
      asset("/media/hero/corridor/corridor-3.jpg", "Close-up of paddy grains"),
      asset("/media/hero/corridor/corridor-4.jpg", "Rows of young crops"),
      asset("/media/hero/corridor/corridor-5.jpg", "Agricultural landscape at golden hour"),
      asset("/media/hero/corridor/corridor-6.jpg", "Seed and crop close-up"),
      asset("/media/hero/corridor/corridor-7-farmer-with-paddy.png", "Farmer holding harvested paddy stalks", "center 20%"),
      asset("/media/hero/corridor/corridor-8-farmer-in-paddy-field.png", "Farmer standing in a paddy field", "center 42%"),
      asset("/media/hero/corridor/corridor-9-zoomba-farmer.png", "Farmer holding a ZOOMBA paddy seeds bag", "center top"),
      asset("/media/hero/corridor/corridor-10-zoomba-farmer.png", "Farmer holding a ZOOMBA seed package in a field", "center top"),
      asset("/media/hero/corridor/corridor-11-farmer-portrait.png", "Farmer standing in a paddy field", "center 15%"),
      asset("/media/hero/corridor/corridor-12-paddy-panicles.png", "Close-up of ripe paddy panicles", "center 50%"),
    ],
  },

  farmers: [
    jpegAsset("farmer-1", "Farmer in a paddy field"),
    jpegAsset("farmer-2", "Farmer inspecting crop"),
    asset("/media/farmers/farmer-couple.png", "Farmer couple holding harvested paddy"),
  ],

  products: {
    zoomba: {
      pack: asset("/media/products/zoomba/zoomba-sticker.png", "ZOOMBA product sticker"),
      field: asset("/media/products/zoomba/field.jpg", "ZOOMBA field"),
      grain: asset("/media/products/zoomba/grain.jpg", "ZOOMBA grain close-up"),
    },
    "manani-666": {
      pack: asset("/media/products/manani-666/manani-666-sticker.png", "MANANI 666 product sticker"),
      field: asset("/media/products/manani-666/field.jpg", "MANANI 666 field"),
      grain: asset("/media/products/manani-666/grain.jpg", "MANANI 666 grain close-up"),
    },
    rudraksha: {
      pack: asset("/media/products/rudraksha/rudraksha-sticker.png", "RUDRAKSHA product sticker"),
      field: asset("/media/products/rudhraksha/field.jpg", "RUDRAKSHA field"),
      grain: asset("/media/products/rudhraksha/grain.jpg", "RUDRAKSHA grain close-up"),
    },
    "chota-zoomba": {
      pack: asset("/media/products/chota-zoomba/chota-zoomba-sticker.png", "CHOTA ZOOMBA product sticker"),
      field: placeholder("/media/products/chota-zoomba/field.jpg", "CHOTA ZOOMBA field photo to be confirmed"),
      grain: placeholder("/media/products/chota-zoomba/grain.jpg", "CHOTA ZOOMBA grain close-up"),
    },
    agoda: {
      pack: { ...asset("/media/products/agoda/agoda-sticker.png", "AGODA product sticker"), scale: 0.75 },
      // General maize field photograph, not claimed to be an AGODA crop.
      field: asset("/media/products/maize/field.jpg", "Maize field"),
      grain: placeholder("/media/products/agoda/grain.jpg", "Maize grain close-up"),
    },
  },
};

export type ProductSlug = keyof typeof media.products;
