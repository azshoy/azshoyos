// Unit tests for the Finnish service pages (util/fi.ts). Run: npm test.
import {test} from "node:test";
import assert from "node:assert/strict";
import {fiPages} from "../util/fi.ts";
import {services} from "../util/site.ts";

const wordsOf = (p) => [p.h1, p.lede, ...[...p.sections, p.proof].flatMap((s) => [s.heading, ...(s.text ?? []), ...(s.list ?? [])]),
  ...p.faq.flatMap((f) => [f.q, f.a])].join(" ").split(/\s+/).length

test("each Finnish page preselects a real service in the contact form", () => {
  const names = services.map((s) => s.name);
  for (const p of fiPages) assert.ok(names.includes(p.topic), `${p.slug}: ${p.topic}`);
});

test("Finnish slugs are unique lowercase ASCII", () => {
  for (const p of fiPages) assert.match(p.slug, /^[a-z0-9-]+$/);
  assert.equal(new Set(fiPages.map((p) => p.slug)).size, fiPages.length);
});

test("Finnish descriptions fit a search result, and no page is thin", () => {
  for (const p of fiPages) {
    assert.ok(p.description.length >= 70 && p.description.length <= 155, `${p.slug}: ${p.description.length} characters`);
    assert.ok(wordsOf(p) >= 250, `${p.slug}: ${wordsOf(p)} words`);
  }
});
