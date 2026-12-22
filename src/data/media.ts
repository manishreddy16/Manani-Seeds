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
}

const asset = (src: string, alt: string): MediaAsset => ({
  src,
  alt,
  real: true,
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
    ],
  },

  farmers: [
    jpegAsset("farmer-1", "Farmer in a paddy field"),
    jpegAsset("farmer-2", "Farmer inspecting crop"),
  ],

  products: {
    zoomba: {
      pack: asset("/media/products/zoomba/pack.png", "ZOOMBA seed pack"),
      field: asset("/media/products/zoomba/field.jpg", "ZOOMBA field"),
      grain: asset("/media/products/zoomba/grain.jpg", "ZOOMBA grain close-up"),
    },
    "manani-666": {
      pack: asset("/media/products/manani-666/pack.png", "MANANI 666 seed pack"),
      field: asset("/media/products/manani-666/field.jpg", "MANANI 666 field"),
      grain: asset("/media/products/manani-666/grain.jpg", "MANANI 666 grain close-up"),
    },
    // Folder keeps the earlier spelling so existing files still resolve.
    rudraksha: {
      pack: asset("/media/products/rudhraksha/pack.png", "RUDRAKSHA seed pack"),
      field: asset("/media/products/rudhraksha/field.jpg", "RUDRAKSHA field"),
      grain: asset("/media/products/rudhraksha/grain.jpg", "RUDRAKSHA grain close-up"),
    },
    // No genuine CHOTA ZOOMBA files yet. Never borrow ZOOMBA's.
    "chota-zoomba": {
      pack: placeholder("/media/products/chota-zoomba/pack.png", "CHOTA ZOOMBA pack photo to be confirmed"),
      field: placeholder("/media/products/chota-zoomba/field.jpg", "CHOTA ZOOMBA field photo to be confirmed"),
      grain: placeholder("/media/products/chota-zoomba/grain.jpg", "CHOTA ZOOMBA grain close-up"),
    },
    bhoomi: {
      pack: asset("/media/products/bhoomi/pack.png", "BHOOMI seed pack"),
      field: asset("/media/products/bhoomi/field.jpg", "BHOOMI field"),
      grain: placeholder("/media/ai/bhoomi-grain-closeup.jpg", "BHOOMI grain close-up"),
    },
    agoda: {
      // maize/pack.png is not confirmed as AGODA packaging, so it is not used.
      pack: placeholder("/media/products/agoda/pack.png", "AGODA pack photo to be confirmed"),
      // General maize field photograph, not claimed to be an AGODA crop.
      field: asset("/media/products/maize/field.jpg", "Maize field"),
      grain: placeholder("/media/products/agoda/grain.jpg", "Maize grain close-up"),
    },
  },
};

export type ProductSlug = keyof typeof media.products;
