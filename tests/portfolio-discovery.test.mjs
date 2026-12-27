import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { guideExample, projectHtml, projectInfo, studyFor } from "../src/portfolioDiscovery.ts";

const origin = "https://klexford.com";
const template = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const paths = [
  "/work/author-website-newsletter",
  "/work/cleaning-company-booking-crm",
  "/work/coach-brand-identity",
  "/work/debut-novel-launch-campaign",
  "/work/local-clinic-seo-ads",
  "/work/non-fiction-cover-interior",
  "/work/p-211dec2d-d640-4601-a27f-50915573408b",
  "/work/p-8811cba9-b78c-4a4d-8b43-b997f1de548b"
];

test("each public work sample agrees with its page, sharing tags and breadcrumb trail", () => {
  const titles = new Set();
  for (const path of paths) {
    const study = studyFor(path);
    const info = projectInfo(origin, path);
    const html = projectHtml(template, origin, path);
    const concept = !path.startsWith("/work/p-");
    assert.equal(study.concept, concept);
    assert.equal(info.url, origin + path);
    assert.ok(info.description.length <= 160);
    assert.ok(html.includes("<title>" + info.title + "</title>"));
    assert.ok(html.includes('<link rel="canonical" href="' + info.url + '">'));
    assert.equal(html.match(/rel="canonical"/g).length, 1);
    for (const [key,value] of Object.entries(info.social)) {
      assert.ok(html.includes('<meta property="og:' + key + '" content="' + value + '">'));
    }
    const structured = JSON.parse(html.match(/type="application\/ld\+json">(.+?)<\/script>/)[1]);
    assert.deepEqual(structured, info.schema);
    const [page,work,crumbs] = structured["@graph"];
    assert.equal(page.mainEntity["@id"],work["@id"]);
    assert.equal(work.publisher["@id"],origin + "/#organization");
    assert.equal(work.genre,concept ? "Illustrative brief" : "Portfolio project");
    assert.deepEqual(crumbs.itemListElement.map(c => c.item),[origin + "/", origin + "/work", info.url]);
    assert.equal(crumbs.itemListElement[2].name,work.name);
    const visible = html.slice(html.indexOf("<main>"));
    for (const label of [work.genre, work.name, study.summary, study.heading, study.check]) assert.ok(visible.includes(label));
    for (const [target,label] of study.links) {
      assert.ok(visible.includes('href="' + target + '"'));
      assert.ok(visible.includes(label));
    }
    assert.doesNotMatch(html,/supabase\.co|drive\.google\.com|["'](?:aggregateRating|reviewRating|contentUrl|VideoObject)["']|[?&]token=/i);
    titles.add(info.title);
  }
  assert.equal(titles.size, 8);
});

test("guide examples point to published project topics, never a concept", () => {
  const regional = guideExample("/resources/how-to-launch-a-book-in-canada-and-the-united-states");
  const french = guideExample("/resources/lancer-un-livre-au-canada-et-aux-etats-unis");
  const script = guideExample("/resources/how-to-script-a-30-second-book-trailer");
  const measurement = guideExample("/resources/how-to-measure-a-book-launch-campaign");
  assert.equal(regional.path, french.path);
  assert.equal(regional.path, script.path);
  assert.match(french.label, /en anglais/);
  assert.notEqual(regional.path, measurement.path);
  for (const link of [regional, french, script, measurement]) {
    assert.ok(paths.includes(link.path));
    assert.equal(studyFor(link.path).concept, false);
  }
  assert.equal(guideExample("/admin"),undefined);
});

test("unknown projects are never assigned a known topic or a static case study", () => {
  const unknown = "/work/p-00000000-0000-0000-0000-000000000000";
  assert.equal(projectHtml(template,origin,unknown),undefined);
  assert.equal(projectInfo(origin,unknown),undefined);
  const example = {name:"Temporary project",summary:"Editable copy",concept:false};
  assert.equal(projectInfo(origin,unknown,example).schema["@graph"][1].name,example.name);
  assert.doesNotMatch(JSON.stringify(projectInfo(origin,paths[7],example)), /Editable copy|Temporary project/);
});

test("Goodreads sources match the visible list links and are confined to the list project", () => {
  const listProject = guideExample("/resources/how-to-measure-a-book-launch-campaign").path;
  for (const path of paths) {
    const html = projectHtml(template, origin, path);
    const work = projectInfo(origin, path).schema["@graph"][1];
    if (path !== listProject) {
      assert.equal(work.citation, undefined);
      assert.ok(!html.includes("goodreads.com/list/"));
      continue;
    }
    const pages = studyFor(path).readingLists.pages;
    assert.equal(new Set(pages.map(([href]) => href)).size, 3);
    assert.deepEqual(work.citation.map(source => source.url), pages.map(([href]) => href));
    for (const [href,label] of pages) {
      assert.equal(new URL(href).origin, "https://www.goodreads.com");
      assert.ok(html.includes('<a href="' + href + '">' + label + '</a>'));
    }
    assert.doesNotMatch(html, /#1\b|#4\b|aggregateRating|reviewCount/);
  }
});
