# Tests

## Unit tests (no browser, no extra dependencies)
`npm test` - Node's built-in runner (Node >= 22.18 strips TypeScript types). `tests/register.mjs` + `tests/loader.mjs` only resolve the `@/` alias and extension-less imports.
Covers: catalogue order/names/slugs, legacy redirects, no "Coming Soon", company facts, placeholder specs, enquiry validation, WhatsApp/mailto generation, Telugu dictionary coverage, sitemap/robots generation.

## Browser tests (Playwright for Python, Chromium)
```
pip install playwright && python3 -m playwright install chromium
npm run build && npx vite preview --port 4173      # keep running
W=390 python3 tests/bilingual-regression.py en     # one width, one language (W optional; default = all)
python3 tests/bilingual-regression.py te
python3 tests/e2e-checkpoint11.py                  # metadata, redirects, skip link, menu, fallbacks, reduced motion
```
Widths used: 320 (edge case), 360, 390, 430, 768, 1024, 1280, 1440, 1920.
Run widths one or two at a time: with 3-4 in parallel two checks (lightbox Escape timing, a redirect wait) flaked and passed on rerun.

SEO with a site URL (second server):
```
VITE_SITE_URL=https://test.invalid npx vite build --outDir /tmp/dist-url
npx vite preview --port 4174 --outDir /tmp/dist-url
BASE_URL_BUILD=http://localhost:4174 EXPECT_SITE_URL=https://test.invalid python3 tests/e2e-checkpoint11.py
```

## Accessibility
```
npm install --no-save axe-core && python3 tests/a11y-axe.py      # axe-core WCAG 2.x A/AA + best practice
python3 tests/contrast-gradient.py                                # pixel-sampled contrast of light text on gradients (needs Pillow)
```
All browser tests block Google Fonts and answer missing `/media/*` images with a stand-in PNG. They do not test real photographs, real fonts, real devices or the WhatsApp/email apps.

## Milestone 12 tests
```
python3 tests/e2e-checkpoint12.py            # navbar active state/transitions + strip (LOOP_SECONDS=20 for a longer real-time watch)
python3 tests/loop-wrap-realtime.py          # real loop restart at 3 viewports
```
Run suites one or two at a time. `vite preview` allows only one instance per project; for a second server (e.g. the VITE_SITE_URL build on :4174) serve the other folder with any static SPA server.
