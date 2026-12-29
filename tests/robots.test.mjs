import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { BUSINESS_INFO } from "../src/config/constants.ts";

// Run after pnpm build.
const read = path => readFileSync(`dist${path}`, "utf8");

function locations(path) {
  const urls = [...read(path).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
  assert.ok(urls.length, path);
  for (const url of urls) assert.equal(url.origin, BUSINESS_INFO.website);
  return urls;
}

test("robots points to the generated index and its public canonical pages", () => {
  const rules = read("/robots.txt").split(/\r?\n/).filter(line => line && !line.startsWith("#"));
  assert.deepEqual(rules, [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin/",
    "Disallow: /private/",
    "Disallow: /temp/",
    `Sitemap: ${BUSINESS_INFO.website}/sitemap-index.xml`,
  ]);
  for (const sitemap of locations("/sitemap-index.xml")) {
    for (const page of locations(sitemap.pathname)) {
      const html = read(page.pathname + "index.html");
      assert.ok(html.includes(`<link rel="canonical" href="${page.href}"`), page.href);
      assert.match(html, /<meta name="robots" content="index, follow/);
    }
  }
});

test("the error page does not invite indexing", () => {
  assert.match(read("/404.html"), /<meta name="robots" content="noindex, follow"/);
  assert.doesNotMatch(read("/404.html"), /<meta name="(?:bingbot|googlebot)" content="index/);
});
