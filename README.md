# Manani Seeds — Website

Premium marketing website for **Manani Seeds** ("Seeds with a New Skill"),
built with React + TypeScript + Vite, Tailwind CSS v4 and Framer Motion.
The hero uses a CSS-transform image corridor (no WebGL). The site is
**light mode only** — there is no dark theme, theme toggle or system theme
switching.

## Quick start

```bash
npm ci            # exact versions from package-lock.json (Node >= 22.18)
npm run dev       # http://localhost:5173
npm run build     # type-check + production build -> dist/
npm run preview   # preview the production build locally
npm run typecheck # tsc -b
npm run lint      # oxlint src
npm test          # 28 unit tests (Node built-in runner, no extra dependencies)
```

Browser tests (Playwright for Python) are described in `tests/README.md`.

## SEO and the site address

The real domain is **not known to this project and is never guessed**.
`VITE_SITE_URL` (see `.env.example`) is the only switch. Set it at build time
(for example `VITE_SITE_URL=https://www.your-real-domain.in npm run build`):

| `VITE_SITE_URL` | Result |
|---|---|
| empty / unset | `robots.txt` (allow all, no Sitemap line). No `sitemap.xml`, canonical, `og:url` or `og:image`. |
| set | also `sitemap.xml` (home + six products), absolute `og:image`/`twitter:image`, and a per-page canonical + `og:url` set at runtime. |

Titles, descriptions and social tags are set per page at runtime
(`src/lib/seo.ts`). The site is a client-rendered SPA: crawlers that do not run
JavaScript only see the generic tags in `index.html`. Hosting must serve
`index.html` for every route (SPA fallback) - that is a hosting task, not done here.

## Where to put real content

Everything is centralized so you never have to touch a component file to
update content:

| What to change              | File                          |
|------------------------------|-------------------------------|
| WhatsApp number, email, tagline, impact stats, Why-Us copy, About copy | `src/data/site.ts` |
| Real photos & logo (paths)   | `src/data/media.ts` + drop files into `public/media/...` |
| Product names, descriptions, specs, Telugu content | `src/data/products.ts` |

Until real photography is added, every image slot renders a tasteful
branded placeholder in the exact right aspect ratio — see
`public/media/README.md` for the folder/filename convention. The moment a
real file is placed and `real: true` is set on that entry in
`src/data/media.ts`, the real photo appears with zero layout changes.

## Structure

```
src/
  components/
    ui/          navbar, footer, language switcher, MediaFrame
    sections/    Hero, Stats, About, Products, WhyUs, Gallery, Contact
    product/     ProductCard, ProductSpecs, ProductSwitcher, RelatedProductCard
  data/          site.ts, media.ts, products.ts  ← single source of truth
  pages/         Home, ProductDetailPage, NotFound
  hooks/         useCountUp (one-time stat animation)
  lib/           whatsapp.ts, enquiry.ts, seo.ts, motion.ts, cn.ts
vite-seo-plugin.ts   build-time robots.txt / sitemap.xml / og:image
tests/         unit tests + Playwright browser tests (see tests/README.md)
docs/          CHECKPOINT-10-and-earlier.md (full earlier history)
```

## Routes

- `/` — full one-page experience (Hero → Stats → About → Products → Why Us → Gallery → Contact)
- `/products/:slug` — dedicated detail page per product (zoomba, manani-666, rudraksha, chota-zoomba, bhoomi, agoda; old /products/rudhraksha and /products/maize redirect)

## Notes

- No backend, auth, database or CMS — enquiries open WhatsApp or an email draft.
- The hero image corridor is skipped on small screens and honors `prefers-reduced-motion`.
- The four impact statistics in `site.ts` (50,000+ Farmers Served, 12,500+
  Acres Cultivated, 98% Germination Confidence, 6+ Years of Experience) have
  been confirmed as genuine by the company owner. Do not change them without
  new confirmation.
- Product specs in `products.ts` (duration, yield, conditions) are still
  clearly marked placeholders — replace only with confirmed real figures.

## Handoff documents

`CHECKPOINT.md` (Milestone 15 state, changes, test results, owner-confirmation items and asset checklist). Earlier history: `docs/CHECKPOINT-10-and-earlier.md`.
