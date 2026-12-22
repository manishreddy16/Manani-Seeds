# Checkpoint 17: image sizing and scrolling

## Changes
- Phone hero: the farmer photo is now edge to edge and much larger (197x236 to 317x380 at 390x844), with less space above the content. It now also shows on short phones.
- Phone product grid: less padding around packs (136x175 to 156x200 at 390px). Still two per row.
- Product pages: large pack on its own stage (326x418 at 390px, 424x544 on desktop). The field and grain photos moved below the details.
- Scrolling: the image column was sticky only when a product had no genuine grain photo. Now every product behaves the same: sticky at 1024px+ wide and 560px+ tall, normal scrolling otherwise. It releases at the end of the details, sooner on short pages such as AGODA.
- Desktop hero design unchanged.

## Files modified
- src/index.css
- src/components/product/ProductCard.tsx
- src/pages/ProductDetailPage.tsx
- CHECKPOINT.md (previous one in docs/CHECKPOINT-16.md)

## Tests run
- Typecheck: passed. Lint (oxlint): 0 warnings, 0 errors. Unit tests: 28/28. Production build: succeeded.
- Chromium, English and Telugu: hero and listing at 320, 360, 390, 430px; all six product pages at 320, 390, 768, 1024 (two heights), 1440, 1920px. No horizontal overflow or page errors; sticky active only where intended.
- Desktop/tablet hero text layout matches Checkpoint 16 at 768 and 1440px.
- Images use object-fit: contain, so proportions are kept and packs are not cropped.

## Limitations
- Pack files are only 289x371px, so they look soft when large, especially on high-density phones. Supply photos about 1200px wide or more.
- On short phones the bottom of the hero photo starts below the first screen; scroll to see it.
- Not tested on physical devices or Safari. Older Python test scripts were not run.

## Still needs attention
- MANANI 666, RUDRAKSHA and BHOOMI pack files are copies of the ZOOMBA bag.
- CHOTA ZOOMBA and AGODA have no pack photo.
- Hero images show a "Vecteezy" watermark in the desktop corridor; check the licence.
