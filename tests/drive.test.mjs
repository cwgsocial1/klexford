import test from "node:test";
import assert from "node:assert/strict";
import { drivePreview } from "../src/lib/drive.ts";

test("Drive sharing links become safe preview URLs", () => {
  const id = "file_123-456789";
  const base = "https://drive.google.com/file/d/" + id;
  assert.equal(drivePreview(base + "/view?usp=sharing"), base + "/preview");
  assert.equal(drivePreview("https://drive.google.com/open?id=" + id + "&resourcekey=abc-123"), base + "/preview?resourcekey=abc-123");
  for (const link of ["javascript:alert(1)", "https://drive.google.com.evil.test/file/d/" + id, "https://drive.google.com/drive/folders/" + id, "bad"]) {
    assert.equal(drivePreview(link), "");
  }
});
