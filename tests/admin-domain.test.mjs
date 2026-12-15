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
