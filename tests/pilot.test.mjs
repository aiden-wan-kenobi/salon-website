import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

// Exercise the inline scripts as shipped. Run after pnpm build.
const html = readFileSync("dist/contact/index.html", "utf8");
const campaign = html.match(/<script>([^<]*glow\.campaign\.v1[\s\S]*?)<\/script>/)[1];
const google = html.match(/<script type="text\/partytown">([\s\S]*?)<\/script>/)[1];
const canonical = "https://glowsalonwestclay.com/contact/";

function visit(query, storage = new Map()) {
  const location = new URL(canonical + query);
  const context = {
    URL, URLSearchParams, location,
    document: {
      documentElement: { dataset: {} },
      querySelector: () => ({ getAttribute: () => canonical }),
      referrer: "https://example.org/?name=private",
    },
    history: { replaceState: (_, __, url) => { location.href = url.href; } },
    sessionStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) },
  };
  runInNewContext(campaign, context);
  return context;
}

test("only validated campaign data survives navigation and storage", () => {
  const storage = new Map();
  const first = visit("?utm_source=instagram&utm_medium=paid_social&utm_term=private&email=x&gclid=3178463073", storage);
  const expected = "utm_source=instagram&utm_medium=paid_social";
  assert.equal(first.location.search, "?" + expected);
  const unsafe = visit("?gclid=JaneDoe-317-555-0100&fbclid=JaneDoe_317_555_0100#person%40example.org");
  assert.equal(unsafe.location.href, canonical);
  const next = visit("?service=bridal#contact-form", storage);
  assert.equal(next.document.documentElement.dataset.campaign, expected);
  assert.equal(next.location.search, "?service=bridal");
  storage.set("glow.campaign.v1", "utm_campaign=person%40example.org&name=private");
  assert.equal(visit("", storage).document.documentElement.dataset.campaign, "");
});

test("Partytown can call the global tag after the config script returns", () => {
  const context = visit("?utm_source=google&message=private");
  context.window = context;
  runInNewContext(`(function () { ${google} })()`, context);
  context.gtag("event", "service_view");
  const [, config, event] = context.dataLayer;
  assert.equal(config[2].page_location, canonical + "?utm_source=google");
  assert.equal(config[2].page_referrer, "https://example.org");
  assert.equal(event[1], "service_view");
});
