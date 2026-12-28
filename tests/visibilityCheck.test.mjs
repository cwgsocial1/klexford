import test from "node:test";
import assert from "node:assert/strict";
import { freshReadings, markets, notes, outcomes, question, summarize, topics } from "../src/visibilityCheck.ts";

test("Market questions use the same request without the brand or founder", () => {
  for (const topic of topics) {
    const prompts = markets.map(m => question(topic, m, "a studio for an author website?"));
    assert.match(prompts[0], / in Canada\b/);
    assert.match(prompts[1], / in the United States\b/);
    assert.match(prompts[2], / worldwide\b/);
    assert.equal(new Set(prompts.map(text => text.replace(/ in Canada| in the United States| worldwide/g, ""))).size, 1);
    for (const text of prompts) assert.doesNotMatch(text, /klexford|ayodele|ezekiel/i);
  }
  assert.equal(question(topics[2],markets[0],"  .?! "), "");
});

test("Differentiate a missing answer, no match, a mention and a direct citation in every market", () => {
  const values = Object.keys(outcomes);
  assert.equal(values.length, 6);
  for (const a of values) for (const b of values) for (const c of values) {
    const group = [a,b,c];
    const count = (...states) => group.filter(o => states.includes(o)).length;
    const n = count("neither","name","site","both");
    const result = summarize(group.map(outcome => ({outcome,source:""})));
    assert.equal(result, n ? "Name mentioned in " + count("name","both") + " of " + n +
      " · Website cited in " + count("site","both") + " of " + n : "No usable answers recorded yet.");
  }
});

test("The dated text report preserves evidence without mixing different topics", () => {
  const rows = freshReadings();
  rows[0].outcome="name";
  rows[0].source="https://example.org/list";
  rows[1].outcome="missing";
  rows[2].outcome="both";
  assert.equal(freshReadings()[0].outcome,"pending");
  const report = notes(topics[1],rows,"unused phrase","Gemini Auto","2026-12-28");
  for (const fragment of ["2026-12-28","Gemini Auto","Name mentioned in 2 of 2","Website cited in 1 of 2",
    "Canada — Name only","https://example.org/list","United States — No usable answer","Worldwide — Name and website"]) {
    assert.ok(report.includes(fragment), fragment);
  }
  assert.doesNotMatch(report, /debut novel|unused phrase|undefined/);
});
