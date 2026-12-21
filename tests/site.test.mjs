// Unit tests for the URL helpers in util/site.ts. Run: npm test.
import {test} from "node:test";
import assert from "node:assert/strict";
import {canonicalUrl} from "../util/site.ts";

test("canonicalUrl names the home page as the bare domain, also when Next renders it as /index", () => {
  assert.equal(canonicalUrl("/"), "https://azsh.fi");
  assert.equal(canonicalUrl("/index"), "https://azsh.fi");
  assert.equal(canonicalUrl("/index?utm_source=google"), "https://azsh.fi");
});

test("canonicalUrl drops query strings and fragments, and keeps other paths", () => {
  assert.equal(canonicalUrl("/portfolio?tag=DeFi#top"), "https://azsh.fi/portfolio");
  assert.equal(canonicalUrl("/portfolio/projects/huudot-online-vehicle-auction-platform"), "https://azsh.fi/portfolio/projects/huudot-online-vehicle-auction-platform");
  assert.equal(canonicalUrl("/portfolio/index"), "https://azsh.fi/portfolio/index");
});
