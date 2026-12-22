# Checkpoint 16: desktop navbar and mobile product layout

## Changes
- Desktop (1024px and up): the navbar is now an inset floating white container with rounded corners, border and soft shadow. Mobile/tablet navbar is unchanged.
- Products: split into Paddy Seeds (5) and Maize Seeds (1), in the existing order. Two cards per row on phones and tablets, three on desktop. The phone carousel and its dots are gone.
- Removed the loose-grain photo behind each pack on the Products cards (replaced by a soft tint). The image files are kept.
- CHOTA ZOOMBA crop set to "Paddy", as listed in the milestone brief (was unconfirmed).
- Added the Telugu heading for Paddy Seeds.

## Files modified
- src/components/ui/tubelight-navbar.tsx
- src/components/sections/Products.tsx
- src/components/product/ProductCard.tsx
- src/data/products.ts
- src/i18n/te.ts
- CHECKPOINT.md (previous one moved to docs/CHECKPOINT-15.md)

## Tests run
- `npm run typecheck`: passed
- `npm run lint` (this project uses oxlint, not ESLint): 0 warnings, 0 errors
- `npm test`: 28/28 passed
- `npm run build`: succeeded
- Playwright (Chromium), English and Telugu at 320, 360, 390, 430, 639, 768, 1024, 1280, 1440, 1920px: no horizontal overflow, no clipped product names, no page errors
- All six product cards open their product page
- Header compared with the original at 320, 390, 768, 1023px: same size, closed-bar pixels identical

## Not run / limitations
- The older Python end-to-end and accessibility scripts in tests/ were not run; any step that expects the phone carousel will need updating.
- Not tested on physical devices or Safari. Web fonts did not load in the test browser, so screenshots used fallback fonts.
- Some Telugu nav labels wrap to two lines at 1024px (nothing overflows).
- Product detail pages and related-product cards still show their grain/field photos (outside the Products section).

## Needs attention (present before this milestone, not changed)
- The pack.png files for ZOOMBA, MANANI 666, RUDRAKSHA and BHOOMI are identical: all show the ZOOMBA bag. Genuine photos of the other three packs are needed.
- CHOTA ZOOMBA and AGODA have no pack photo yet.
- Homepage hero images show a "Vecteezy" watermark. Check the licence or replace them with your own photos.
