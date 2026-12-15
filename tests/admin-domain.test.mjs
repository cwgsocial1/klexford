import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("legacy admin links use the primary domain and preserve nested paths", () => {
  const [route] = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url))).routes;
  assert.deepEqual(route.has, [{ type: "host", value: "klexford.vercel.app" }]);
  assert.equal(route.status, 308);
  const pattern = new RegExp(route.src);
  for (const path of ["/admin", "/admin/", "/admin/portfolio", "/admin/experts"]) {
    assert.equal(path.replace(pattern, route.headers.Location), "https://klexford.com" + path);
  }
  for (const path of ["/account/password", "/api/invite-expert", "/expert"]) {
    assert.equal(pattern.test(path), false);
  }
});

test("public Vercel URLs and duplicate homepages point to the official domain", () => {
  const [legacy, home] = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url))).routes;
  const { siteOrigin } = JSON.parse(readFileSync(new URL("../config/public-supabase.json", import.meta.url)));
  assert.equal(siteOrigin, "https://klexford.com");
  for (const path of ["/", "/about", "/experts", "/work/demo", "/sitemap.xml"]) {
    assert.equal(path.replace(new RegExp(legacy.src), legacy.headers.Location), siteOrigin + path);
  }
  assert.equal(home.status, 308);
  assert.equal(home.headers.Location, siteOrigin + "/");
  for (const path of ["/index.html", "/brand-home.html"]) assert.match(path, new RegExp(home.src));
  assert.doesNotMatch("/", new RegExp(home.src));
});
