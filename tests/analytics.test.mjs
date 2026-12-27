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
  globalThis.document = { title: "Klexford", referrer: "https://chatgpt.com/c/private?prompt=private#private", createElement: () => ({}), head: { append: s => scripts.push(s) } };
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
  const initial = window.dataLayer.filter(a => a[0] === "config");
  assert.equal(initial.length, 1);
  assert.equal(initial[0][2].send_page_view, true);
  assert.equal(initial[0][2].page_location, "https://klexford.com/");
  assert.equal(initial[0][2].page_referrer, "https://chatgpt.com");
  assert.equal(initial[0][2].allow_google_signals, false);
  assert.equal(initial[0][2].allow_ad_personalization_signals, false);
  const second = window.dataLayer.find(a => a[1] === "page_view")[2];
  assert.equal(second.page_location, "https://klexford.com/about");
  assert.equal(second.page_referrer, "https://klexford.com/");
  assert.deepEqual(window.dataLayer.filter(a => a[0] === "event").map(a => a[1]), ["page_view", "generate_lead"]);
  assert.doesNotMatch(JSON.stringify(window.dataLayer), /private/);
});

test("landing views use public referral origins only, without search terms or private links", async () => {
  const cases = [
    ["https://www.google.ca/search?q=private", "https://www.google.ca"],
    ["https://www.bing.com/search?q=private", "https://www.bing.com"],
    ["https://www.perplexity.ai/search/private", "https://www.perplexity.ai"],
    ["https://claude.ai/chat/private", "https://claude.ai"],
    ["https://gemini.google.com/app/private", "https://gemini.google.com"],
    ["https://clutch.co/profile/klexford?session=private", "https://clutch.co"],
    ["https://www.scbwi.org/private", "https://www.scbwi.org"],
    ["https://www.google.com/search?q=private", "https://www.google.com"],
    ["https://copilot.microsoft.com/chats/private", "https://copilot.microsoft.com"],
    ["https://grok.com/c/private", "https://grok.com"],
    ["https://chatgpt.com:8443/private", ""],
    ["http://chatgpt.com/private", ""],
    ["https://chatgpt.com.private.example/search", ""],
    ["https://private:private@chatgpt.com/", ""],
    ["https://klexford.com/invoice/private", ""],
    ["https://private.intranet/doc", ""],
    ["file:///private", ""], ["invalid", ""], ["", ""]
  ];
  for (const [index, [referrer, expected]] of cases.entries()) {
    // Each import starts with a fresh navigation history.
    const page = await import("../src/lib/analytics.ts?landing=" + index);
    globalThis.window = {};
    globalThis.location = { origin: "https://klexford.com", pathname: "/resources", search: "?utm_source=private" };
    globalThis.document = { title: "Guides", referrer, createElement: () => ({}), head: { append() {} } };
    page.pageView("G-1234567890", "/resources");
    const config = window.dataLayer.find(a => a[0] === "config")[2];
    assert.equal(config.page_referrer, expected, referrer);
    assert.equal(config.page_location, "https://klexford.com/resources");
    assert.doesNotMatch(JSON.stringify(window.dataLayer), /private|[?#]/);
  }
});
