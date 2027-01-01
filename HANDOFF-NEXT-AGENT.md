# Handoff: Pending UI Work

## Current changes

- Product cards use the reusable `src/components/product/ProductTiltSurface.tsx` wrapper. It tilts up to 4 degrees per axis on mouse movement, adds a mild shadow, and disables tilt for touch/coarse pointers and reduced motion. Main and related product cards use it. The main card's cursor glow now updates without React state.
- Gallery is a self-rotating 3D ring. It uses six unique farmer/field photos on smaller screens and repeats them on wide screens. It has no visible numbering or labels. Gallery data and Telugu strings were updated.
- Removed the offset image backing layer from Why Us. Moved the Hero grid behind the image corridor so it stays under the photos.

## Verification

- `npm run build`: passed.
- `npm run lint`: passed.
- `npm test`: passed, 29 tests.
- Manual Playwright check: desktop mouse produces a 3D transform and shadow; mobile touch and reduced-motion contexts remain untilted.
- Responsive browser test (`W=390,1440`, English and Telugu) is not clean yet. The rotating-gallery button click times out in the test runner because the target is continuously moving. The mobile-menu switcher count also fails at 390px. The test script then hits a Windows console encoding error while printing Telugu failure details. Re-run with UTF-8 output and address the failures before calling responsive QA complete.

## Next steps

1. Make the rotating gallery reliably testable and confirm a real card click opens the lightbox at mobile and desktop widths.
2. Investigate the 390px mobile-menu switcher assertion; determine whether it is a regression or an outdated test expectation.
3. Re-run bilingual browser checks across the standard widths, plus a product-card navigation check. Confirm the Hero grid is behind images and the Why Us image has no right/bottom offset.
4. Review the final diff before any further visual changes.
