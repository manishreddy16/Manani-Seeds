# Manani Seeds - CHECKPOINT 15 (Milestone 15: premium footer wordmark) - Version 2 final checkpoint

Starting point: Checkpoint 14. No dependencies added. No further milestone planned.

## Original master integration note (2026-12-13)

The master was last integrated through Milestone 11. Milestones 12-15 have therefore been integrated from this checkpoint, including navbar/strip behavior, product card scale, the gallery redesign and the footer wordmark. Master media and the existing Git repository were preserved. The unconfirmed address and social links listed in the historical checkpoint remain unpublished in the master; the footer wordmark was added without restoring them. No site domain was configured.

## Milestone 15 changes
- Added an oversized **MANANI** wordmark at the bottom of the footer (`FooterWordmark` in `src/components/ui/footer-section.tsx`), placed below the existing link grid and the copyright bar.
- Inline SVG text in the display serif (Fraunces, Georgia fallback), regular weight, fill opacity 0.20 with a vertical fade to about 45% at the bottom. The gradient uses logo-derived palette values already in `index.css`: sky-400 (#3ec3fb) -> leaf-500 (#4c9a5b) -> lime-400 (#a9d534). It sits on the existing cream footer background.
- `textLength` + `lengthAdjust="spacing"` makes the word fill the container width at every viewport by changing letter spacing only (glyphs are never stretched), so it cannot overflow or clip. Width is the container width, capped at 1600px. The word scales proportionally on tablet and mobile.
- Decorative only: `aria-hidden`, `pointer-events-none`, `select-none`, not focusable, not in the accessibility tree. It stays Latin in Telugu mode because it is the brand name.
- The logo file was not touched or recreated.
- Nothing was removed from the footer: links, product list, WhatsApp, phone, email, address, social links, language handling and the copyright bar are unchanged. No address, domain, social link or claim was added.
- Contact, Gallery, Navbar, strip, products, hero, routes, SEO and i18n files are byte-identical to Checkpoint 14 (verified with `diff -rq` on `src/` and `public/`: only `footer-section.tsx` differs).

## Modified files
- `src/components/ui/footer-section.tsx`
- `CHECKPOINT.md`

## Tests executed (this session, final build)
- typecheck: pass. lint: 0 warnings, 0 errors. unit tests: 28/28. production build: pass.
- Footer measurement, EN and TE, at 320, 390, 768, 1024, 1440, 1920: no page-level horizontal overflow; wordmark width 288/358/720/960/1376/1600 px (container width, capped); wordmark starts below the copyright bar at every width (no overlap with links or contact details).
- Screenshots reviewed by eye: 1440 only (390 and 768 screenshots were captured but not viewed).
- bilingual-regression: EN 390 (93 checks) and EN 1440 (92), TE 390 (110) and TE 1440 (109): 0 failures. Other widths were not rerun.
- e2e-checkpoint11 (metadata, redirects, skip link, menu, fallbacks, reduced motion): 82 checks, 0 failures.
- e2e-checkpoint12 (navbar active state and strip, LOOP_SECONDS=3): 237 checks, 0 failures.
- a11y-axe: 0 violations.
- Not rerun: contrast-gradient.py, loop-wrap-realtime.py (strip code untouched), the VITE_SITE_URL second-server SEO run, per-width Gallery/Contact measurements (those files are unchanged; covered only by the suites above).

## Remaining limitations
- Tests block Google Fonts, so the wordmark was only seen in the Georgia fallback. With real Fraunces the letters are narrower and letter spacing will be tighter; check by eye once deployed and tune `fillOpacity` (0.20) if it looks too faint or too strong on a real screen.
- Not tested on real devices, Safari, Firefox or with real photographs. No `public/media` photographs or logo file are in the ZIP.
- Contact still has the paddy-stem drawing (approved, unchanged).
- Earlier owner-confirmation items still apply (social handles, address wording, product copy claims, domain for `VITE_SITE_URL`) and all Telugu still needs native-speaker proofreading. See the Checkpoint 11 section below.

## Consolidated summary, Milestones 1-15
- M1: foundation cleanup (Story section and unused 3D code removed, light mode only, verified company statistics kept).
- M2-M9: visual rebuild, catalogue, sections and enquiry flow (details in `docs/CHECKPOINT-10-and-earlier.md` and the Checkpoint 11 section below).
- M10: bilingual English/Telugu site with persisted language preference.
- M11: SEO metadata, canonical URLs, sitemap, robots.txt, legacy redirects, accessibility fixes, skip link, image fallbacks.
- M12: navbar active-state transitions and a seamless infinite scrolling strip.
- M13: enlarged product presentation and a more visible hero background pattern.
- M14: Gallery redesign (field-green exhibition band, editorial layout, separate mobile layout, paddy drawings removed, missing-image fallback panels).
- M15: premium footer with the oversized low-opacity MANANI wordmark.
- Constant throughout: six products in the official order (ZOOMBA, MANANI 666, RUDRAKSHA, CHOTA ZOOMBA, BHOOMI, AGODA), no "Coming Soon" text, unit tests and Playwright suites kept up to date.

---

# Manani Seeds - CHECKPOINT 14 (Milestone 14: gallery redesign)

Starting point: Checkpoint 13. No dependencies added. Milestone 15 not started.

## Design decisions
- Deep field-green (ink-950) "exhibition" band so photographs stand out; cream serif type, lime accents.
- Editorial spread: wide opening photograph, then offset pairs of different sizes with chapter text in the negative space. Phones have their own rhythm (edge-to-edge opener and grain shot, indented farmer and pack).
- Removed from the gallery: both paddy-stem drawings, furrow lines, wavy horizon edges, outlined roman numerals, shaped corners, chapter jump buttons and scroll parallax.
- Frames now have fixed ratios (object-cover; pack uses contain). The full-screen viewer still shows each photo whole. Farmer portrait is positioned at 50% 30%.
- Missing files show a framed "Photograph to be added" panel (new Telugu string).
- One entrance fade per photo and a slight hover zoom; no entrance motion with reduced motion.
- Photo list, order, captions, mappings and the viewer are unchanged.

## Modified files
- `src/components/sections/Gallery.tsx` (rewritten layout)
- `src/components/gallery/PlateFigure.tsx` (rewritten)
- `src/components/gallery/Ornaments.tsx` (removed unused Horizon; the rest is still used by Contact)
- `src/i18n/te.ts` (one string), `CHECKPOINT.md`

## Tests executed
- typecheck, lint, unit 28/28, build: pass.
- Gallery at 9 widths, EN+TE, with stand-in and with all-missing images: 6 figures, no horizontal overflow, no overlapping figures, all visible under reduced motion.
- Viewer by keyboard at 1280: opens, Escape closes, focus returns.
- bilingual-regression, 9 widths: EN 837, TE 990 checks, 0 failures.
- e2e-checkpoint11: 101, 0 failures. a11y-axe: 0 violations. e2e-checkpoint12 navigation half: 93, 0 failures.
- Not rerun: strip half of e2e-checkpoint12 and loop-wrap (strip code untouched).
- Screenshots reviewed: 1280 (stand-in images), 390 (missing images).

## Limitations
- No `public/media` photographs in the ZIP; check cropping once real ones are added.
- Contact still shows the same paddy-stem drawing and furrow lines (Contact was required to stay unchanged).
- Not tested on real devices, Safari, Firefox or with real web fonts. New Telugu string needs review. Earlier pending items still apply.

## Instructions for Milestone 15
1. Start from this ZIP: `npm ci && npm run typecheck && npm run lint && npm test && npm run build`.
2. Scope: oversized MANANI footer treatment (`src/components/ui/footer-section.tsx`).
3. Check the Contact-to-footer join; leave gallery, products, hero, navbar and strip unchanged.
4. Ask the owner whether the paddy drawing in Contact should also go.

---

# Manani Seeds - CHECKPOINT 13 (Milestone 13: product visual size + hero grid visibility)

Starting point: Checkpoint 12. No dependencies added. Milestone 14 not started.

## Changes
| File | Change |
|---|---|
| `src/components/product/ProductCard.tsx` | 4:5 stage; pack box now 88% x 93% of the stage (was 46% x 90% of a 4:3 area); softened field photo behind; tighter padding; name text-2xl |
| `src/index.css` | `.hero-grid`: leaf-700 lines (alpha 0.20, phones 0.17; was grey 0.11 / 0.08), 1px, z-index 2 so the corridor's cream wash no longer covers it |
| `CHECKPOINT.md` | this entry |

Pack box, before -> after (px): 320: 101x148 -> 214x282; 390: 128x187 -> 265x351; 768: 137x201 -> 283x374; 1024: 114x168 -> 240x317; 1280-1920: 154x225 -> 315x416. Cards are about 90-140px taller.
Product order, names, text, translations, routes and image mapping unchanged.

## Tests executed
- typecheck, lint (0 warnings), unit 28/28, build: pass.
- Card measurement at 9 widths, EN+TE: 6 cards, equal heights, no horizontal overflow.
- bilingual-regression at 9 widths: EN 837 checks, TE 990 checks, 0 failures.
- e2e-checkpoint11: 101 checks, 0 failures.
- e2e-checkpoint12: exceeds this machine's 300s command limit, so run in two halves. Navigation: 93 checks, 0 failures. Strip/overflow (LOOP_SECONDS=5): 144 checks, 1 failure (strip speed timing at 1024); an earlier partial full run flagged the same check at 1920. Rerun of 1024 and 1920: 22 checks, 0 failures. Treated as timing noise; strip component unchanged.
- loop-wrap-realtime: restart observed, no gaps. a11y-axe: 0 violations. contrast-gradient: 0 failing samples.
- Before/after screenshots reviewed (EN, 390 and 1280).

## Limitations
- The ZIP has no `public/media` photographs, so all visual checks used stand-in images. Check real pack PNGs: wide transparent margins inside a file will make that bag look smaller; trim them if so.
- CHOTA ZOOMBA and AGODA placeholders are now correspondingly large.
- Grid lines also pass faintly over the side photos in the hero on tablet/desktop.
- Not tested: real devices, Safari, Firefox, real web fonts. Earlier pending items still apply.

## Instructions for Milestone 14
1. Start from this ZIP: `npm ci && npm run typecheck && npm run lint && npm test && npm run build`.
2. Add the real `public/media` files and review the product cards.
3. Gallery redesign and footer work are the expected next scope; leave products, hero, navbar and strip alone unless asked.
4. Run browser suites per `tests/README.md`, one at a time.

---

# Manani Seeds - CHECKPOINT 12 (Milestone 12: navbar interaction + seamless infinite strip)

Starting point: Checkpoint 11 (the ZIP built in the previous milestone; owner confirmed it is the same one now integrated). Scope was strictly the navbar active state/transitions and the horizontal feature strip. Hero, Products, Gallery, Contact, Footer, product pages, logo, branding and all translation text were not touched. No dependencies were added.

**Status:** Milestone 12 code complete and tested (section 4). Everything listed under "pending" in the Checkpoint 11 section below (photographs, owner confirmations, Telugu review, real devices, domain/hosting) is unchanged and still pending.

## 1. Modified / added files
| File | Change |
|---|---|
| `src/components/ui/tubelight-navbar.tsx` | active-state redesign, scroll-spy and navigation logic (details below) |
| `src/components/ui/feature-marquee.tsx` | seamless loop, constant speed, accessible duplicates |
| `src/index.css` | marquee: duration variable, hover pause, list reset. Nothing else |
| `tests/e2e-checkpoint12.py` (new) | 237 checks for navbar and strip |
| `tests/loop-wrap-realtime.py` (new) | watches a real loop restart in real time |
| `tests/README.md`, `CHECKPOINT.md` | docs |

## 2. Navbar - what was wrong and what changed
**Problems found:** the active link had its own beige background/border/shadow AND an animated shared highlight with the same look, so on every switch the new item's static box appeared instantly while the animated one was still travelling (the "awkward" transition); beige on white looked muddy; the desktop capsule was another white layer on the white bar; the highlight was only protected from flickering for clicks (not for direct `/#gallery` links, Back/Forward, or arriving from a product page); on arrival from a product page the previous item showed for one frame.
**Changes:**
- One white pill (soft two-layer shadow, hairline ring) glides between items (spring: stiffness 380, damping 36 - settles with no overshoot). Active text is brand sky-700; hover is a faint neutral tint. The pill sits on a softly tinted capsule instead of a second white layer. Shape, brand colours, typography and layout are unchanged.
- Mobile menu: active row is a light sky tint with sky-800 text.
- `aria-current="true"` on the active link (desktop and mobile).
- Highlight changes in the same render as navigation (no one-frame flash).
- Every navigation to a section (click, address bar, Back/Forward, from a product page) holds the highlight on the chosen section until that section has actually arrived (target position or page bottom), with a 2.5 s safety release and an immediate release if the visitor scrolls by hand (wheel/touch). Scroll-spy updates at most once per animation frame.
- On product pages the **Products** link stays highlighted (small behaviour addition; easy to remove in `isLinkActive` if not wanted).
- Reduced motion: no pill glide (MotionConfig `reducedMotion="user"`, verified). Milestone 11 items kept: skip link, Escape closes the mobile menu and returns focus, focus rings.

## 3. Strip - what was wrong and what changed
**Cause of the gap (reproduced):** the track was 2 copies of 4 items. One copy is ~924px wide (822px on phones), so at 1280px and 1920px the track ended near 1020px and a blank area appeared; the loop itself was only correct on screens narrower than one copy.
**Changes:**
- 2 halves x 5 copies. One half is wider than any screen up to 4K and the animation moves by exactly one half (-50%), so the strip is always full and the restart is invisible (halves are identical).
- Constant speed (~38 px/s, close to the old speed): the duration is derived from the measured width (ResizeObserver) so speed is the same on every screen and in both languages. The movement itself is a pure CSS `linear infinite` animation; changing a running animation's duration keeps its position, so nothing jumps.
- Accessibility: only the first copy is exposed (real `<ul>`/`<li>`); the 9 repeats are `aria-hidden`. Reduced motion keeps the strip paused (static). Mouse hover pauses it.
- The existing floating-at-bottom behaviour, height, colours and labels are unchanged.

## 4. Tests actually executed (final build)
| Command | Result |
|---|---|
| `npm run typecheck`, `npm run lint`, `npm test`, `npm run build` | pass; 0 lint warnings; 28/28 unit tests; build clean |
| `python3 tests/e2e-checkpoint12.py` (run alone) | 237 checks, 0 failures |
| `python3 tests/loop-wrap-realtime.py` | real restart observed once at 1920 EN, 390 EN, 1280 TE; no gap in 240 samples |
| `W=<w> python3 tests/bilingual-regression.py en` and `te`, w = 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 (2 parallel) | 0 failures at every width, both languages |
| `python3 tests/e2e-checkpoint11.py` with a second build using `VITE_SITE_URL=https://test.invalid` | 101 checks, 0 failures (Milestone 11 behaviour intact: metadata, redirects, skip link, SEO files) |
| `python3 tests/a11y-axe.py` (Home, ZOOMBA, AGODA, 404; EN+TE; 1280 and 390) | 0 violations (includes colour contrast of the new blue-on-white active text) |
| `python3 tests/contrast-gradient.py` | 0 failing samples |

What the e2e-checkpoint12 suite covers: every nav click in EN and TE shows only the clicked item (never an intermediate one) and the page scrolls there; the pill glides one way without rebound, travels >100 px, ends exactly on the active link with no overshoot; scroll-spy for every section incl. page bottom; keyboard Tab/Enter with visible focus ring; product page -> Gallery; direct `/#why-us`; Back; reduced motion (no glide); mobile menu at 390 and 768; strip coverage at 1920, 1280, 1024, 768, 390, 320 (and TE, reduced motion) at many animation times incl. loop ends; item positions identical 1 ms either side of the restart; speed ~38 px/s; only first copy exposed to assistive tech; no horizontal overflow and no clipped nav labels at nine widths in both languages.

**Caveats:** all browser tests use stand-in images and blocked Google Fonts. Not tested: real phones/tablets (touch scrolling, momentum), real fonts, screen readers, scrolling over a long real-time period beyond the one observed restart (the full loop is ~2 minutes; the restart was observed by starting 8 s before it). Running several browser suites in parallel on a busy machine made timing-based checks flaky (highlight hold and speed measurements); run them one or two at a time. `vite preview` cannot run two instances at once from one project (command lock); use the commands in `tests/README.md` or any static SPA server for the second site.

## 5. Remaining issues / limitations
- Everything pending from Checkpoint 11 (below): photographs, owner-confirmation items, Telugu review, real-device testing, domain, hosting.
- Pill and strip behaviour was judged in headless Chromium only. Safari/Firefox not tested.
- Strip speed adapts to measured width; web-font loading can change the width once on first load (speed adjusts smoothly, position preserved).

## 6. Instructions for Milestone 13
1. Start from this ZIP: `npm ci`, then `npm run typecheck && npm run lint && npm test && npm run build`.
2. Do not touch the navbar or strip unless the milestone says so; their tests are `tests/e2e-checkpoint12.py` and `tests/loop-wrap-realtime.py`.
3. Run the browser suites one or two at a time (`tests/README.md`).
4. Open items in the Checkpoint 11 section below still apply (owner confirmations, assets, Telugu review).

---

# CHECKPOINT 11 baseline (kept for reference; unchanged by Milestone 12)

Starting point: Checkpoint 10 ZIP (authoritative). Full earlier history: `docs/CHECKPOINT-10-and-earlier.md`.
This ZIP is self-contained. It does NOT contain the real photographs, the logo file, the master repository, or any deployment.

**Status:** code work complete. Real-world verification (photos, Telugu proofreading, devices, WhatsApp/email apps, domain, hosting) is pending and listed below.

## 1. What was inspected
All of `src/` (app shell, i18n, data, enquiry logic, pages, sections, components, hooks), `index.html`, CSS, Vite/TS/oxlint config, the Checkpoint 10 documents and the existing Playwright regression.

## 2. Preserved (verified by unit tests where marked U)
Catalogue exactly ZOOMBA, MANANI 666, RUDRAKSHA, CHOTA ZOOMBA, BHOOMI, AGODA - Maize Seeds (U); no Coming Soon text anywhere in src/index.html (U); all specs still unconfirmed placeholders (U); stats 50,000+ / 12,500+ / 98% / 6+ and tagline (U); team line "Decades of combined agronomic experience" kept separate from the 6+ years (U); phone +91 9010566100, WhatsApp 919010566100, email mananiseeds@gmail.com (U); English default, language persistence, Telugu, redirects (regression). Logo, translations and visual design untouched (one Telugu string added, see 7).

## 3. Changes and why
| Change | Why |
|---|---|
| `useCountUp` rewritten | removed the only lint warning; fixed counters sticking at 0 under React StrictMode (dev) |
| `MediaFrame`: placeholder if an image fails to load; navbar logo loads eagerly; `decoding=async` | missing files no longer show browser broken-image icons |
| `src/lib/seo.ts` (`usePageMeta`) | per-page title, description, og/twitter tags (EN/TE); product pages previously kept the home description; 404 is `noindex`; Organization JSON-LD built only from site config (name, slogan, phone, email - no address, no social links) |
| `siteConfig.url` now from `VITE_SITE_URL`, empty by default | the placeholder example.com domain is gone; nothing invents a domain |
| `vite-seo-plugin.ts` | emits `robots.txt` always; `sitemap.xml` + absolute `og:image` only when `VITE_SITE_URL` is set. Canonical is NOT in `index.html` (it would point every product page at home); it is set per page at runtime |
| Fonts as `<link>` + preconnect instead of CSS `@import`; Inter 800 dropped (unused) | removes a render-blocking chain. Fonts are still Google-hosted (see 8) |
| Product page lazy-loaded; React and motion in separate chunks | no chunk-size warning; largest JS file 257 kB |
| Skip link, `main#main-content` on every page | keyboard accessibility (Telugu string added) |
| Escape closes mobile menu and returns focus | keyboard accessibility |
| Hash scrolling honours reduced motion; malformed `#...` no longer risks an exception | robustness |
| Breadcrumb separators moved inside `<li>`; footer column titles `h3`->`h2` | invalid list markup / heading order (axe) |
| Language buttons named "EN - English" | accessible name must contain visible text (axe) |
| Product addresses case-insensitive; `/products` redirects to `/#products` | previously `/products/ZOOMBA` fell through to the catalogue and `/products` was a 404 |
| Gallery heading grid: no column gap below `sm` | 12 columns x 32px gap = 352px overflowed 320px screens |
| Contact phone number no longer ellipsis-truncated (smaller text below 400px) | number was cut off at 320px |
| WhatsApp green buttons/chip: dark text instead of white | white on #25D366 measured 1.98:1; the green itself is unchanged |
| Contact panel gradient starts darker (sky-800), eyebrow pill darker, small label 85% white | measured contrast of white text was as low as ~2.4:1 |
| Removed `FloatingWhatsApp.tsx`, `react.svg`, `vite.svg`, unused `media.ts` entries | verified unreferenced. `src/assets/hero.png` kept (may be genuine) |
| `noUnusedLocals/Parameters` enabled; `lint`, `typecheck`, `test` scripts; `engines: node >= 22.18`; `.env.example`; `.gitignore` | hygiene |
| `npm audit fix` (lockfile only) | vite 8.3.0->8.4.2, react-router 7.18.4->7.18.7, source-map-js 1.2.1->1.3.0, postcss 8.5.28->8.5.34. Fixed the 4 high findings (dev-server/file-serving and Windows argument issues in vite, a react-router advisory, source-map-js). Now 0 vulnerabilities. package.json ranges unchanged |
| `<noscript>` message with phone/email | page was blank without JavaScript |

## 4. Tests actually executed (final build, this session)
| Command | Result |
|---|---|
| `rm -rf node_modules && npm ci` ; `npm audit` | 0 vulnerabilities |
| `npm run typecheck` ; `npm run build` | pass, no warnings |
| `npx oxlint src` | 0 warnings, 0 errors |
| `npm test` | 28 tests, 28 pass |
| `W=<w> python3 tests/bilingual-regression.py en|te`, w = 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 | 0 failures at every width in both languages (EN 92-97 checks, TE 109-114 per width). Under 3-4 parallel runs two checks flaked once each (lightbox Escape timing; redirect wait) and passed when rerun alone; 4 runs that timed out in the parallel batch were rerun alone and passed |
| `tests/e2e-checkpoint11.py` with a second build using `VITE_SITE_URL=https://test.invalid` (a reserved test domain, not the company's) | 101 checks, 0 failures: per-page metadata EN/TE, redirects, 404 noindex, skip link, Escape on menu, missing-image fallback, reduced motion, stat counters, canonical/og:url/og:image/sitemap/robots with a URL, and none of them without |
| `tests/a11y-axe.py` (Home, ZOOMBA, AGODA, 404; EN+TE; 1280 and 390) | 0 violations after fixes. Before: color-contrast, label-content-name-mismatch, heading-order |
| `tests/contrast-gradient.py` (Home, ZOOMBA; EN+TE; 1280 and 390; 95th-percentile background) | 0 failing text samples after fixes |

**All browser tests used stand-in images and blocked Google Fonts.** They prove layout and logic, not the look of real photographs, real fonts, Telugu glyph rendering, or any physical device.
Not performed: real phone/tablet testing, real WhatsApp/email app hand-off, Telugu proofreading, Lighthouse/real-network performance, screen-reader testing, contrast checks on the real photographs, pages other than those listed for axe/contrast.

## 5. Known limitations
- SPA: non-JavaScript crawlers see only generic tags; per-page canonical/titles need JS. Prerendering is optional later work. Host must serve `index.html` for all routes.
- Very long enquiry messages (esp. Telugu, ~9 characters per character when URL-encoded) can exceed what some apps accept in a link; the form's copy-text fallback exists.
- Google Fonts are loaded from Google's servers (privacy/offline); self-hosting needs network access this pass did not have.
- Contrast was measured on home and ZOOMBA pages only; other white-on-gradient text elsewhere is unmeasured.
- 320px is an edge case: passes the regression; the marquee strip intentionally extends off-screen.
- Vite dev/preview server advisories are fixed in the lockfile, but only the lockfile pins this: use `npm ci`.

## 6. OWNER-CONFIRMATION ITEMS (nothing below was changed or approved by me)
1. **Social links** in `src/data/site.ts` (YouTube, Facebook, Instagram handles): no source in this ZIP confirms them. Confirm or remove. They are rendered as links in the footer (`footer-section.tsx`).
2. **Address "Manani Seeds headquarters, Medchal, Hyderabad, Telangana"** (site.ts / contact section): inherited from earlier checkpoints, unconfirmed. No full postal address exists in the project, and none was added.
3. **Product copy** (`src/data/products.ts` taglines/descriptions/features): wording such as "flagship", "established variety", "trusted across growing regions", "backed by quality checks", "developed for regional adaptability" is a claim about the product. Confirm each against the real product or reword. All spec rows remain placeholders.
4. **Company domain** for `VITE_SITE_URL`.
5. Stats are recorded as owner-confirmed in Checkpoint 10 and were not touched.

## 7. Telugu - needs a native speaker
All Telugu in `src/i18n/te.ts` needs proofreading, including every item flagged in `docs/CHECKPOINT-10-and-earlier.md`. New in Checkpoint 11: `"Skip to main content"` -> "ప్రధాన కంటెంట్‌కు వెళ్లండి" (marked in the file). Note `"are required."` intentionally translates to a single space (the Telugu sentence before the star already says it). The `<noscript>` text is English only. Product-name and brand letters stay English (unit-tested).

## 8. ASSETS YOU MUST ADD (paths relative to `public/`; mapped in `src/data/media.ts`)
None are in this ZIP. Until added, placeholders show (a failed image load also falls back to the placeholder).
- [ ] `media/logo/manani-seeds-logo.png` (also used for og:image)
- [ ] `media/hero/corridor/corridor-1.jpg` ... `corridor-6.jpg` (hero image corridor, desktop)
- [ ] `media/farmers/farmer-1.jpeg`, `farmer-2.jpeg` (About, Why Us, Gallery); `media/farmers/farmer-couple.png` (mobile hero sticker, referenced directly in `Hero.tsx`)
- [ ] ZOOMBA: `media/products/zoomba/pack.png`, `field.jpg`, `grain.jpg`
- [ ] MANANI 666: `media/products/manani-666/pack.png`, `field.jpg`, `grain.jpg`
- [ ] RUDRAKSHA: `media/products/rudhraksha/pack.png`, `field.jpg`, `grain.jpg` (folder is spelled `rudhraksha` in media.ts; rename folder or path consistently)
- [ ] CHOTA ZOOMBA: `media/products/chota-zoomba/pack.png`, `field.jpg`, `grain.jpg` (currently `placeholder()` entries: switch to `asset()` when added)
- [ ] BHOOMI: `media/products/bhoomi/pack.png`, `field.jpg`; grain currently points to `media/ai/bhoomi-grain-closeup.jpg` as a placeholder - supply a real grain photo and switch to `asset()`
- [ ] AGODA: `media/products/agoda/pack.png`, `grain.jpg` (placeholders); field uses `media/products/maize/field.jpg`
- [ ] Gallery images come from `src/data/gallery.ts` (reuses the above); check each caption/alt against the real photo
- [ ] After adding: set/keep `real: true` via `asset()`, confirm alt text, check each at phone width, replace stand-in assumptions
- [ ] Optional: self-host fonts; real favicon if desired
Do not use AI-generated packaging or unrelated stock images.

## 9. Integrating Checkpoint 11 into the master repository (VS Code)
1. Commit or back up your master repo first; work on a new branch (`git switch -c checkpoint-11`).
2. Unzip this ZIP to a separate folder. Compare it to your repo (VS Code: select two folders -> Compare Selected, or `git diff --no-index`).
3. Copy over everything except `public/media/`, which holds your real files: `src/`, `tests/`, `docs/`, `index.html`, `vite.config.ts`, `vite-seo-plugin.ts`, `package.json`, `package-lock.json`, `tsconfig*.json`, `.env.example`, `.gitignore`, `README.md`, `CHECKPOINT.md`, and the other root `.md` files. Do not delete real assets in your repo that this ZIP lacks. Note `FloatingWhatsApp.tsx` and `src/assets/react.svg`/`vite.svg` were removed here.
4. Add the real files from section 8 under `public/media/` and switch any remaining `placeholder()` entries to `asset()` in `src/data/media.ts`.
5. `npm ci` (Node >= 22.18), then `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`.
6. Run the browser tests against the build WITH your real photographs (`tests/README.md`), without the stand-in-image routes if you want real images (remove the `ctx.route(... /media/ ...)` lines), and look at every page yourself at phone width.
7. Test on a real phone: WhatsApp and email buttons, form submission, Telugu text, language persistence.
8. Have a native Telugu speaker review `te.ts`; resolve section 6.
9. Launch tasks (not done here): choose host with SPA fallback to `index.html`; set `VITE_SITE_URL` to the real domain and rebuild; verify `/sitemap.xml`, `/robots.txt`, canonical and social previews on the live site; submit sitemap to search consoles.

## 10. Is this ready to launch?
No. Code-level work is done; photographs, owner confirmations, Telugu review, real-device testing and hosting remain.
