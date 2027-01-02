import test from "node:test";
import assert from "node:assert/strict";
import { compareReschedule, reminderSchedule, bookingCities } from "../src/lib/appointmentTimes.ts";
import { appointmentExamples } from "../src/departmentGuides.ts";

const slot = (time, date = "2027-01-12") => ({date, time});
const preview = (original = slot("09:00"), change = slot("08:30"), next = slot("11:00"),
  team = "America/Denver", customer = "America/Toronto") =>
  compareReschedule(original, change, next, team, customer);
const actions = plan => plan.reminders.map(row => row.action);

test("Albuquerque to Toronto example separates elapsed reminders from future ones", () => {
  const { original, change, replacement } = preview();
  assert.deepEqual(actions(original), ["Check history", "Check history", "Cancel"]);
  assert.deepEqual(actions(replacement), ["Skip", "Keep", "Keep"]);
  assert.match(change.customer, /10:30 AM/);
  assert.match(original.reminders[2].team, /8:45 AM/);
  assert.match(replacement.appointment.customer, /1:00 PM/);
  assert.match(replacement.reminders[1].customer, /12:00 PM/);
  assert.match(replacement.reminders[2].customer, /12:45 PM/);
});

test("A booking brought forward can have fewer remaining reminders than the old one", () => {
  const { original, replacement } = preview(slot("11:00"), slot("08:50"), slot("09:00"));
  assert.deepEqual(actions(original), ["Check history", "Cancel", "Cancel"]);
  assert.deepEqual(actions(replacement), ["Skip", "Skip", "Skip"]);
});

test("A change more than a day in advance replaces all three reminders", () => {
  const { original, replacement } = preview(undefined, slot("23:59", "2027-01-10"), slot("12:00", "2027-02-01"));
  assert.deepEqual(actions(original), ["Cancel", "Cancel", "Cancel"]);
  assert.deepEqual(actions(replacement), ["Keep", "Keep", "Keep"]);
  assert.match(replacement.reminders[0].customer, /Jan 31/);
});

test("Same-minute actions need verification on either schedule at all three offsets", () => {
  const instants = [slot("09:00", "2027-01-11"), slot("08:00"), slot("08:45")];
  for (const [i, change] of instants.entries()) {
    assert.equal(actions(preview(slot("09:00"), change, slot("11:00")).original)[i], "Verify first");
    assert.equal(actions(preview(slot("11:00"), change, slot("09:00")).replacement)[i], "Verify first");
  }
});

test("Identical reminder timestamps do not merge two distinct booking versions", () => {
  const { original, replacement } = preview(slot("09:00"), slot("08:30"), slot("09:45"));
  assert.equal(original.reminders[2].instant, replacement.reminders[1].instant);
  assert.equal(original.reminders[2].action, "Cancel");
  assert.equal(replacement.reminders[1].action, "Keep");
});

test("An unchanged or already started appointment does not produce recommendations", () => {
  assert.match(preview(undefined, undefined, slot("09:00")).error, /differs/);
  for (const time of ["09:00", "09:01", "11:00"]) {
    for (const [a, b] of [["09:00","11:00"], ["11:00","09:00"]]) {
      assert.match(preview(slot(a), slot(time), slot(b)).error, /before both/);
    }
  }
});

test("All inputs reject incomplete, impossible, skipped and repeated local times", () => {
  for (const [value, reason] of [
    [slot(""), /Enter the date/], [slot("15:00",""), /Enter the date/],
    [slot("14:00","2027-02-29"), /does not exist/], [slot("10:00","2100-01-01"), /2099/],
    [slot("02:30","2027-03-14"), /does not exist/], [slot("01:30","2027-11-07"), /occurs twice/]
  ]) {
    for (const index of [0,1,2]) {
      const args = [undefined,undefined,undefined];
      args[index] = value;
      const result = preview(...args);
      assert.match(result.error, reason);
      assert.equal(result.original, undefined);
    }
  }
  assert.match(preview(undefined, undefined, undefined, "No/Such_City").error, /time zones/);
});

test("Elapsed hours cross both clock changes in Denver, independent of browser zone", () => {
  for (const [prior, date, local] of [
    ["2027-03-13","2027-03-14",/8:00 AM/],
    ["2027-11-06","2027-11-07",/10:00 AM/]
  ]) {
    const { replacement } = preview(slot("12:00", date), slot("09:00", prior), slot("09:00", date));
    assert.equal(replacement.appointment.instant - replacement.reminders[0].instant, 86400000);
    assert.match(replacement.reminders[0].team, local);
    assert.equal(replacement.reminders[0].action, date.includes("-03-") ? "Skip" : "Keep");
  }
});

test("All three existing examples retain their schedule, including the half-hour offset", () => {
  for (const { team, customer, date, time } of appointmentExamples) {
    const { original } = preview(slot(time, date), slot("08:30", date), slot("11:00", date), team, customer);
    const expected = reminderSchedule(date, time, team, customer).rows;
    assert.deepEqual(original.appointment, expected[0]);
    assert.deepEqual(original.reminders.map(({action, ...row}) => row), expected.slice(1));
    if (customer === "America/St_Johns") assert.match(original.reminders[1].customer, /9:30 AM/);
  }
});

test("Changing the customer city never changes which reminders are due", () => {
  for (const [, city] of bookingCities) {
    const { original, replacement } = preview(undefined, undefined, undefined, "America/Denver", city);
    assert.deepEqual(actions(original), ["Check history", "Check history", "Cancel"]);
    assert.deepEqual(actions(replacement), ["Skip", "Keep", "Keep"]);
  }
});
