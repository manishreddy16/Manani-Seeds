import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { te } from "../../src/i18n/te.ts";
import { products } from "../../src/data/products.ts";
import { navLinks, impactStats, whyUsPoints, aboutContent } from "../../src/data/site.ts";
import { enquiryTypes } from "../../src/lib/enquiry.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const walk = (d) => readdirSync(d).flatMap((n) => {
  const f = path.join(d, n);
  return statSync(f).isDirectory() ? walk(f) : [f];
});

// The enquiry form shows "<sentence> * <are required.>". In Telugu the sentence
// already ends with "...ఈ గుర్తు ఉన్నవి తప్పనిసరి:" before the star, so the trailing
// English fragment intentionally translates to a single space.
const INTENTIONALLY_BLANK = new Set(["are required."]);

test("Telugu dictionary: every value is non-empty and contains Telugu script", () => {
  for (const [en, tel] of Object.entries(te)) {
    if (INTENTIONALLY_BLANK.has(en)) continue;
    assert.ok(tel.trim().length > 0, `empty translation for: ${en}`);
    assert.ok(/[\u0C00-\u0C7F]/.test(tel), `no Telugu script for: ${en}`);
  }
});

test("Telugu dictionary: brand and product names are kept in English letters", () => {
  const joined = Object.values(te).join("\n");
  for (const name of ["ZOOMBA", "MANANI", "RUDRAKSHA", "CHOTA ZOOMBA", "AGODA"]) {
    // A name that appears in an English key must also appear in Latin letters in its translation.
    for (const [en, tel] of Object.entries(te)) {
      if (en.includes(name)) assert.ok(tel.includes(name), `${name} missing from translation of: ${en}`);
    }
  }
  assert.ok(joined.length > 0);
});

test("every literal t(\"...\") in the source has a Telugu entry", () => {
  const missing = new Set();
  const re = /\bt\(\s*"((?:[^"\\]|\\.)*)"\s*\)/g;
  for (const f of walk(path.join(root, "src")).filter((x) => x.endsWith(".tsx"))) {
    const src = readFileSync(f, "utf8");
    for (const m of src.matchAll(re)) {
      const key = JSON.parse(`"${m[1]}"`);
      if (!(key in te)) missing.add(`${path.relative(root, f)}: ${key}`);
    }
  }
  assert.deepEqual([...missing], []);
});

test("data-driven copy (nav, stats, Why Us, About, enquiry labels) has Telugu entries", () => {
  const keys = [
    ...navLinks.map((l) => l.label),
    ...impactStats.map((s) => s.label),
    ...whyUsPoints.flatMap((p) => [p.title, p.description]),
    aboutContent.eyebrow, aboutContent.heading, ...aboutContent.paragraphs,
    ...enquiryTypes.map((t) => t.label),
  ];
  assert.deepEqual(keys.filter((k) => !(k in te)), []);
});

test("product copy that has Telugu support is complete; known gaps are listed explicitly", () => {
  const missing = [];
  for (const p of products) {
    for (const k of [p.tagline, p.shortDescription, p.description, ...p.features]) {
      if (k && !(k in te)) missing.push(`${p.name}: ${k}`);
    }
  }
  assert.deepEqual(missing, []);
});
