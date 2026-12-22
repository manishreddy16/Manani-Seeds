> **Milestone 09:** the product lineup changed. The current catalogue, image mapping and open items are in the top section of `CHECKPOINT.md`; older product lists below are historical.

# Asset Inventory

Inventory of the original `public/` directory, generated from the files present during handoff preparation. File sizes are exact byte counts. The source project?s public assets were not modified.

## Asset files

| Path | Type | Size | Notes |
|---|---:|---:|---|
| `public/favicon.svg` | `.svg` | 405 bytes | Favicon; included in ZIP |
| `public/icons.svg` | `.svg` | 5,055 bytes | SVG icon sprite; included in ZIP |
| `public/media/farmers/farmer-1.jpeg` | `.jpeg` | 305,685 bytes | Farmer photograph |
| `public/media/farmers/farmer-2.jpeg` | `.jpeg` | 177,768 bytes | Farmer photograph |
| `public/media/farmers/farmer-couple.png` | `.png` | 2,469,886 bytes | Farmer photograph |
| `public/media/hero/corridor/corridor-1.jpg` | `.jpg` | 65,281 bytes | Hero corridor / gallery image |
| `public/media/hero/corridor/corridor-2.jpg` | `.jpg` | 65,281 bytes | Hero corridor / gallery image |
| `public/media/hero/corridor/corridor-3.jpg` | `.jpg` | 65,281 bytes | Hero corridor / gallery image |
| `public/media/hero/corridor/corridor-4.jpg` | `.jpg` | 65,281 bytes | Hero corridor / gallery image |
| `public/media/hero/corridor/corridor-5.jpg` | `.jpg` | 65,281 bytes | Hero corridor / gallery image |
| `public/media/hero/corridor/corridor-6.jpg` | `.jpg` | 65,281 bytes | Hero corridor / gallery image |
| `public/media/hero/corridor/README.md` | `.md` | 599 bytes | Media guidance/documentation |
| `public/media/logo/manani-seeds-logo.png` | `.png` | 55,248 bytes | Company logo / branding |
| `public/media/products/bhoomi/field.jpg` | `.jpg` | 639,710 bytes | Product asset: products |
| `public/media/products/bhoomi/pack.png` | `.png` | 153,718 bytes | Product asset: products |
| `public/media/products/maize/field.jpg` | `.jpg` | 324,542 bytes | Product asset: products |
| `public/media/products/maize/grain.jpg` | `.jpg` | 647,800 bytes | Product asset: products |
| `public/media/products/maize/pack.png` | `.png` | 153,718 bytes | Product asset: products |
| `public/media/products/manani-666/field.jpg` | `.jpg` | 639,710 bytes | Product asset: products |
| `public/media/products/manani-666/grain.jpg` | `.jpg` | 647,800 bytes | Product asset: products |
| `public/media/products/manani-666/pack.png` | `.png` | 153,718 bytes | Product asset: products |
| `public/media/products/rudhraksha/field.jpg` | `.jpg` | 639,710 bytes | Product asset: products |
| `public/media/products/rudhraksha/grain.jpg` | `.jpg` | 647,800 bytes | Product asset: products |
| `public/media/products/rudhraksha/pack.png` | `.png` | 153,718 bytes | Product asset: products |
| `public/media/products/zoomba/field.jpg` | `.jpg` | 639,710 bytes | Product asset: products |
| `public/media/products/zoomba/grain.jpg` | `.jpg` | 647,800 bytes | Product asset: products |
| `public/media/products/zoomba/pack.png` | `.png` | 153,718 bytes | Product asset: products |
| `public/media/README.md` | `.md` | 994 bytes | Media guidance/documentation |
| `public/media/videos/hero.mp4` | `.mp4` | 41,061,781 bytes | Video; excluded from ZIP as large media |

## Product image associations

| Product | Present assets |
|---|---|
| zoomba | `public/media/products/zoomba/field.jpg`, `public/media/products/zoomba/grain.jpg`, `public/media/products/zoomba/pack.png` |
| manani-666 | `public/media/products/manani-666/field.jpg`, `public/media/products/manani-666/grain.jpg`, `public/media/products/manani-666/pack.png` |
| bhoomi | `public/media/products/bhoomi/field.jpg`, `public/media/products/bhoomi/pack.png` |
| rudhraksha | `public/media/products/rudhraksha/field.jpg`, `public/media/products/rudhraksha/grain.jpg`, `public/media/products/rudhraksha/pack.png` |
| maize | `public/media/products/maize/field.jpg`, `public/media/products/maize/grain.jpg`, `public/media/products/maize/pack.png` |

## Branding, farmers, gallery, and media

- Company logo: `public/media/logo/manani-seeds-logo.png`. Site icon assets: `public/favicon.svg` and `public/icons.svg`.
- Farmer photographs: `public/media/farmers/`. The source references `farmer-1.jpeg` in the gallery and the Hero section directly references `farmer-couple.png`; `farmer-2.jpeg` is configured in `src/data/media.ts`.
- Hero corridor images: `public/media/hero/corridor/`; source also reuses corridor and product field images in the gallery (`src/data/media.ts`, `src/components/sections/Gallery.tsx`).
- Product photography and pack images are grouped by product under `public/media/products/<slug>/` and are genuine product assets; preserve them.
- Video: `public/media/videos/hero.mp4` (41,061,781 bytes); path mapped as `media.video.storyLoop` in `src/data/media.ts`. Large media is omitted from the ZIP.
- Font files: none found under `public/`; the site imports Fraunces, Inter, and Noto Sans Telugu from Google Fonts in `src/index.css`.

## Source references and ZIP exclusions

Every existing public file path and size appears in the table above. The actual files in `public/` are all referenced by the site map and/or public browser entry points except the video (configured as `storyLoop`, no active source component consumes that map entry) and `farmer-2.jpeg` (configured in the media map but no current component directly selects its array entry). These are candidate unused references only; they are not deletion recommendations. Placeholder URLs under `/media/ai/` are declared with `real: false` in `src/data/media.ts`, and corresponding files are absent from `public/`.

The ZIP retains `public/` directory structure and includes `favicon.svg`, `icons.svg`, `media/README.md`, and `media/hero/corridor/README.md`. It excludes all raster images and the MP4 binary to keep the handoff small. The complete original `public/` folder remains in the project untouched.

## Candidates for future review (not confirmed deletions)

- `public/media/videos/hero.mp4`: registered in the media map as `storyLoop`; current Story component does not consume it and no other source usage was found. Confirm product/media intent before deleting.
- `public/media/farmers/farmer-2.jpeg`: present and configured in the media array, but no current component appears to use `media.farmers[1]`. Keep unless independently verified unnecessary.
- `public/media/farmers/farmer-couple.png`: directly used by `src/components/sections/Hero.tsx`, so it is active and must be preserved.
- `public/media/logo/manani-seeds-logo.png`, all `public/media/products/**` and hero corridor assets are referenced; retain them.

## Gallery usage (Milestone 07)

The gallery features six files: `products/zoomba/field.jpg`, `products/maize/field.jpg`, `farmers/farmer-2.jpeg`, `farmers/farmer-1.jpeg`, `products/zoomba/grain.jpg`, `products/zoomba/pack.png`. The hero corridor images (identical sizes, documented as demo illustrations), duplicate-size product copies, `farmer-couple.png` and `hero.mp4` are intentionally not in the gallery. No asset was added, changed or removed in `public/`.
