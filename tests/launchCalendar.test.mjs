import test from "node:test";
import assert from "node:assert/strict";
import {
  launchEvents, exampleReleases, isReleaseDate, calendarNotes, calendarFile, emptyReleases
} from "../src/launchCalendar.ts";

const releases = {US:"2027-03-09", CA:"2027-03-23"};
const events = launchEvents(releases);
const now = new Date("2026-12-31T20:21:22.000Z");

test("An empty or malformed date cannot produce a partial download", () => {
  assert.deepEqual(launchEvents(emptyReleases), []);
  for (const CA of ["2027-02-29", "2027-04-31", "0000-01-01", "2026-13-12", "2027-01-02\nBEGIN:EVENT", "2028-2-6", "9999-12-31"]) {
    assert.equal(isReleaseDate(CA), false);
    assert.deepEqual(launchEvents({...releases, CA}), []);
  }
});

test("Five tasks for either country, with the correct currency and no other country's events", () => {
  for (const [code,currency,other] of [["US","USD","CAD"],["CA","CAD","USD"]]) {
    const tasks = launchEvents({...emptyReleases,[code]:releases[code]});
    assert.deepEqual(tasks.map(e => e.offset), [-28,-14,-2,0,7]);
    assert.ok(tasks.every(e => e.market.code === code));
    assert.ok(tasks.filter(e => [-2,0].includes(e.offset)).every(e => e.detail.includes(currency)));
    assert.ok(!calendarNotes(tasks).includes(other));
    assert.ok(!calendarNotes(tasks).includes("{currency}"));
    assert.equal(calendarNotes(tasks).match(/\[ \]/g).length, 5);
  }
});

test("Staggered releases, including a launch and a trailer review on the same day", () => {
  assert.equal(events.length, 10);
  assert.deepEqual(events.filter(e => e.date === releases.US).map(e => [e.market.code,e.offset]), [["US",0],["CA",-14]]);
  assert.deepEqual(events.map(e => e.date), ["2027-02-09","2027-02-23","2027-02-23","2027-03-07","2027-03-09","2027-03-09","2027-03-16","2027-03-21","2027-03-23","2027-03-30"]);
  const reversed = launchEvents({US:releases.CA,CA:releases.US});
  assert.deepEqual(reversed.map(e => e.date), events.map(e => e.date));
  assert.ok(reversed.every((e,i) => e.market.code !== events[i].market.code));
});

test("Simultaneous launches keep both events and ten distinct identifiers", () => {
  const together = launchEvents({CA:releases.US, US:releases.US});
  assert.equal(together.length, 10);
  assert.equal(new Set(together.map(e => e.date)).size, 5);
  const ids = time => calendarFile(together, time).match(/^UID:.+$/gm);
  assert.equal(new Set(ids(now)).size, 10);
  assert.deepEqual(ids(now),ids(new Date("2027-01-01T12:34:56Z")));
});

test("Month and year boundaries, leap years and both North American clock changes", () => {
  const dates = US => launchEvents({...emptyReleases,US}).map(e => e.date);
  assert.deepEqual(dates("2028-03-02"),["2028-02-03","2028-02-17","2028-02-29","2028-03-02","2028-03-09"]);
  assert.deepEqual(dates("2027-01-01"),["2026-12-04","2026-12-18","2026-12-30","2027-01-01","2027-01-08"]);
  assert.equal(dates("2027-11-07").at(-1),"2027-11-14");
  assert.equal(dates("2027-03-14").at(-1),"2027-03-21");
});

test("The example picks a future Tuesday at least five weeks away, then another two weeks later", () => {
  for (let day = 1; day <= 7; day++) {
    const today = "2027-01-0"+day;
    const {US,CA} = exampleReleases(today);
    const lead = (Date.parse(US) - Date.parse(today)) / 86400000;
    assert.ok(lead >= 35 && lead < 42);
    assert.equal(new Date(US).getUTCDay(),2);
    assert.equal(Date.parse(CA)-Date.parse(US),14 * 86400000);
  }
});

test("Calendar exports all-day non-blocking entries with exclusive end dates and UTF-8 folding", () => {
  const ics = calendarFile(events,now);
  assert.ok(ics.endsWith("END:VCALENDAR\r\n"));
  assert.ok(!ics.replaceAll("\r\n","").includes("\n"));
  assert.ok(ics.split("\r\n").every(line => Buffer.byteLength(line) <= 75));
  const blocks = ics.replaceAll("\r\n ","").split("BEGIN:VEVENT\r\n").slice(1);
  assert.equal(blocks.length,events.length);
  blocks.forEach((block,i) => {
    const e = events[i];
    assert.ok(block.includes("DTSTART;VALUE=DATE:"+e.date.replaceAll("-","")+"\r\n"));
    const tomorrow = new Date(Date.parse(e.date)+86400000).toISOString().slice(0,10);
    assert.ok(block.includes("DTEND;VALUE=DATE:"+tomorrow.replaceAll("-","")+"\r\n"));
    assert.ok(block.includes("DTSTAMP:20261231T202122Z\r\n"));
    assert.ok(block.includes("TRANSP:TRANSPARENT\r\n"));
    assert.ok(block.includes(e.title));
    assert.ok(block.includes("DESCRIPTION:"+e.detail.replaceAll(",", "\\,")));
  });
  assert.doesNotMatch(ics,/ATTENDEE|ORGANIZER|VALARM|METHOD:/);
});

test("Punctuation and embedded newlines remain inside a text field", () => {
  const detail = "One, two; three\\four\nBEGIN:VEVENT";
  const ics = calendarFile([{...events[0],detail}],now);
  assert.ok(ics.includes("DESCRIPTION:One\\, two\\; three\\\\four\\nBEGIN:VEVENT\r\n"));
  assert.equal(ics.split("\r\nBEGIN:VEVENT\r\n").length, 2);
});

test("A country filter limits the preview and both exports to the same selected market", () => {
  assert.deepEqual(launchEvents(releases, "both"), events);
  for (const code of ["US","CA"]) {
    const chosen = launchEvents(releases, code);
    const other = code === "US" ? "CA" : "US";
    assert.deepEqual(chosen, events.filter(e => e.market.code === code));
    assert.equal(chosen.length, 5);
    assert.equal(calendarNotes(chosen).match(/\[ \]/g).length, 5);
    assert.equal(calendarFile(chosen).match(/BEGIN:VEVENT/g).length, 5);
    assert.ok(!calendarFile(chosen).includes("UID:book-"+other+"-"));
    assert.deepEqual(launchEvents({...releases, [other]:"2026-02-30"},code), []);
    assert.deepEqual(launchEvents({...releases, [code]:""},code), []);
  }
});
