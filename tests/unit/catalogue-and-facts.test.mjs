import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { products, legacySlugs, getProductBySlug, productFullName } from "../../src/data/products.ts";
import { siteConfig, impactStats, whyUsPoints } from "../../src/data/site.ts";
import { getProductSpecRows } from "../../src/lib/productSpecs.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

test("official catalogue: exactly five products, in the requested order", () => {
  assert.deepEqual(
    products.map((p) => p.name),
    ["ZOOMBA", "MANANI 666", "RUDRAKSHA", "CHOTA ZOOMBA", "AGODA"],
  );
});

test("AGODA is presented as Hybrid Maize Seeds; the others carry no subtitle", () => {
  assert.equal(productFullName(getProductBySlug("agoda")), "AGODA – Hybrid Maize Seeds");
  for (const p of products.filter((x) => x.name !== "AGODA")) assert.equal(p.subtitle, undefined);
});

test("PDF-confirmed package images and AGODA net weight are wired to the matching products", () => {
  const expected = [
    ["zoomba", "public/media/products/zoomba/zoomba-sticker.png"],
    ["manani-666", "public/media/products/manani-666/manani-666-sticker.png"],
    ["rudraksha", "public/media/products/rudraksha/rudraksha-sticker.png"],
    ["chota-zoomba", "public/media/products/chota-zoomba/chota-zoomba-sticker.png"],
    ["agoda", "public/media/products/agoda/agoda-sticker.png"],
  ];
  for (const [slug, relativePath] of expected) {
    const product = getProductBySlug(slug);
    assert.equal(product.images.pack.real, true, `${slug} package is marked as real`);
    assert.equal(product.images.pack.src, `/${relativePath.replaceAll("\\", "/").replace(/^public\//, "")}`);
    assert.ok(readFileSync(path.join(root, relativePath)).length > 150_000, `${slug} original image retained`);
  }
  assert.equal(getProductBySlug("agoda").netWeight, "4 kg");
  assert.equal(getProductBySlug("agoda").images.pack.scale, 0.75);
});

test("product routes: unique slugs, lookups work, legacy addresses point at real products", () => {
  const slugs = products.map((p) => p.slug);
  assert.deepEqual(slugs, ["zoomba", "manani-666", "rudraksha", "chota-zoomba", "agoda"]);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const s of slugs) assert.ok(getProductBySlug(s), s);
  assert.equal(getProductBySlug("nope"), undefined);
  assert.equal(getProductBySlug("bhoomi"), undefined);
  for (const [oldSlug, target] of Object.entries(legacySlugs)) {
    assert.ok(getProductBySlug(target), `${oldSlug} -> ${target}`);
    assert.equal(getProductBySlug(oldSlug), undefined, "legacy slug must not be a product itself");
  }
});

test("no Coming Soon wording anywhere in the shipped source or index.html", () => {
  const files = [...walk(path.join(root, "src")), path.join(root, "index.html")].filter((f) => /\.(tsx?|css|html)$/.test(f));
  for (const f of files) {
    assert.ok(!/coming\s*soon/i.test(readFileSync(f, "utf8")), `Coming Soon text in ${path.relative(root, f)}`);
  }
});

test("no product spec is invented: every spec is still an unconfirmed placeholder", () => {
  for (const p of products) {
    for (const row of getProductSpecRows(p)) {
      assert.equal(row.state, "pending", `${p.name} ${row.key} has a stated value; make sure it was confirmed by the owner`);
    }
  }
});

test("company facts are exactly the confirmed ones", () => {
  assert.deepEqual(
    impactStats.map((s) => `${s.value}${s.suffix} ${s.label}`),
    ["50000+ Farmers Served", "12500+ Acres Cultivated", "98% Germination Confidence", "6+ Years of Experience"],
  );
  assert.equal(siteConfig.tagline, "Seeds with a New Skill");
  assert.equal(siteConfig.phone.number, "+919010566100");
  assert.equal(siteConfig.phone.display, "+91 90105 66100");
  assert.equal(siteConfig.whatsapp.number, "919010566100");
  assert.equal(siteConfig.email, "mananiseeds@gmail.com");
});

test("team experience statement stays separate from the company's 6+ years", () => {
  const team = whyUsPoints.filter((p) => /combined agronomic experience/i.test(p.description));
  assert.equal(team.length, 1);
  assert.match(team[0].description, /^Decades of combined agronomic experience/);
  assert.ok(!impactStats.some((s) => /decade/i.test(s.label)));
});

test("site URL: no invented domain; empty unless VITE_SITE_URL is configured", () => {
  assert.equal(siteConfig.url, "");
  const all = walk(path.join(root, "src")).filter((f) => /\.(tsx?|html)$/.test(f));
  for (const f of all) assert.ok(!/mananiseeds\.example\.com/.test(readFileSync(f, "utf8")), path.relative(root, f));
});
