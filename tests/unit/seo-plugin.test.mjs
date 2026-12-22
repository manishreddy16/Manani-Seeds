import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildRobots, buildSitemap, normaliseSiteUrl, productSlugsFromSource } from "../../vite-seo-plugin.ts";
import { products } from "../../src/data/products.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

test("site URL normalisation accepts only real http(s) addresses", () => {
  assert.equal(normaliseSiteUrl(undefined), "");
  assert.equal(normaliseSiteUrl(""), "");
  assert.equal(normaliseSiteUrl("example.com"), "");
  assert.equal(normaliseSiteUrl("ftp://x.in"), "");
  assert.equal(normaliseSiteUrl("https://x.test/"), "https://x.test");
  assert.equal(normaliseSiteUrl(" https://x.test/// "), "https://x.test");
});

test("sitemap slugs are read from the product data in display order", () => {
  const source = readFileSync(path.join(root, "src/data/products.ts"), "utf8");
  assert.deepEqual(productSlugsFromSource(source), products.map((p) => p.slug));
});

test("sitemap lists the home page and every product page, nothing else", () => {
  const xml = buildSitemap("https://x.test", products.map((p) => p.slug));
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual(locs, ["https://x.test/", ...products.map((p) => `https://x.test/products/${p.slug}`)]);
  assert.ok(!/lastmod|priority|changefreq/.test(xml), "no invented dates or priorities");
});

test("robots.txt only mentions a sitemap when a site URL is configured", () => {
  assert.equal(buildRobots(""), "User-agent: *\nAllow: /\n");
  assert.match(buildRobots("https://x.test"), /Sitemap: https:\/\/x\.test\/sitemap\.xml/);
});
