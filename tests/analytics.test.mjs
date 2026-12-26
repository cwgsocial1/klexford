import test from "node:test";
import assert from "node:assert/strict";
import { pageView, publicPath, track, disableAnalytics } from "../src/lib/analytics.ts";

test("private routes and unsafe paths are excluded", () => {
  for (const path of ["/expert", "/admin/portfolio", "/login", "/account/password", "/invoice/secret", "/?email=a", "/test@example.org"]) {
    assert.equal(publicPath(path), "");
  }
  assert.equal(publicPath("/experts"), "/experts");
});

test("GA loads once, records navigation and sends only event metadata", () => {
  const scripts = [];
  globalThis.window = {};
  globalThis.location = { origin: "https://klexford.com", pathname: "/", search: "?email=private" };
  globalThis.document = { title: "Klexford", referrer: "https://example.com/private", createElement: () => ({}), head: { append: s => scripts.push(s) } };
  const id = "G-1234567890";
  track("email_click");
  location.origin = "https://cleaning.klexford.com";
  pageView(id, "/");
  location.origin = "https://klexford.com";
  pageView("", "/");
  pageView(id, "/admin");
  assert.equal(window.dataLayer, undefined);
  pageView(id, "/");
  pageView(id, "/");
  location.pathname = "/about";
  pageView(id, location.pathname);
  track("generate_lead", "project");
  disableAnalytics(id);
  track("phone_click");
  assert.equal(scripts.length, 1);
  assert.equal(window.dataLayer.find(a => a[0] === "config")[2].send_page_view, true);
  assert.deepEqual(window.dataLayer.filter(a => a[0] === "event").map(a => a[1]), ["page_view", "generate_lead"]);
  assert.doesNotMatch(JSON.stringify(window.dataLayer), /private/);
});
