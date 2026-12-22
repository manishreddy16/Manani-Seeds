// ---------------------------------------------------------------------------
// Build-time SEO files: sitemap.xml, robots.txt and absolute og:image tags.
//
// The company's real domain is not known to this project, so nothing here ever
// invents one. Everything that needs an absolute address is driven by the
// VITE_SITE_URL environment variable (see .env.example):
//
//   VITE_SITE_URL unset  -> robots.txt (allow all, no Sitemap line), NO sitemap.xml,
//                           NO og:image / twitter:image tags
//   VITE_SITE_URL set    -> robots.txt with a Sitemap line, sitemap.xml listing the
//                           home page and every product page, absolute og:image
//
// The canonical link and og:url are NOT written into index.html: every route is
// served from that one file, so a fixed canonical would wrongly point every
// product page at the home page. They are set per page at runtime
// (src/lib/seo.ts) instead.
// ---------------------------------------------------------------------------
import { readFileSync } from "node:fs";
import path from "node:path";
import { loadEnv, type Plugin } from "vite";

/** Same rule as `siteUrl` in src/data/site.ts. */
export function normaliseSiteUrl(raw: string | undefined): string {
  const value = (raw ?? "").trim();
  return /^https?:\/\/[^\s/]+/i.test(value) ? value.replace(/\/+$/, "") : "";
}

/** Reads the product slugs, in display order, from the product data file. */
export function productSlugsFromSource(source: string): string[] {
  return [...source.matchAll(/^\s*slug:\s*"([a-z0-9-]+)"/gm)].map((m) => m[1]);
}

export function buildSitemap(siteUrl: string, slugs: string[]): string {
  const urls = ["/", ...slugs.map((s) => `/products/${s}`)];
  const body = urls.map((u) => `  <url>\n    <loc>${siteUrl}${u}</loc>\n  </url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function buildRobots(siteUrl: string): string {
  const lines = ["User-agent: *", "Allow: /"];
  if (siteUrl) lines.push("", `Sitemap: ${siteUrl}/sitemap.xml`);
  return `${lines.join("\n")}\n`;
}

const SOCIAL_IMAGE_PATH = "/media/logo/manani-seeds-logo.png";

export function seoFiles(): Plugin {
  let siteUrl = "";
  let root = process.cwd();

  return {
    name: "manani-seo-files",
    configResolved(config) {
      root = config.root;
      siteUrl = normaliseSiteUrl(loadEnv(config.mode, config.envDir || config.root, "VITE_").VITE_SITE_URL);
    },
    transformIndexHtml() {
      if (!siteUrl) return [];
      const image = `${siteUrl}${SOCIAL_IMAGE_PATH}`;
      return [
        { tag: "meta", attrs: { property: "og:image", content: image }, injectTo: "head" as const },
        { tag: "meta", attrs: { name: "twitter:image", content: image }, injectTo: "head" as const },
      ];
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "robots.txt", source: buildRobots(siteUrl) });
      if (!siteUrl) return;
      const slugs = productSlugsFromSource(readFileSync(path.resolve(root, "src/data/products.ts"), "utf8"));
      if (slugs.length === 0) this.warn("manani-seo-files: no product slugs found; sitemap lists only the home page.");
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: buildSitemap(siteUrl, slugs) });
    },
  };
}
