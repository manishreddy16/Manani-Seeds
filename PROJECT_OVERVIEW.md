> **Milestone 09:** the product lineup changed. The current catalogue, image mapping and open items are in the top section of `CHECKPOINT.md`; older product lists below are historical.

# Project Overview

## Architecture and stack

Manani Seeds is a client-side marketing site built with React 19, TypeScript 6, Vite 8, Tailwind CSS 4 (via `@tailwindcss/vite`), Framer Motion, Lucide icons, and React Router 7. Vite uses the React and Tailwind plugins and defines the `@` alias for `src`. No backend, authentication, database, or CMS is present.

## Source map

- `src/main.tsx`, `src/App.tsx`: application entry, BrowserRouter, routes, navbar/footer and scroll restoration.
- `src/pages/`: home, product detail (`/products/:slug`) and not-found pages.
- `src/components/sections/`: Hero, Stats, About, Products, WhyUs, Gallery, Contact. `src/components/gallery/`: Lightbox, PlateFigure, Ornaments (Milestone 07). `src/components/contact/`: EnquiryForm, CopyButton (Milestone 08). Home orders these sections as Hero, marquee (docks directly under the hero), Stats, About, Products, WhyUs, Gallery, Contact. (The Story section was removed in Milestone 01.)
- `src/components/ui/`: navigation, footer, reusable media frame, marquee, WhatsApp elements and scroll motion.
- `src/components/product/`: product card, specs panel, product switcher, related-product tile. `src/components/hero/`: image corridor. (The unused `three/SeedField.tsx` R3F component was removed in Milestone 01.)
- `src/data/site.ts`: site metadata, navigation, impact statistics (owner-confirmed genuine) and copy. `src/data/products.ts`: product catalog/specifications. `src/data/media.ts`: centralized image/video paths and real/placeholder flags.
- `src/hooks/`, `src/lib/`: count-up hook, class utility, WhatsApp link helper, enquiry validation/message builder (`enquiry.ts`), motion helpers and spec-state helper (`productSpecs.ts`).

## Existing routes and navigation

`/` is the single-page experience; `/products/:slug` is the product detail route; `/products` redirects to `/#products`; unmatched paths render NotFound. Product slugs are case-insensitive and legacy `/products/rudhraksha` and `/products/maize` paths redirect to their current slugs. Navigation links target Home, About, Products, Why Us, Gallery and Contact anchors. (The removed Story section never had a navigation link.)

## Theme and type

Theme tokens live in `src/index.css` under Tailwind v4 `@theme`: sky blue, lime, leaf green, earth, cream, and ink palettes; display/sans/Telugu font families; shadows and animation tokens. Typography uses Google Fonts Fraunces, Inter and Noto Sans Telugu. The site is light mode only: `color-scheme: light` is set in `index.css` and `index.html`; there is no theme provider, toggle or dark variant.

## Statistics and products

`src/data/site.ts` contains the displayed impact statistics: 50,000+ Farmers Served; 12,500+ Acres Cultivated; 98% Germination Confidence; 6+ Years of Experience. Keep the exact values, suffixes, labels and icons unchanged unless separately verified. The product catalogue order is ZOOMBA, MANANI 666, RUDRAKSHA, CHOTA ZOOMBA, BHOOMI, AGODA. Product records and unconfirmed specification placeholders are in `src/data/products.ts`; product-to-asset paths are composed through `src/data/media.ts`.

## Story and 3D (resolved in Milestone 01)

The Story section (`Story.tsx`, `storySteps`, `.journey-section` CSS, Home mounting) and the unused `SeedField.tsx` R3F component were removed. `three`, `@react-three/fiber` and `@react-three/drei` were uninstalled. `ImageCorridor.tsx` uses CSS transforms, not Three.js. Shared media entries (farmers, crops, fields, `media.video.storyLoop`) were intentionally kept. See `CHECKPOINT.md`.

## Assets

See `ASSET_INVENTORY.md` for every original `public/` asset, exact byte size, product mapping, media locations, references and archive exclusions. Branding is at `public/media/logo/`; farmer photography at `public/media/farmers/`; corridor/gallery images at `public/media/hero/corridor/`; product art at `public/media/products/<slug>/`; video at `public/media/videos/`. Fonts load remotely from Google Fonts; there are no local font files.

## Run/build configuration

Required project files include `package.json`, `package-lock.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `src/`, `.oxlintrc.json`, and `README.md`. Commands are `npm run dev`, `npm run build`, `npm run lint`, and `npm run preview`. No standalone `tailwind.config.*`, `postcss.config.*`, or ESLint config exists; Tailwind is configured in CSS and through the Vite plugin.

## Dependency review (source-reference check)

Runtime dependencies (all in active use): `react`, `react-dom`, `react-router-dom`, `framer-motion`, and `lucide-react`. The three 3D packages were removed in Milestone 01. Dev tools/configs are referenced by scripts/configuration: Vite, React/Tailwind Vite plugins, TypeScript, Oxlint, Tailwind and PostCSS/autoprefixer packages (the latter are declared although no standalone PostCSS config is present; inspect lock/build context before removal). `@types/node` supports Node/Vite config typing.

## Product imagery rules (Milestone 03)

Packs render with `fit="contain"` everywhere (cards, detail page, related tiles). The detail page shows a grain panel only when `images.grain.real` is true; BHOOMI (no asset) and MAIZE (held back pending owner confirmation) show none. See `CHECKPOINT.md` for the asset mapping and the duplicate-file warning.

## Homepage system (Milestone 04)

Shared CSS classes in `src/index.css`: `.section-y` (one vertical rhythm via `--section-y`), `.eyebrow`, `.section-title`, `.section-lead`, and `.btn` with `.btn-dark`, `.btn-whatsapp`, `.btn-light`, `.btn-ghost-light`. Motion helpers live in `src/lib/motion.ts` (`reveal()`, `easeOut`); `App.tsx` wraps everything in `MotionConfig reducedMotion="user"`. The hero corridor animation pauses off-screen. See `CHECKPOINT.md`.

## Company sections (Milestone 05)

About and Why Us use the shared classes plus `.brand-rule`. About shows the genuine farmer photo with a logo/tagline card and sets the third paragraph as a vision callout. Why Us shows five point cards beside the genuine farmer photo and a feature band that keeps the team-experience claim ("Decades of combined agronomic experience...", labelled "Our team") separate from the company's confirmed "6+ Years of Experience" stat ("Our company", read from `impactStats`). Copy and stats are unchanged. See `CHECKPOINT.md`.

## Product experience (Milestone 06)

`/products/:slug` is one layout for all products: breadcrumb, `ProductSwitcher` (chips for every product), field+pack+grain composition on the left (unchanged rules), and on the right title, tagline, description, CTAs, `ProductSpecs`, key features and the Telugu panel; then "Explore other products" (all four others via `RelatedProductCard`). `src/lib/productSpecs.ts` classifies spec text: values starting `Placeholder` render as "To be confirmed", `To be announced` as announced, anything else as written, so no unconfirmed value is shown as verified. `.btn-outline` was added to `index.css`. Unknown product slugs redirect to `/#products`. `src/data/*` is unchanged. See `CHECKPOINT.md` and `PRODUCT_INFORMATION_STATUS.md`.


## Gallery (Milestone 07)

`Gallery.tsx` is an editorial, three-chapter composition (fields, farmers, grain & seed) on a deep field-green band, built from `src/data/gallery.ts`, which curates genuine photographs from `media.ts` assets. Missing images render a framed “Photograph to be added” panel. The responsive spread has fixed aspect ratios, a distinct mobile rhythm and a portal-rendered lightbox with keyboard controls, swipe, thumbnails and focus restore. The old marquee rows, `scroll-velocity.tsx` and `.mobile-gallery-grid` CSS were removed. See `CHECKPOINT.md`.

## Enquiry and contact (Milestone 08)

