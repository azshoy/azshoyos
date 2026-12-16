// Unit tests for the service pages (util/servicePages.ts). Run: npm test.
import {test} from "node:test";
import assert from "node:assert/strict";
import {alternatesOf, servicePages, servicePath} from "../util/servicePages.ts";
import {services} from "../util/site.ts";

const wordsOf = (p) => [p.h1, p.lede, ...[...p.sections, p.proof].flatMap((s) => [s.heading, ...(s.text ?? []), ...(s.list ?? [])]),
  ...p.faq.flatMap((f) => [f.q, f.a])].join(" ").split(/\s+/).length

test("each service page preselects a real service in the contact form", () => {
  const names = services.map((s) => s.name);
  for (const p of servicePages) assert.ok(names.includes(p.topic), `${p.slug}: ${p.topic}`);
});

test("service page slugs are unique lowercase ASCII", () => {
  for (const p of servicePages) assert.match(p.slug, /^[a-z0-9-]+$/);
  assert.equal(new Set(servicePages.map(servicePath)).size, servicePages.length);
});

test("service page descriptions fit a search result, and no page is thin", () => {
  for (const p of servicePages) {
    assert.ok(p.description.length >= 70 && p.description.length <= 155, `${p.slug}: ${p.description.length} characters`);
    assert.ok(wordsOf(p) >= 250, `${p.slug}: ${wordsOf(p)} words`);
  }
});

test("a page with a twin points to it, and the twin points back", () => {
  for (const p of servicePages.filter((x) => x.twin)) {
    const twin = servicePages.find((t) => t.lang !== p.lang && t.slug === p.twin);
    assert.ok(twin, `${servicePath(p)}: no twin ${p.twin}`);
    assert.equal(twin.twin, p.slug);
    assert.deepEqual(alternatesOf(p).map((a) => a.hrefLang).sort(), ["en", "fi", "x-default"]);
  }
});
