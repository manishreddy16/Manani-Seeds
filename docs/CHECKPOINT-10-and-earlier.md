# CHECKPOINT 10, pass 4 — Final verification and fixes (Milestone 10 complete, pending native-speaker review)

Handoff check: the received ZIP (pass 3) already had every section translated. Re-verified: static scan (every `t("...")` key exists in `te.ts`), runtime sweep of Telugu pages (home, six products, 404, titles, meta, alts, aria-labels: only brand names, the "English" switcher label and the `you@example.com` placeholder remain Latin). Catalogue order unchanged: ZOOMBA, MANANI 666, RUDRAKSHA, CHOTA ZOOMBA, BHOOMI, AGODA. No Coming Soon text.

## Changes in pass 4
- `src/i18n/te.ts`: "All rights reserved." now "సర్వ హక్కులు రక్షితం." (was colloquial).
- `Contact.tsx`: phone number was truncated ("+91 90105 661…") at exactly 1024px in both languages; font is `lg:text-[0.9rem] xl:text-base`. Fits at all widths 360px and up. Still truncates at 320px (below the tested range).
- `ProductDetailPage.tsx`: CTA row has `sm:flex-wrap`; the Telugu "View all products" button overflowed the viewport by 5px at 1024px.
- `tubelight-navbar.tsx`: links use `xl:whitespace-nowrap`. (An unconditional nowrap pushed the navbar WhatsApp button past the viewport at 1024px in Telugu, so it is xl-only.) At 1024-1279px Telugu "మా గురించి" and "మేమే ఎందుకు" may still wrap to two lines inside the pill; cosmetic, not clipped.

## Tests (production build, `tests/bilingual-regression.py`, Playwright, stand-in images served at test time only)
- 1608 checks, 0 failures: EN and TE at 360, 390, 430, 768, 1024, 1280, 1440, 1920. Home, six product pages loaded directly, mobile menu, switcher and persistence (reload and navigation), gallery and lightbox (open, next, Escape, Telugu labels), form validation, WhatsApp and mailto generation (language and content), footer, old-route redirects, 404, page-level overflow and text clipping, broken images, internal links, 4xx, console and page errors.
- `npm run build` passes (existing chunk-size warning). `npx oxlint src`: 0 errors, 1 existing warning (`useCountUp.ts`).
- Run it: `npm run build`, `npx vite preview --port 4173`, then `W=1024 python3 tests/bilingual-regression.py en,te` (Playwright for Python). Run EN and TE separately, one language takes roughly 4 minutes.

## Manual inspection (by eye)
Telugu screenshots: About, Why Us, Gallery, Contact (390), Why Us, Contact (1280), hero and footer (390), product page (1024). Sandbox had no real Telugu web font, so glyph shapes are fallback.

## Not tested
Real devices, real Telugu/Fraunces/Inter fonts, WhatsApp or mail apps opening, genuine product photos (stand-ins used), screen readers, 320px width.

## Native-speaker review needed
"మేమే ఎందుకు" (Why Us nav), "మొలక శాతంపై భరోసా" (Germination Confidence), "దశాబ్దాల ఉమ్మడి వ్యవసాయ శాస్త్ర అనుభవం" (English claim conflicts with verified 6+ years: owner decision), "సర్వ హక్కులు రక్షితం", per-product Telugu panels, tagline wording. Search engines see English by default (language is client-side).

## Milestone 11 handoff (not started)
Genuine image verification (duplicate pack/field/grain binaries, CHOTA ZOOMBA and AGODA photos), CHOTA ZOOMBA crop and specs, RUDRAKSHA spelling vs printed pack, server-side redirects and per-language metadata, `siteConfig.url`, fonts (self-host, verify Telugu rendering), real-device and final QA, master-repo integration, launch readiness.

---

# CHECKPOINT 10, pass 3 — Bilingual website implemented (supersedes pass 1 and 2 notes below)

Status: Milestone 10 implementation complete and checked by automated tests in both languages. Native-speaker proofreading and real-device checks are still open.

Lineup unchanged: ZOOMBA, MANANI 666, RUDRAKSHA, CHOTA ZOOMBA, BHOOMI, AGODA – Maize Seeds. Routes and redirects unchanged.

## Architecture
`src/i18n/index.ts` (`useT`, `setLang`, `translateAlt`, meta tags, localStorage `manani-lang`, default English) and `src/i18n/te.ts` (key = exact English string; missing key shows English). To add text: wrap in `t()` and add the key. Changing English copy requires changing its key.

## Translated
Everything user-facing: navbar, hero, marquee, stats, About, products, Why Us, Gallery and lightbox, Contact, enquiry form and messages, product pages, footer, 404, titles, meta/social descriptions, accessibility labels. Brand and product names stay in Latin script; roman chapter numerals unchanged. English wording unchanged (Telugu mode hides the duplicate second tagline).

## Automated tests
- 3236 checks, 0 failures: EN and TE at 360, 390, 430, 768, 1024, 1280, 1440, 1920: home, six products, old redirects, 404, mobile menu, persistence, gallery next/Escape, form validation, WhatsApp/mailto links, overflow/clipping, broken images, product links, page errors.
- Telugu sweep of visible text, labels, alts, titles and description: only roman numerals in Latin script apart from brand names.
- TE to EN restores title, description and page text; phone copy feedback works.
- Build passes (existing chunk-size warning); `npx oxlint src` 0 errors, 1 existing warning.

## Manual checks
Screenshots of Telugu About, Why Us, Gallery, Contact (390) and Why Us, Contact (1280). Other sections and widths were not reviewed by eye.

## Not tested
Real Android/iOS/Windows devices, hosted Telugu web font rendering (verify), opening WhatsApp/mail apps, genuine product images (stand-ins used).

## Native-speaker confirmation needed
- All product claims and company copy, especially "Germination Confidence" (మొలక శాతంపై భరోసా), "Decades of combined agronomic experience" (దశాబ్దాల ఉమ్మడి వ్యవసాయ శాస్త్ర అనుభవం), "All rights reserved" (అన్ని హక్కులూ మావే).
- Tagline now follows the existing `teluguTagline` wording.
- MANANI is kept in Latin script; confirm the older per-product Telugu panels read well.

## Remaining
Search engines see English by default (language is client-side). Milestone 11 not started.

---

# CHECKPOINT 10, pass 2 (Milestone 10 still NOT complete; supersedes the translated lists below)

## Done in this pass
- All six product pages: copy, features, specs, breadcrumbs, switcher, related tiles, buttons, page titles, image descriptions (`translateAlt` in `src/i18n/index.ts`).
- Enquiry form: labels, placeholders, options, validation, status messages, copy feedback, WhatsApp and email text (builders in `lib/enquiry.ts` take `t`; default English).
- Home page title. Brand and product names kept in Latin script, including in the older per-product Telugu panels.

## Remaining
Marquee, stats, About, Why Us / Agricultural Expertise, Gallery and lightbox, Contact section headings and contact panel, footer, not-found page, meta description, any remaining labels in those areas. Then a full missing-string sweep and all-width layout tests.

## Tests
Build passes; `npx oxlint src` 0 errors, 1 existing warning. EN and TE at 360 and 1280: six product routes (no overflow; no untranslated Latin words in Telugu `main`, apart from brand names), form validation, product selection, WhatsApp and mailto links. Stand-in images; links intercepted, apps not opened. Native-speaker review and real-device/font check outstanding.

---

# CHECKPOINT 10 — Bilingual site (PARTIAL, Milestone 10 NOT complete)

## Architecture
- `src/i18n/index.ts`: `useT()` returns `{ lang, t }`; `setLang()`; choice saved in localStorage `manani-lang`; default English; sets `<html lang>`.
- `src/i18n/te.ts`: Telugu dictionary keyed by the exact English string. English lives in the components/data; a missing key shows English.
- To translate: wrap the string in `t("...")`, add the same key to `te.ts`. If English copy changes, update the key.
- `components/ui/LanguageSwitcher.tsx`: in the navbar from 768px, in the mobile menu below.
- Navbar: logo left, links right at all desktop widths; WhatsApp is icon-only at 1024-1279px.

## Translated
Navbar, mobile menu, hero, homepage product heading, product card and related-tile crop, description and pack label.

## NOT translated yet
Marquee, stats, About, Why Us / Agricultural Expertise, Gallery and lightbox, Contact, enquiry form, validation, WhatsApp/email text, copy feedback, footer, product detail page body, specs, features, breadcrumbs, "View details", carousel and image accessibility labels, not-found page, page titles and meta.

## Tests
Build passes; `npx oxlint src` 0 errors, 1 existing warning. EN and TE at 360, 390, 430, 768, 1024, 1280, 1440, 1920: default English, switching, persistence after refresh and on a direct product URL, no page overflow or navbar overlap, no page errors. Stand-in images. Not done: visual review of Telugu wrapping, real fonts/devices, native-speaker review.

## Milestone 11 (after M10 is finished)
Genuine image verification and the Checkpoint 09 open items.

---

# CHECKPOINT 09 — Six-product catalogue (code complete; real-image check outstanding)

## Official lineup (array order in `src/data/products.ts` is the display order)
| # | Name | Route | Crop | Pack | Field | Grain |
|---|---|---|---|---|---|---|
| 1 | ZOOMBA | /products/zoomba | Paddy | zoomba/pack.png | zoomba/field.jpg | zoomba/grain.jpg |
| 2 | MANANI 666 | /products/manani-666 | Paddy | manani-666/pack.png | manani-666/field.jpg | manani-666/grain.jpg |
| 3 | RUDRAKSHA | /products/rudraksha | Paddy | rudhraksha/pack.png | rudhraksha/field.jpg | rudhraksha/grain.jpg |
| 4 | CHOTA ZOOMBA | /products/chota-zoomba | to be confirmed | missing | missing | missing |
| 5 | BHOOMI | /products/bhoomi | Paddy | bhoomi/pack.png | bhoomi/field.jpg | missing |
| 6 | AGODA – Maize Seeds | /products/agoda | Maize | missing | maize/field.jpg (general maize photo) | missing |

Image paths are under `public/media/products/`.

## Changes
- Removed: the MAIZE "coming soon" entry, the `status` field, every Coming Soon badge/label/blur/CTA, and the "To be announced" spec state.
- RUDHRAKSHA renamed to RUDRAKSHA (asset folder keeps the old spelling so files resolve). `/products/rudhraksha` and `/products/maize` redirect (client side).
- Copy: RUDRAKSHA "rounds out" became "is part of". CHOTA ZOOMBA and AGODA have neutral one-line copy for owner approval, no features, no Telugu; specs "To be confirmed".
- Layout: home grid 2 columns (tablet) / 3 (desktop); related tiles 2 / 3 / 5 per row, last row centred; fixed last carousel dot not activating on wider phones.
- Files: data/{products,media,gallery}.ts, lib/{enquiry,productSpecs}.ts, product/{ProductCard,ProductSpecs,ProductSwitcher,RelatedProductCard}.tsx, sections/Products.tsx, contact/EnquiryForm.tsx, ui/{MediaFrame,footer-section}.tsx, pages/ProductDetailPage.tsx, index.html, docs. No dependencies or `public/` files changed.

## Tests
- `npm run build` passes (chunk-size warning about 500 kB, also present on Checkpoint 08).
- `npx oxlint src`: 0 errors, 1 existing warning (`useCountUp.ts`). Plain `npm run lint` also scans `node_modules` and reports thousands of third-party findings.
- 1306 Playwright checks, 0 failed, at 360, 390, 600, 768, 1024, 1280, 1920 wide, using STAND-IN images: order, routes, switcher, related links, footer, enquiry options, redirects, no "coming soon" text, overflow, broken images, 4xx, console errors.
- NOT tested: genuine images (none are in the ZIP), real fonts, real devices.

## Outstanding for owner / Milestone 10-11
- Supply CHOTA ZOOMBA and AGODA photos in `products/<slug>/`, then change `placeholder(` to `asset(` in `media.ts`.
- Confirm the RUDRAKSHA spelling matches the printed pack.
- Existing packs (and paddy field/grain files) have identical byte sizes. Compare in the master project: `sha256sum public/media/products/*/*`. If identical, some products may show another product's bag.
- `maize/pack.png` and `maize/grain.jpg` are unused until identified. Check `maize/field.jpg` shows maize.
- Confirm CHOTA ZOOMBA's crop, all specs and features.
- M10: Telugu copy needed for CHOTA ZOOMBA and AGODA; review existing Telugu.
- M11: server-side redirects, `siteConfig.url`, test with real assets.

---

# CHECKPOINT 08 — Premium Enquiry & Contact Experience (complete)

Cumulative. Builds on Milestones 01-07; nothing was rebuilt. Changed: the Contact
section (rewritten), the footer "Connect" column, and new enquiry code. `src/data/*`
(site, products, media, gallery), `public/`, `package.json`, `package-lock.json`, the
Gallery, stats, product pages and `Home.tsx` are unchanged (verified with `diff -r`
against Checkpoint 06 plus the Milestone 07 changes). No dependencies added. Light
mode only. No backend, database, login or payment. Milestone 09 not begun.

# MILESTONE 08 — what was done

## Contact section (`src/components/sections/Contact.tsx`, rewritten)
- Two layered panels: a brand-gradient (sky to leaf) contact panel with the existing
  headline and "Let's grow together.", and a cream "paper" enquiry card that overlaps
  it on `lg`+ with a lime offset sheet behind it. Phones and tablets stack the panels
  (details first, then form); `lg` overlaps them. Furrow lines, glows and a paddy
  sprig (lg only) reuse the Gallery ornaments.
- Contact rows: a large white "Chat on WhatsApp" tile (opens `wa.me` with the existing
  `siteConfig.whatsapp.defaultMessage`), Call (`tel:`), Email (`mailto:`), each with a
  44px copy button for phone and email (says "copied" visibly and to screen readers),
  and the address. Every value comes from `siteConfig`; nothing was invented.

## Enquiry form (`src/components/contact/EnquiryForm.tsx`, `CopyButton.tsx`)
- Fields: enquiry type (radio chips: General, Product, Dealership / distribution,
  Something else), product of interest (native select; shown only for Product and
  Dealership, animated in/out, includes "Not sure yet" and MAIZE marked coming soon),
  name, mobile, optional email, message (optional, 1000-character counter).
- Required: name (2-80 chars) and mobile only. "Something else" additionally needs a
  message. Email, product and message are otherwise optional.
- Mobile validation accepts 98765 43210, 098765-43210, +91 98765 43210, 919876543210
  and international numbers written with "+" (8-15 digits); shows a normalised form
  (`+91 98765 43210`) in the message. Email is only checked if filled in.
- Errors appear after a field is left or on submit, clear as the user fixes them,
  are linked with `aria-describedby`/`aria-invalid`, focus moves to the first invalid
  field, and a `role="alert"` summary counts them. `noValidate` is set so the messages
  are ours, not the browser's.

## Submission behaviour (honest by design)
- "Open in WhatsApp" (also Enter in a field) opens `https://wa.me/<number>?text=…` in a
  new tab (`noopener`). "Open email draft" opens `mailto:<email>?subject=…&body=…`
  (CRLF line breaks, URL-encoded). Both only run after validation passes.
- A grey-lime note above the buttons says the form sends nothing by itself. After
  clicking, a status panel says WhatsApp / the email app "should now be opening", that
  the visitor must press send there, and "Nothing has been sent from this website yet".
  It offers "Did not open? Try again", the full prepared text, and a Copy button (for
  people without a mail app). Editing a field clears the panel.
- Message layout lives in `src/lib/enquiry.ts` (pure functions, no network).
  WhatsApp uses `*bold*` labels; the email subject is e.g. "Product enquiry - ZOOMBA -
  Ravi Kumar"; only fields the visitor filled in appear.

## Footer (`ui/footer-section.tsx`)
Connect column: shared `.btn .btn-whatsapp` replaces the one-off gradient pill; phone,
email and address share one icon-row style (36px+ tap rows); social buttons 44px;
`rel="noopener noreferrer"`. Other columns untouched.

## Accessibility
Every control has a real `<label>`; radio group is a `fieldset`/`legend` with native
arrow-key behaviour; visible focus (sky border + 4px ring on inputs, outline on chips
and buttons); inputs are 16px (no iOS zoom) and 48px tall; buttons 48px; autocomplete,
`inputMode` and `type` set for name/tel/email; status and errors announced; animations
respect reduced motion (global rule and `MotionConfig`).

# Tests (throwaway copy with generated stand-in images; never shipped)
- `npm run build` passes; `npx oxlint src`: only the pre-existing `useCountUp.ts` warning.
- Unit (45 checks, in the browser against `src/lib/enquiry.ts`): 6 accepted Indian
  spellings, international, 10 rejected numbers, name/email/message rules, WhatsApp URL
  host/path/number and text round-trip (special characters `& % " #` and line breaks),
  mailto address/subject/CRLF body, optional lines omitted, product dropped for
  general, no foreign contact details. All pass.
- End-to-end, desktop 1280x900 and iPhone 13 emulation (68 checks, all pass): invalid
  submit opens nothing, shows errors, focuses the first invalid field and the alert;
  errors clear live; product select appears/disappears with correct options; WhatsApp
  and mailto links are generated exactly once with correct contents; the status panel
  is honest; clipboard copy works; editing clears the panel; "Something else" needs a
  message; arrow keys move the radio selection; all controls >= 44px; contact links
  contain only the verified number/email; copy buttons; no horizontal overflow; no page
  errors; labels for all fields; focus ring present.
- Screenshots reviewed at 360, 390, 768, 1024, 1280 and 1920 (contact and footer): no
  horizontal overflow at any width.

# Limitations / known issues
- Nothing can confirm that the visitor actually pressed send in WhatsApp or the email
  app; by design there is no server, so there is no delivery record. Enquiries depend on
  the visitor completing the send.
- `mailto:` needs a configured mail app; on devices without one, nothing opens (the
  status panel shows the text to copy and the address is visible and copyable). Very
  long messages could be truncated by some mail apps (message is capped at 1000 chars).
- Real mail/WhatsApp apps were not launched in the sandbox: URLs and click behaviour
  were verified by intercepting the link click, not by seeing the apps open.
- At 360px wide and below the email address in the contact tile wraps onto two lines.
- Real fonts (Fraunces/Inter) and real devices (iOS Safari, Android) not tested;
  screen reader pass not done. The `wa.me` default message and product names come from
  existing data and were not re-verified by the owner.
- Product pages still use their own WhatsApp CTA; they do not pre-fill this form.
- Carried over: placeholder product specs, example.com site URL, duplicate binaries,
  Google Fonts `@import`, no srcset/WebP, `background-attachment: fixed`, a11y items
  (skip link, menu Escape/focus), unused leftovers, `useCountUp` warning, plus the
  Milestone 07 items (real-photo crop check, no company-activity photos).

## Files
Added: `src/lib/enquiry.ts`, `src/components/contact/EnquiryForm.tsx`,
`src/components/contact/CopyButton.tsx`.
Modified: `src/components/sections/Contact.tsx` (rewritten),
`src/components/ui/footer-section.tsx`, `CHECKPOINT.md`, `PROJECT_OVERVIEW.md`.
Added/deleted otherwise: none. The Gallery ornaments are imported by Contact.

## Exact next milestone — Milestone 09 (not started; await owner instruction)
The owner has not defined Milestone 09. The standing proposal is the final QA pass:
fonts (self-host or `preconnect`), image sizes/WebP/`srcset`, `background-attachment`,
accessibility sweep (skip link, mobile-menu Escape/focus, contrast), `.btn*`
consolidation, real-photo crop review, real device tests of the enquiry links, and
optionally product pages pre-filling the enquiry form. Do not begin it without instruction.
Verify with `npm ci && npm run build && npx oxlint src`; end with
`Manani-Seeds-Checkpoint-09.zip`.

---

# CHECKPOINT 07 — Premium Artistic Gallery (complete; superseded by 08 above)

Cumulative. Builds on Milestones 01-06; only the Gallery section was redesigned.
Verified against Checkpoint 06 with `diff -r`: the only differences are
`Gallery.tsx`, `index.css` (gallery rules removed), the deleted
`ui/scroll-velocity.tsx`, the new `components/gallery/*`, the new
`src/data/gallery.ts`, and the docs. `media.ts`, `products.ts`, `site.ts` (stats),
`public/`, `package.json` and `package-lock.json` are unchanged. No dependencies
added. Light mode only. Milestone 08 not begun.

# MILESTONE 07 — what was done

## Concept: "Life in the field, in every frame" as three chapters
Replaces the two auto-scrolling card rows / mobile grid with an editorial,
curated walk: I The fields, II The farmers, III The grain & the seed, then a
closing line (the existing tagline) and an "Explore our seeds" link to `/#products`.
- Every photograph renders at its NATURAL proportions (`h-auto`, no fixed crop box),
  so nothing real is cropped whatever the true file ratio is. Shapes only round
  outer corners: "leaf" (two opposite corners rounded hard), "soft", and an arch
  panel for the transparent pack cut-out (`object-contain`, never cropped).
- 12-column asymmetric compositions with deliberate overlaps and matted borders.
  Phones: staggered single column, NO overlap (an overlap hid the captions).
  Tablet (sm): wider spans, plates overlap. Laptop (lg): full editorial layout.
  Large (2xl): container widens to 1720px, bigger type.
- Typography: Fraunces display (italic accent in the heading), small-caps chapter
  labels, outlined roman numerals behind chapter titles, numbered italic captions.
- Decoration: faint furrow-line contours at the top, hand-drawn paddy sprig (intro
  and closing), wave "horizon" edges top and bottom, soft lime/sky glows. Palette,
  logo and fonts unchanged.
- Motion: plates fade/rise once on scroll, gentle scroll drift (parallax, 14-30px),
  slow image zoom on hover. Everything respects reduced motion (`MotionConfig` plus
  `useReducedMotion`).
- Section intro: chapter index buttons smooth-scroll to each chapter.

## Lightbox (`components/gallery/Lightbox.tsx`)
Full-screen, light paper-toned (no dark overlay), rendered in a portal.
Esc closes; Left/Right navigate (wraps); Home/End jump; Tab is trapped; a labelled
Close button; thumbnails (sm+) or arrows + progress dots (phones); touch swipe;
neighbours preloaded; page scroll locked without a scrollbar jump; focus returns
to the plate that opened it; caption and counter ("03 / 06"); the pack view links
to `/products/zoomba`. Image always shown whole (`object-contain`).

## Photographs used (6, all existing and `real: true`)
| # | Plate | File |
|---|---|---|
| 01 | Paddy fields | `products/zoomba/field.jpg` |
| 02 | Maize | `products/maize/field.jpg` |
| 03 | In the crop (portrait) | `farmers/farmer-2.jpeg` |
| 04 | In the paddy | `farmers/farmer-1.jpeg` |
| 05 | Paddy grain | `products/zoomba/grain.jpg` |
| 06 | ZOOMBA pack | `products/zoomba/pack.png` |
Captions only restate the existing alt text; no events, places, people, quotes or
achievements were invented. The list lives in `src/data/gallery.ts`; entries whose
asset is not `real` are dropped automatically, and a missing file shows a soft
placeholder instead of a broken icon.

## Deliberately NOT used (decisions for the owner)
- `hero/corridor/corridor-1..6.jpg`: six files of identical size (65,281 bytes)
  and the folder README calls them demo illustrations; they would look repeated.
  (The old gallery used three of them.)
- Other paddy `field.jpg` (3 more at 639,710 bytes), `grain.jpg` (2 more at 647,800)
  and `pack.png` (4 more at 153,718): same sizes, probably copies, so only one of each.
  If the owner supplies distinct originals, add them in `gallery.ts`.
- `farmer-couple.png`: a hero cut-out "sticker", not a gallery photograph.
- `hero.mp4` (41 MB, content unknown).
- MAIZE grain (held back since Milestone 03).

## Unavailable real-image assets (gaps against the brief)
- COMPANY ACTIVITIES: no genuine photo exists (no events, team, warehouse, field days).
  The brief's "company activities" theme is therefore not shown; nothing was invented.
- Distinct photos per product, BHOOMI grain and verified MAIZE grain (see M03).
- More farmer and rural-life photographs would let chapter II grow.

## Files
Added: `src/data/gallery.ts`, `src/components/gallery/{Lightbox,PlateFigure,Ornaments}.tsx`.
Rewritten: `src/components/sections/Gallery.tsx`.
Modified: `src/index.css` (removed `.mobile-gallery-grid*`, `.desktop-gallery-rows`),
`PROJECT_OVERVIEW.md`, `CHECKPOINT.md`.
Deleted: `src/components/ui/scroll-velocity.tsx` (used only by the old gallery; the
master project may delete it too). `media.gallery` in `media.ts` is now unused but was
left untouched (data file).

# Tests (throwaway copy with generated stand-in images; never shipped)
- `npm run build` passes; `npx oxlint src`: only the pre-existing `useCountUp.ts`
  warning (0 errors).
- Playwright screenshots reviewed at 360, 390, 768, 820, 1024, 1280, 1440, 1920 with
  two stand-in ratio sets (4:3 / 27:34 / 2:1 / 9:16 and 3:2 / 2:3 / 16:9 / 1:1):
  no horizontal overflow, every image rendered at its natural ratio, no overlapping
  text (two caption/lead overlaps were found and fixed: phone captions, desktop
  chapter I/II headings).
- Lightbox (desktop 1280x800 and iPhone 13 emulation), 28 checks all passing: opens;
  focus on Close; scroll locked; arrows, wrap, Home/End; image inside viewport and
  4:3 kept; touch swipe; Esc and Close button; focus restored; scroll unlocked;
  no page errors.
- Not verified: the real photographs (stand-ins were used, so real crops, light and
  colour harmony are untested), real Fraunces/Inter (blocked in the sandbox, serif
  and sans fallbacks rendered), real iOS Safari/Android, screen-reader pass.

# Known issues / open items
- Look at the real photos once: especially `farmer-2` (portrait) inside the leaf shape
  (its two rounded corners clip up to ~6rem at lg) and the maize field.
- All five pack files may be the same bag; the gallery labels the one it shows
  "ZOOMBA" as the product page does.
- Parallax drift moves plates up to 30px, so overlaps shift slightly while scrolling.
- Carried over from earlier milestones: placeholder product specs, example.com site
  URL, duplicate binaries, Google Fonts `@import`, no srcset/WebP, `background-attachment:
  fixed`, accessibility items (skip link, menu Escape/focus), unused leftovers
  (`FloatingWhatsApp.tsx`, `media.gallery`, `storyLoop`), `useCountUp` warning.

## Exact next milestone — Milestone 08 (not started; await owner instruction)
The owner has not defined Milestone 08. The standing proposal is the final QA pass
(fonts, image sizes/WebP, `background-attachment`, accessibility, contrast, `.btn*`
consolidation, real-photo crop review). Do not begin it without instruction.
Verify with `npm ci && npm run build && npx oxlint src`; end with
`Manani-Seeds-Checkpoint-08.zip`.

---

# CHECKPOINT 06 — Product Experience Refinement (complete; superseded by 07 above)

Cumulative. Builds on Milestones 01-05; nothing was rebuilt. Changed: the product
detail page, three new product components, one small helper, one CSS class.
`src/data/*` (products, media, site/stats), `public/`, `package.json`,
`package-lock.json`, `MediaFrame.tsx`, `ProductCard.tsx`, `Products.tsx` and
`Home.tsx` are byte-identical to Checkpoint 05 (verified with `cmp`/`diff -r`).
No dependencies added. Light mode only. Milestone 07 not begun. See
`PRODUCT_INFORMATION_STATUS.md` for placeholder specs and unresolved product info.

# MILESTONE 06 — what was done

## Product detail layout (`src/pages/ProductDetailPage.tsx`)
- Hierarchy: breadcrumb, product switcher, then two columns. Right column order:
  crop chip (+ Coming soon chip), large display H1 (4xl / 5xl / xl:6xl), serif
  tagline, `.brand-rule`, larger description (`leading-[1.8]`), CTA row,
  specifications, key features, Telugu panel.
- Headings are now a proper outline (one H1; specs, features, Telugu, related are H2;
  tiles H3). Telugu text carries `lang="te"`.
- Left column (field photo, overhanging pack, grain panel) keeps the exact Milestone
  02/03 markup, sizes, `object-contain` pack and grain rules. Below `lg` it is
  capped at `max-w-xl` and centred (it stretched to ~770px at tablet widths and made
  the pack look small). Sticky is kept only for products without a grain panel (a
  taller sticky column would hide its own bottom); grain pages scroll normally.
- WhatsApp CTA now uses shared `.btn .btn-whatsapp` (was a sky-to-leaf gradient
  pill); a new secondary `.btn .btn-outline` "View all products" sits beside it.

## Product information (`ProductSpecs.tsx`, `lib/productSpecs.ts`)
- Spec rows (Crop, Duration, Yield, Suitable conditions) in one panel. Unconfirmed
  values are dashed "To be confirmed" / "To be announced" pills with an
  "Awaiting confirmation" / "Announced at launch" badge and a note with a WhatsApp
  link. The raw word "Placeholder" is never shown. Real values would render as
  plain text automatically. No value was invented or changed.
- Key features are the same four strings per product, now as a 2-column card grid.

## Product navigation
- Breadcrumb Home / Products / name (Products goes to `/#products`).
- `ProductSwitcher.tsx`: one-tap chips for all five products under the breadcrumb;
  current product highlighted (`aria-current`), horizontally scrollable on phones
  and centred on the active chip; MAIZE carries a "Soon" tag.
- "Explore other products" now shows all four others (before: the first three, so
  MAIZE never appeared except on its own page) in `RelatedProductCard.tsx`: whole
  pack (`object-contain`), name, crop, short description (sm+), "View details",
  Coming Soon tag; 2 columns on phones/tablets, 4 from `lg`, equal heights.
  "View all products" links sit in the CTA row and beside the section heading.
- Unknown `/products/<bad-slug>` now redirects to `/#products` (was `/`).
- The detail grid is keyed by slug, so switching products replays the entrance.

## Visual consistency
- Every product page uses the one layout; only data decides whether the grain panel,
  Coming Soon chips and pending/announced badges appear.

# Tests (throwaway copy with generated stand-in images; never shipped)
- `npm run build`: passes. `npx oxlint src`: 1 pre-existing warning
  (`useCountUp.ts:20`), no new warnings, 0 errors (33 files).
- Playwright: all 5 detail routes x 10 viewports (360x740, 390x844, 430x932, 600x900,
  768x1024, 820x1180, 1024x768, 1280x800, 1440x900, 1920x1080) = 50 pages, 0 issues:
  no horizontal overflow; H1 within viewport; no text overflow; every pack
  `object-fit: contain`, loaded and inside the viewport and field; field 4:3; grain
  shown only for ZOOMBA / MANANI 666 / RUDHRAKSHA (BHOOMI and MAIZE make no grain
  request); pack-to-grain gap >= 20px; exactly 4 related tiles of equal height with
  contained packs; 3 pending/announced pills; "Placeholder" text never visible;
  active switcher chip visible. Stand-in packs used five ratios with a diagonal
  marker so any stretching would show.
- Interactions at 390 and 1280: switcher click, related tile click, breadcrumb
  Products/Home, "View all products" all land correctly (title updates, scroll to
  top, `#products` section reached); unknown slug redirects to `/#products`; sticky
  pack fully visible at 1280x800, 1366x768, 1024x768 (no-grain pages).
- Screenshots reviewed at 390, 820 and 1440.
- Not verified: real artwork and photos (stand-ins used), real fonts (sandbox had
  no Fraunces/Telugu font, so line breaks and Telugu glyphs differ), real devices.

# Known issues / open items
- Real pack art not seen: unusual ratios letterbox (never crop) and may look small.
- Specs are all unconfirmed; owner-written feature/claim copy is unverified; see
  `PRODUCT_INFORMATION_STATUS.md`. Duplicate-binary warning from M03 still applies.
- On grain pages the left column is shorter than the right at `lg`+ (blank space
  beside the lower right column); deliberate to avoid a sticky column taller than
  the viewport.
- "Coming Soon" appears on both the image and the header chip on MAIZE.
- Remaining final-QA items (not in this milestone): Google Fonts `@import`, image
  dimensions/srcset/WebP, `background-attachment: fixed`, skip link, menu
  Escape/focus, carousel dot size, contrast pass, 404/footer/navbar buttons on `.btn*`.
- Unchanged leftovers: `FloatingWhatsApp.tsx`, unused tokens/starter assets,
  `siteConfig.url` example.com, "Decades of combined" vs confirmed 6+ years wording.

## Files
Modified: `src/pages/ProductDetailPage.tsx`, `src/index.css` (`.btn-outline`),
`PROJECT_OVERVIEW.md`, `CHECKPOINT.md`, `README.md`.
Added: `src/components/product/ProductSpecs.tsx`, `ProductSwitcher.tsx`,
`RelatedProductCard.tsx`, `src/lib/productSpecs.ts`, `PRODUCT_INFORMATION_STATUS.md`.
Deleted: none.

## Exact next milestone — Milestone 07 (not started; await owner instruction)
The owner has not yet defined Milestone 07. The earlier proposal (fonts, images,
`background-attachment`, accessibility, `.btn*` consolidation) remains available as
the final QA checklist. Do not begin it without instruction.
Verify with `npm ci && npm run build && npx oxlint src`; end with
`Manani-Seeds-Checkpoint-07.zip`.

---

# CHECKPOINT 05 — Company Sections & Brand Identity (complete; superseded by 06 above)

Cumulative. Builds on Milestones 01-04; nothing was rebuilt. Only `About.tsx`,
`WhyUs.tsx` and one small CSS utility changed. `src/data/*`, `public/`,
`package.json` and `package-lock.json` are byte-identical to Checkpoint 04
(verified with `diff -r`). No dependencies added. Light mode only. Milestone 06
not begun.

# MILESTONE 05 — what was done

## About (`src/components/sections/About.tsx`)
- Same genuine copy from `aboutContent` (no wording changed). Hierarchy now:
  eyebrow, title, short brand rule, first paragraph as a larger serif lead,
  second paragraph as body, and the third paragraph ("Our vision is simple...")
  set as a vision callout with an "Our vision" label.
- Same genuine farmer photo (`media.farmers[0]`, 4:3, unchanged asset) with a soft
  brand-coloured offset panel behind it and an overlapping brand card showing the
  existing logo (`media.logo`, unmodified), `siteConfig.tagline` and
  `siteConfig.teluguTagline`. On phones the card overlaps the photo bottom edge
  in flow; from `sm` it sits at the photo's bottom-right.
- 12-column layout from `lg` (6/6), stacked below.

## Why Us (`src/components/sections/WhyUs.tsx`)
- Same title and six points from `whyUsPoints` (text untouched). Five points are
  cards (2 columns, last one spans) beside the existing genuine photo
  (`media.farmers[1]`, aspect 27/34 kept; image right on desktop, alternating
  with About; first on mobile).
- "Agricultural Expertise" is a full-width feature band (ink-900 with lime accent)
  containing the exact existing sentence "Decades of combined agronomic
  experience guide every product we bring to market."
- Distinction kept visible: the band is split into **Our team** (the
  team-experience claim) and **Our company** ("6+ Years of Experience"). The 6+
  value, suffix and label are read from `impactStats` (not retyped), so they
  cannot drift from the confirmed stat.
- No achievements, certifications or claims were added. "Our team", "Our company"
  and "Our vision" are presentation labels only.

## Brand system
- New `.brand-rule` component class in `src/index.css` (3px sky-to-lime stroke
  under About and Why Us titles). Existing palette, fonts, logo, `.section-y`,
  `.eyebrow`, `.section-title` and `reveal()` reused.

## Tests (throwaway copy with generated stand-in images; never shipped)
- `npm run build`: passes. `npx oxlint src`: 1 pre-existing warning
  (`useCountUp.ts:20`), no new warnings, 0 errors.
- Playwright at 360x740, 390x844, 430x932, 600x900, 768x1024, 820x1180,
  1024x768, 1280x800, 1440x900, 1920x1080: no page-level horizontal overflow,
  nothing outside the viewport in About/Why Us, no text overflow. Images:
  About 4:3 at all widths; Why Us 27:34. The only overflow reported is the
  decorative offset panel behind each photo (up to 20px), which always stays
  inside the viewport padding.
- Screenshots reviewed at 390, 820 and 1440.

## Remaining issues / limitations
- Real photos not seen (stand-ins used). Check the crop of `farmer-1` (4:3) and
  `farmer-2` (27:34) with the real files; both are `object-cover`.
- Fonts could not load in the sandbox (serif/sans fallbacks rendered); Fraunces
  and Inter metrics will differ slightly. Re-check line breaks in the lead.
- The logo is shown in a 44px square like the navbar/footer; check against the real file.
- Copy is unchanged and still generic in places (e.g. "strict quality checks");
  those statements are the owner's wording, not verified claims.
- Items carried from Milestone 04 still apply: placeholder product specs, example.com
  site URL, duplicate-binary warning, Google Fonts `@import`, image sizes/srcset,
  `background-attachment: fixed`, a11y items (skip link, menu Escape/focus, carousel
  dots, contrast), unused leftovers, `useCountUp` warning.

## Files modified
`src/components/sections/About.tsx`, `src/components/sections/WhyUs.tsx`,
`src/index.css` (one rule), `PROJECT_OVERVIEW.md`, `CHECKPOINT.md`.

## Exact next milestone — Milestone 06: Performance and Accessibility (proposed; await owner approval)
Same scope as the proposal in Checkpoint 04:
1. Fonts: replace CSS `@import` with preconnect + `<link>`, trim weights.
2. Images: explicit width/height, `loading`/`decoding`, WebP/AVIF with `srcset`
   alongside originals (never overwrite originals).
3. Remove `background-attachment: fixed`; reduce `backdrop-blur`.
4. Accessibility: skip link, menu `aria-expanded` Escape/focus return, larger
   carousel dot targets, contrast pass, visible focus styles.
5. Move product page, footer, 404 and navbar buttons onto `.btn*`/`.section-title`
   only if visually identical.
End with `Manani-Seeds-Checkpoint-06.zip`. No dependencies, light mode only,
stats and product data untouched.

---

# CHECKPOINT 04 — Premium Homepage Refinement (complete)

Cumulative. Builds on Milestones 01-03; nothing from them was redone. Refinement
only: no section was rebuilt, and no product data, specs, claims, stats, images,
logo or brand colours were touched (`src/data/*` and `public/` are byte-identical
to Checkpoint 03).

# MILESTONE 04 — what was done

## Completed work

**Hero**
- Eyebrow ("Premium Agricultural Seeds") now shows at every width (it was
  mobile-only) and animates in with the rest of the stack.
- Headline scaled up on large screens (`xl:text-[5.25rem]`, tighter leading and
  tracking). Removed dead gradient classes on "New Skill"; the brand gradient was
  already the one rendering.
- Subtitle moved from the serif display face to Inter for readability.
- CTAs use shared `.btn .btn-dark` / `.btn .btn-whatsapp`; equal width, one line.
- Hero grid lines softened (alpha 0.2 to 0.11; mobile 0.14 to 0.08) and a soft
  bottom fade added so the hero melts into the marquee instead of a hard edge.
- Phone: replaced the `translate-y-12` hack with an equivalent `margin-top: 7.5rem`;
  tablet gets a stronger centre wash behind the headline.
- Sticker clamp retuned (`100svh - 38rem`) because the larger subtitle is taller.

**Section transitions and rhythm**
- One vertical rhythm: `--section-y: clamp(5rem, 8vw, 7rem)` via `.section-y`,
  used by About, Products, WhyUs, Gallery and Contact (was 96/128px for most,
  but Products used a smaller top pad, giving uneven gaps).
- Marquee anchor margin removed so the band sits directly under the hero; Stats
  top padding reduced to `pt-10 sm:pt-14`.
- Gallery row spacing tightened from 56-80px to 16-20px (matches in-row gap).

**Typography and hierarchy**
- Shared `.section-title` (3xl/4xl/5xl, leading 1.12, tracking-tight, balanced),
  `.section-lead`, and `.eyebrow` replace per-section strings.
- About body copy is `text-base sm:text-lg leading-[1.8]`; WhyUs titles `text-lg`,
  descriptions `0.9375rem`.

**Stats**
- Values, suffixes, labels and icons unchanged (verified 50,000+ / 12,500+ /
  98% / 6+ after count-up at 390, 820 and 1440).
- Cards calmed: removed blur glass and the blurred blob; plain white card, hairline
  border, soft shadow. Numbers `lg:text-5xl`. Unused `.glass` utility deleted.

**Products**
- Desktop grid is 6 columns with cards spanning 2, so the short last row is
  centred (3+2 at 1024+, 2+2+1 centred at 640-1023). Works for any count via
  `:nth-child` rules. Equal card heights kept (`auto-rows-fr`, flex wrapper).

**Animation**
- New `src/lib/motion.ts` (`easeOut`, `reveal()`): one soft upward fade, once.
  Replaced mixed left/right slides and different viewport margins.
- `<MotionConfig reducedMotion="user">` wraps the app, so every Framer animation
  respects reduced-motion.
- Hero image corridor loop now pauses when off-screen or the tab is hidden
  (IntersectionObserver + visibilitychange) and stays static under reduced-motion.

**Buttons**
- `.btn`, `.btn-dark`, `.btn-whatsapp`, `.btn-light`, `.btn-ghost-light` are plain
  CSS classes (no new React component). Used in Hero and Contact. Hover is a
  small lift instead of scale.

## Files modified

`src/index.css`, `src/App.tsx`, `src/lib/motion.ts` (new),
`src/components/hero/ImageCorridor.tsx`, and in `src/components/sections/`:
`Hero.tsx`, `Stats.tsx`, `About.tsx`, `Products.tsx`, `WhyUs.tsx`,
`Gallery.tsx`, `Contact.tsx`. `CHECKPOINT.md` updated.

## Tests performed and results (throwaway copy with generated stand-in images; never shipped)

- `npm run build` (tsc -b + vite build): passes.
- `npx oxlint src`: 1 warning, pre-existing and unchanged:
  `src/hooks/useCountUp.ts:20` react(set-state-in-effect). No new warnings.
- Navbar, hero buttons, marquee and sticker geometry at 360x640, 375x667,
  360x740, 390x844, 412x915, 430x932, 768, 820, 1024, 1280, 1366, 1440 and
  1920: 0 issues (no overlaps, no horizontal overflow, buttons one line and
  equal, floating marquee docks continuously). One real issue was found and fixed
  along the way: the larger hero subtitle made the phone sticker touch the
  marquee at 360x740 (clamp retuned).
- Homepage product cards (11 widths) and detail pages (zoomba, bhoomi, 768-1920):
  0 issues; Milestone 02/03 results preserved.
- Section top padding identical across About/Products/WhyUs/Gallery/Contact
  (80px mobile, 82px at 1024, 102px at 1280, 112px at 1440+). Equal card heights per row;
  last row symmetric (equal left/right margins) at 640-1920.
- Reduced-motion + OS dark scheme emulation: page stays light (`color-scheme:
  light`, cream background), headline fully visible, no transform.
- Full-page screenshots reviewed at 390, 820 and 1440 after scroll-triggering reveals.

## Decisions

- Refine, do not abstract: CSS classes instead of Button/SectionHeader components.
- Stats stay white cards; gradient only on the suffix and icon chip.
- Sticker stays phone-only; hidden below 700px viewport height as in M02.
- Gallery keeps its own cream tinted background as the one deliberate section change.

## Remaining known issues (not fixed)

- Real hero/field photos not seen: all testing used stand-in images. Re-check the
  hero corridor wash and contrast with the real photos.
- Product page, footer, 404 and navbar buttons still use their own class strings,
  not `.btn*`. Product page headings are not on `.section-title` yet.
- Placeholder product specs still display; WhyUs copy "Decades of combined
  agronomic experience" conflicts with the confirmed 6+ years (not changed:
  claim wording is owner's call).
- Performance and accessibility items from the audit remain: Google Fonts via CSS
  `@import`, no image dimensions/srcset/WebP, `background-attachment: fixed`,
  skip link, menu Escape/focus handling, small carousel dots, contrast pass.
- `siteConfig.url` is still example.com; `og:image` relative.
- Suspected duplicate pack/field/grain binaries (identical sizes) and MAIZE grain
  held back, as in Checkpoint 03.
- Unused leftovers: `FloatingWhatsApp.tsx`, `animate-float/shimmer`, `shadow-glow-*`,
  starter SVGs, `src/assets/hero.png`. `useCountUp` lint warning.

## Pending work

Performance and accessibility; content verification. Milestone 05 not begun.

## Exact next milestone — Milestone 05: Performance and Accessibility (proposed; await owner approval)

1. Fonts: replace CSS `@import` with preconnect + `<link>`, trim weights.
2. Images: explicit width/height, `loading`/`decoding`, WebP/AVIF with `srcset`
   where originals allow (never overwrite originals; add alongside).
3. Remove `background-attachment: fixed`; reduce `backdrop-blur`.
4. Accessibility: skip link, menu `aria-expanded` Escape/focus return, larger
   carousel dot targets, contrast pass, visible focus styles.
5. Move product page, footer, 404 and navbar buttons onto `.btn*` and
   `.section-title` classes only if it stays visually identical.
End with `Manani-Seeds-Checkpoint-05.zip`. No dependencies, light mode only,
stats and product data untouched.

## Instructions for the next Claude account

1. Read this file, `PROJECT_OVERVIEW.md`, `ASSET_INVENTORY.md`.
2. Work in a copy; never delete assets because binaries are missing. To preview
   layouts, generate stand-in images in a throwaway copy only (never ship them).
3. Preserve the confirmed stats exactly; never invent product specs, claims or
   images; show an image only when a genuine asset is mapped (`real: true`).
4. Light mode only; do not reintroduce Story or 3D; no backend/auth/e-commerce.
5. Verify with `npm ci && npm run build && npx oxlint src`.
6. Exclude `.git`, `node_modules`, `dist`, secrets and large media when zipping.
7. Reuse `.section-y`, `.eyebrow`, `.section-title`, `.section-lead`, `.btn*` and
   `reveal()` for any new section; do not add new inline recipes.

---

# MILESTONE 03 — Product Visual Excellence (record)

Cumulative handoff for the next Claude account. Read this file first, then
`PROJECT_OVERVIEW.md`, `ASSET_INVENTORY.md` and `MILESTONE-01-HANDOFF.md`.
Large images and `public/media/videos/hero.mp4` are intentionally NOT in this
ZIP; the originals remain in the owner's master project. A missing binary here
never means it should be deleted or that its `media.ts` entry should change.
Milestones 01 and 02 are recorded below; do not repeat them.

# MILESTONE 03 — what was done

## Completed work

1. **Homepage product cards (`src/components/product/ProductCard.tsx`).** Root
   cause of the cropping: the pack used the default `object-cover` inside a fixed
   3:4 box (`w-48 h-64` / `sm:w-56 h-72`), and that box was as tall as the whole
   field panel. Now: the media stage is a 4:3 field photo with the pack as a
   child box sized as a share of the field (`h-[90%] w-[46%]`, centred, overhanging
   2.5rem, reserved by `pb-12`) and `fit="contain"`, so the entire bag is always
   visible, never cropped or stretched, and every card has identical
   proportions at every width. Pack shadow is now a `drop-shadow` (follows the
   bag, not a rectangle). Cards are equal height: outer `motion.div` and `Link`
   are `h-full`, and the desktop grid uses `auto-rows-fr` (before, the 3+2 rows
   at 1024px differed by 23px). The perpetual float animation on every card was
   replaced by a small hover lift (`group-hover:-translate-y-1`).
2. **Carousel (`Products.tsx`).** Mobile cards are `w-[84vw] max-w-[22rem]` so the
   overhang reserve always holds on large phones/small tablets (<640px).
3. **Grain on detail pages (`ProductDetailPage.tsx`).** A 2:1 grain panel (same
   width, radius and shadow as the field photo, small "Grain" label) sits under
   the field+pack composition, 24px below the pack. It renders only when
   `product.images.grain.real` is true. Products without a genuine mapped asset
   render nothing: no placeholder panel, no label, and the browser makes no
   request for the missing file. Field image and pack presentation are unchanged
   from Milestone 02, except the pack's perpetual float was removed for
   consistency with the cards (static now).
4. **`media.ts`.** Maize grain changed from `asset(...)` to `placeholder(...)`
   (same path, file untouched). See "Asset mapping" and "Decisions".

## Asset mapping (from ASSET_INVENTORY.md and `media.ts`)

| Product | pack | field | grain on detail page |
|---|---|---|---|
| ZOOMBA | real | real | SHOWN (`products/zoomba/grain.jpg`) |
| MANANI 666 | real | real | SHOWN (`products/manani-666/grain.jpg`) |
| RUDHRAKSHA | real | real | SHOWN (`products/rudhraksha/grain.jpg`) |
| BHOOMI | real | real | HIDDEN: no genuine file; `media.ts` points to the non-real `/media/ai/bhoomi-grain-closeup.jpg` |
| MAIZE (coming soon) | real | real | HIDDEN: file exists but held back (see below) |

Unavailable images: BHOOMI grain (no genuine asset exists). MAIZE grain (not
confirmed as maize).

## Duplicate-asset warning — owner must confirm

Byte sizes in `ASSET_INVENTORY.md` strongly suggest duplicated files (binaries
were not available to open):
- all five `pack.png` = 153,718 bytes (so all five products may show the same bag);
- the four paddy `field.jpg` = 639,710 bytes (maize field is distinct, 324,542);
- all four `grain.jpg` = 647,800 bytes, including MAIZE.
If these really are copies, replace them with product-specific originals in the
master project (same filenames, no code change needed).

## Verification (copy only, not the master project)

- Build passes; `npx oxlint src` shows only the pre-existing `useCountUp.ts` warning.
- Playwright on a copy with TEST-ONLY stand-in images (not shipped). Stand-in
  packs used five different ratios (9:16, 3:4, 1:1, 9:16, 3:5) with visible
  edges. Homepage cards at 11 widths (360-1920): `object-fit: contain` on every
  pack, content within its box, pack inside card and clear of the text block,
  field 4:3, pack/field proportion identical on every card, equal heights across
  all rows, no overflow = 0 issues. Detail pages for all five products at 8
  widths: grain shown for ZOOMBA/MANANI 666/RUDHRAKSHA only; BHOOMI and MAIZE
  show no grain image, no label, no placeholder and make no grain request;
  grain ratio 2:1, same width as field, 24px below pack, no overlaps, no
  overflow = 0 issues. Reviewed screenshots at 1440px.
- Not verified: real artwork (ratios, transparency, quality).

## Files

Modified: `src/components/product/ProductCard.tsx`,
`src/components/sections/Products.tsx`, `src/pages/ProductDetailPage.tsx`,
`src/data/media.ts` (one entry), `PROJECT_OVERVIEW.md`, `CHECKPOINT.md`.
Added/deleted: none. Unchanged: `src/data/site.ts` (stats), `src/data/products.ts`
(specs and claims), `package.json`, `package-lock.json`, all of `public/`. No
dependencies added or removed. No original asset touched.

## Decisions

- Held back MAIZE grain rather than show a probable paddy photo on a maize page.
  To show it once confirmed, change `placeholder` back to `asset` in `media.ts`.
- Shared grain photo on three paddy pages is shown because the owner mapped each
  as genuine; revisit after the duplicate check above.
- Removed the perpetual float on card and detail packs (decorative, ignored
  reduced-motion, 5 simultaneous animations); hover lift kept on cards.
- Grain panel placed under the composition, not overlapping it, so the existing
  field+pack presentation stays untouched. On phones it sits between the images
  and the text.
- Field photos stay `object-cover` (landscape backdrops); only packaging uses contain.

## Known issues (not fixed)

- Card hover spotlight and `backdrop-blur` badges untouched (out of scope).
- Pack box is 2:3-ish; unusual real ratios will letterbox (never crop) and may
  look small, so check with the real art.
- Items carried from Milestone 02 below still apply (placeholder specs,
  "Decades" copy conflict, fonts/performance, a11y, unused files, example URL).

## Pending work

Design-system consolidation, performance, accessibility, content verification.
Nothing from Milestone 04 was begun.

## (Superseded) Milestone 04 proposal as written at checkpoint 03

Minimal design-system consolidation: one shared `Button` (primary / WhatsApp /
secondary) and one `SectionHeader`, replacing the repeated inline class strings in
Hero, Contact, Products, About, WhyUs, Gallery, footer, 404 and product page.
No visual redesign, no new dependencies, stats and product specs untouched, light
mode only. End with `Manani-Seeds-Checkpoint-04.zip`.

## (Superseded) Instructions as written at checkpoint 03

1. Read this file, `PROJECT_OVERVIEW.md`, `ASSET_INVENTORY.md`.
2. Work in a copy; never delete assets because binaries are missing. To preview
   layouts, generate stand-in images in a throwaway copy only (never ship them).
3. Preserve the confirmed stats exactly; never invent product specs, claims or
   images; show an image only when a genuine asset is mapped (`real: true`).
4. Light mode only; do not reintroduce Story or 3D; no backend/auth/e-commerce.
5. Verify with `npm ci && npm run build && npx oxlint src`.
6. Exclude `.git`, `node_modules`, `dist`, secrets and large media when zipping.

---

# MILESTONE 02 — what was done

## Completed work

1. **Navbar (`src/components/ui/tubelight-navbar.tsx`).** Root cause: the logo was
   `absolute` at `md` while the link pill was centred, so from 768px the pill
   (6 links + WhatsApp, ~690px) ran over the logo. Fix: the full link row now
   starts at `lg` (1024px); below that the header is logo left, WhatsApp button +
   hamburger right (`md` shows the WhatsApp button, phones keep it inside the
   menu). The centred-pill-with-absolute-logo layout is kept from `xl`
   (1280px) where it fits; `lg`..`xl` uses a right-aligned pill with tighter link
   padding (`px-3`). Pill chrome moved from `md:` to `lg:` classes. Added
   `aria-expanded`/`aria-controls` on the hamburger and `id="mobile-nav"` on the
   panel. Desktop (>=1280) looks as before.
2. **Hero buttons (`Hero.tsx`).** The fixed `sm:w-52` (208px) was narrower than
   the labels, so they wrapped. Now `whitespace-nowrap`, `sm:w-auto` with equal
   `sm:min-w-[15.5rem]` so the pair stays the same width and aligned; full width
   stacked on phones as before. Verified single-line (48-50px tall) from 360px
   to 1920px.
3. **Stats and marquee.** Root cause: the marquee floats (`position: fixed`) at
   the bottom of the viewport until its in-flow anchor scrolls into view, and it
   sat *after* the Stats section, which was also pulled up with a negative
   margin; so the bar rode over the stat cards. Fix: `Home.tsx` order is now
   Hero -> FeatureMarquee -> Stats -> About; Stats lost `-mt-12 sm:-mt-20 z-20`
   and uses normal flow spacing (`pt-12 sm:pt-16`). The marquee now floats over
   the bottom of the first screen and docks directly under the hero, so it can
   never sit over stat cards. The dock threshold in `feature-marquee.tsx` now
   equals the floating offset (6px) so the bar no longer jumps by ~10px when it
   docks. Removed the obsolete `.feature-marquee__anchor + #about` padding rules.
   Marquee loop slowed from 8s to 24s (it was too fast to read).
4. **Phones (`index.css`, mobile block).** Hero bottom padding raised to 5rem so
   content clears the floating bar; the mobile hero sticker is now capped to
   `clamp(8rem, calc(100svh - 34.5rem), 24rem)` (never taller than the original
   24rem) so it ends above the bar; on phones shorter than 700px (e.g. 360x640,
   375x667) the decorative, `aria-hidden` sticker is hidden because there is no
   room for it.
5. **Product detail page (`ProductDetailPage.tsx`).** Field photo is now a fixed
   `aspect-[4/3]` (was fixed heights that cropped differently per width). The
   floating pack is sized proportionally (`h-60 w-40` / `sm:h-80 w-52` /
   `lg:h-[22rem] w-56`) and its overhang is reserved by the wrapper's bottom
   padding (`pb-20 sm:pb-24`), so it no longer collides with the content below.
   Pack stays `object-contain` (packaging never cropped), and its `shadow-soft`
   box shadow was replaced with a `drop-shadow` so the shadow follows the pack
   shape. Left column is `lg:sticky lg:top-28` to balance the taller text
   column (it stops at the end of the grid and never reaches the related
   heading). Spec cards stack on phones (`grid-cols-1 sm:grid-cols-3`). Related
   tiles use a contained pack in a `h-56 sm:h-64 lg:h-72` stage instead of
   `aspect-[9/16]` (tiles ~330-395px tall instead of ~700px). Coming-soon blur and
   badge preserved.

## Verification (copy only, not the master project)

- Production build and `npx oxlint src` pass (only the pre-existing
  `useCountUp.ts` warning).
- Playwright geometry checks on a copy with TEST-ONLY stand-in images (not
  shipped): navbar part overlaps/out-of-viewport at 13 widths (360-1920) = 0;
  hero button wrapping/alignment at 10 viewports = 0; marquee vs hero text,
  buttons, sticker and stat cards while scrolling = 0; floating bar stays at
  viewport bottom - 6px = 0 violations; product pages (zoomba, maize, bhoomi) at
  8 widths: no horizontal overflow, pack never outside its field/wrapper, no
  overlap with text or related heading, field aspect 4:3, related tiles < 520px
  = 0 issues. Also checked with OS dark mode emulated in Milestone 01.
- Limitation: real photos/pack art were not available. Stand-in packs were
  portrait 9:16 PNGs. If a real pack has an unusual ratio, `object-contain`
  letterboxes rather than crops, but the pack box sizes may want a tweak.

## Files

Modified: `src/components/ui/tubelight-navbar.tsx`,
`src/components/sections/Hero.tsx`, `src/components/sections/Stats.tsx`,
`src/components/ui/feature-marquee.tsx`, `src/pages/Home.tsx`,
`src/pages/ProductDetailPage.tsx`, `src/index.css`, `PROJECT_OVERVIEW.md`,
`CHECKPOINT.md`.
Added/deleted: none. Unchanged and verified identical to Milestone 01:
`src/data/site.ts` (stats), `src/data/products.ts`, `src/data/media.ts`,
`package.json`, `package-lock.json`, all of `public/`. No dependencies added or
removed.

## Design decisions

- Moved the hamburger breakpoint from `md` to `lg` instead of shrinking the
  nav: the six links plus WhatsApp cannot fit beside the brand name at 768px.
- Reordered marquee before Stats rather than patching z-index: the overlap was
  structural (a fixed bar over content that comes before its dock point).
- Hiding the sticker on short phones is a deliberate trade-off (decorative,
  `aria-hidden`); revisit if the owner wants it always visible.
- Marquee speed change (8s -> 24s) is the only purely aesthetic tweak; revert the
  one number in `index.css` (`feature-marquee-scroll`) if unwanted.
- Left `ProductCard` untouched (home-page section, outside this milestone).

## Known issues (not fixed)

- (Resolved in Milestone 03) `ProductCard.tsx` pack used `object-cover`.
- (Resolved in Milestone 03) `images.grain` was never rendered.
- Hero corridor panels cross the headline at tablet widths (existing design;
  judge with real photos before changing).
- Product specs still read "Placeholder — to be confirmed" publicly.
- Copy conflict to raise with the owner: `whyUsPoints` says "Decades of combined
  agronomic experience" while the confirmed stat is 6+ years.
- Google Fonts via CSS `@import`; no image dimensions/srcset; `body`
  `background-attachment: fixed`; corridor rAF loop never pauses off-screen.
- `siteConfig.url` is `https://mananiseeds.example.com`; `og:image` relative.
- Remaining accessibility items: skip link, Escape-to-close and focus handling in
  the mobile menu, small carousel dot touch targets, contrast pass.
- Unused: `FloatingWhatsApp.tsx`, `animate-float`/`animate-shimmer`/`shadow-glow-*`
  tokens, `src/assets/react.svg`, `vite.svg`, `hero.png` (confirm before deleting).
- `.gitignore` is not in this ZIP; run `npx oxlint src`, not bare `oxlint`.

## Pending work

Design-system consolidation, premium polish, performance and accessibility,
content verification (see audit phases 2-5). Nothing from Milestone 03 was begun.

## (Superseded) Milestone 03 proposal as written at checkpoint 02

Design-system consolidation, minimal: create one shared `Button` (primary /
WhatsApp / secondary) and one `SectionHeader` and replace the repeated inline
class strings in Hero, Contact, Products, About, WhyUs, Gallery, footer, 404 and
product page; fix `ProductCard` pack fit; add the grain image slot on product
pages. No visual redesign, no new dependencies, stats and product specs
untouched, light mode only. End with `Manani-Seeds-Checkpoint-03.zip`.

## (Superseded) Instructions as written at checkpoint 02

1. Read this file, `PROJECT_OVERVIEW.md`, `ASSET_INVENTORY.md`.
2. Work in a copy; never delete assets because binaries are missing here. To
   preview layouts, generate stand-in images in a throwaway copy only.
3. Preserve the confirmed stats exactly; never invent product specs or claims.
4. Light mode only; no new design system beyond what the milestone names; no
   backend/auth/e-commerce; do not reintroduce Story or 3D.
5. Verify with `npm ci && npm run build && npx oxlint src`.
6. Exclude `.git`, `node_modules`, `dist`, secrets and large media when zipping.

---

# MILESTONE 01 — record (unchanged)

Cumulative handoff for the next Claude account. Read this file first, then
`PROJECT_OVERVIEW.md`, `ASSET_INVENTORY.md` and `MILESTONE-01-HANDOFF.md`.
Large images and `public/media/videos/hero.mp4` are intentionally NOT in this
ZIP; the originals remain in the owner's master project. A missing binary here
never means it should be deleted or that its `media.ts` entry should change.

## Completed work

1. **Statistics preserved.** The four stats in `src/data/site.ts` (`impactStats`)
   are untouched: 50,000+ Farmers Served (users icon), 12,500+ Acres Cultivated
   (sprout), 98% Germination Confidence (leaf), 6+ Years of Experience
   (calendar). The owner confirmed they are genuine. Only the outdated README
   sentence calling them placeholders was corrected; product-spec placeholder
   wording in the README was left as is.
2. **Story section removed.** Unmounted from `Home.tsx`; `Story.tsx` deleted;
   `storySteps` removed from `site.ts`; the Story-only `.journey-section`
   mobile rule removed from `index.css`. No navbar link existed. About now flows
   directly into Products (verified at 1440px and 390px: no empty gap, no
   horizontal overflow).
3. **Unused 3D removed.** `src/components/three/SeedField.tsx` deleted (it had
   no importers). A repo-wide check found no other use of `three`,
   `@react-three/fiber` or `@react-three/drei`. They were removed with
   `npm uninstall`, so `package.json` and `package-lock.json` are consistent
   (lockfile 189 -> 128 packages, all removed entries were transitive deps of
   the 3D packages; no versions of retained packages changed). The dead
   `manualChunks` rule for `three` in `vite.config.ts` was removed.
4. **Light mode only enforced.** Added `color-scheme: light` on `html`
   (`index.css`) and `<meta name="color-scheme" content="light">`
   (`index.html`). Verified with the browser emulating OS dark mode: the page
   stays light. No theme provider, toggle or dark variant exists. Removed the
   unused `.glass-dark` utility.
5. **Theme tokens fixed.** `text-ink-500` (7 uses) and `text-ink-950` (1 use)
   referenced tokens that did not exist, so Tailwind generated no CSS for them.
   Added `--color-ink-500: #5f766a` (4.8:1 on cream-50) and
   `--color-ink-950: #0e1a16` to the existing ink ramp. Visible effect: footer
   headings, copyright text, product-card crop labels and product-page spec
   labels now render in the intended muted ink instead of inheriting.
6. **Docs updated.** `README.md` and `PROJECT_OVERVIEW.md` no longer mention
   Story, SeedField or the 3D hero; stats note corrected.

## Verification (run in a copy, not the master project)

- `npm run build` passes (JS 443.75 kB / 139.77 kB gzip; CSS 63.0 kB).
- `npx oxlint src`: one pre-existing warning (`useCountUp.ts` set-state-in-effect).
  Note: run `oxlint src`, not bare `oxlint` — there is no `.gitignore` in this
  ZIP so bare `oxlint` also scans `node_modules`.
- `npm ci --dry-run` succeeds against the updated lockfile.
- Not tested in the owner's master VS Code project, by instruction.

## Files

Modified: `README.md`, `PROJECT_OVERVIEW.md`, `index.html`, `package.json`,
`package-lock.json`, `vite.config.ts`, `src/index.css`, `src/pages/Home.tsx`,
`src/data/site.ts`.
Added: `CHECKPOINT.md`.
Deleted: `src/components/sections/Story.tsx`,
`src/components/three/SeedField.tsx` (and the now-empty `three/` folder).
Unchanged: everything else, including all of `public/`, `src/data/products.ts`,
`src/data/media.ts`.

## Dependencies

Removed: `three`, `@react-three/fiber`, `@react-three/drei`.
Retained (all in use): `react`, `react-dom`, `react-router-dom`,
`framer-motion`, `lucide-react`; dev: `vite`, `@vitejs/plugin-react`,
`@tailwindcss/vite`, `tailwindcss`, `typescript`, `oxlint`, `@types/*`,
`autoprefixer`, `postcss` (declared but no postcss config exists; left alone
deliberately — not part of this milestone).

## Decisions

- Kept `media.video.storyLoop` and all shared media entries (farmers, crops,
  fields) in `media.ts`; they are shared data and the video asset is real.
- Kept unrelated dead code for later milestones rather than widening scope:
  `FloatingWhatsApp.tsx` (unused), `animate-float`/`animate-shimmer` and
  `shadow-glow-*` tokens, starter files `src/assets/react.svg`, `vite.svg`
  (contains a dark-scheme rule but is unreferenced), and `src/assets/hero.png`
  (unreferenced; may be genuine, confirm before deleting).
- `color-scheme: light` chosen over a CSS-wide override because there is no
  dark styling anywhere to override.

## Known issues (not fixed here)

- Navbar: at ~768px the centred nav pill overlaps the logo/brand
  (`tubelight-navbar.tsx`, logo is absolutely positioned at `md`).
- Hero CTAs use `sm:w-52`, so labels wrap onto two lines at desktop/tablet.
- Stats row (`-mt-12 sm:-mt-20`) collides with the fixed/floating feature
  marquee; marquee loop (8s) is too fast.
- Product detail page: floating pack image overflows its frame without reserved
  space; related-product tiles use `aspect-[9/16]` (very tall); `images.grain`
  is never rendered.
- Product specs still read "Placeholder — to be confirmed" publicly.
- Copy conflict to raise with the owner: `whyUsPoints` says "Decades of combined
  agronomic experience" while the confirmed stat is 6+ years.
- Google Fonts loaded through a CSS `@import` (render-blocking); heavy weights.
- Images lack width/height/srcset; `body` uses `background-attachment: fixed`;
  hero corridor rAF loop never pauses off-screen.
- `siteConfig.url` is still `https://mananiseeds.example.com`; `og:image` is a
  relative path; accessibility items (skip link, menu `aria-expanded`/Escape).
- `.gitignore` is not in this ZIP (it was in the earlier audit ZIP).

## Pending work

Everything beyond Milestone 01: layout fixes, design-system consolidation,
premium polish, performance/accessibility, content verification.

## (Superseded) Milestone 02 plan as written at checkpoint 01

Scope only: (1) fix the navbar tablet overlap; (2) fix hero CTA widths so labels
stay on one line; (3) resolve the stats/marquee overlap and slow the marquee,
docking it as a normal band; (4) fix product detail page image layout (reserve
space for the pack, reduce related-tile height, render the grain image when a
real asset exists). Do not redesign, do not touch stats values, product specs
or assets, stay light-mode only. End with `Manani-Seeds-Checkpoint-02.zip` and an
updated `CHECKPOINT.md`.

## (Superseded) Instructions as written at checkpoint 01

1. Read this file, `PROJECT_OVERVIEW.md`, `ASSET_INVENTORY.md`.
2. Work in a copy; never delete assets because binaries are missing here.
3. Preserve the confirmed stats exactly; never invent product specs or claims.
4. Light mode only; no new design system; no backend/auth/e-commerce.
5. Verify with `npm ci && npm run build && npx oxlint src` (images will show as
   broken in local previews of this ZIP because binaries are omitted).
6. Exclude `.git`, `node_modules`, `dist`, secrets and large media when zipping.
