// This preview models elapsed time before a booking. It never accesses a CRM.
export const bookingCities: ReadonlyArray<readonly [string, string]> = [
  ["Albuquerque, US", "America/Denver"],
  ["New York, US", "America/New_York"],
  ["Chicago, US", "America/Chicago"],
  ["Phoenix, US", "America/Phoenix"],
  ["Los Angeles, US", "America/Los_Angeles"],
  ["Anchorage, US", "America/Anchorage"],
  ["Honolulu, US", "Pacific/Honolulu"],
  ["Toronto / Montréal, Canada", "America/Toronto"],
  ["Halifax, Canada", "America/Halifax"],
  ["St. John’s, Canada", "America/St_Johns"],
  ["Winnipeg, Canada", "America/Winnipeg"],
  ["Regina, Canada", "America/Regina"],
  ["Calgary, Canada", "America/Edmonton"],
  ["Vancouver, Canada", "America/Vancouver"],
  ["Lagos, Nigeria", "Africa/Lagos"],
  ["London, UK", "Europe/London"],
  ["Paris, France", "Europe/Paris"],
  ["Sydney, Australia", "Australia/Sydney"],
  ["UTC", "UTC"]
];

export const reminderOffsets = [
  ["Appointment", 0],
  ["24 hours before", 1440],
  ["1 hour before", 60],
  ["15 minutes before", 15]
] as const;

const minute = 60_000;
const day = 1440 * minute;

// A local date and time may occur twice or never during a clock change.
// Sample the offsets on either side, then keep only instants that round-trip.
export function localBookingInstants(date: string, time: string, zone: string): number[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return [];
  const stamp = Date.parse(date + "T" + time + ":00Z");
  if (!Number.isFinite(stamp) || new Date(stamp).toISOString().slice(0,10) !== date) return [];
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit"
  });
  const wallTime = (instant: number) => {
    const values = Object.fromEntries(formatter.formatToParts(instant).map(p => [p.type, Number(p.value)]));
    return Date.UTC(values.year, values.month-1, values.day, values.hour, values.minute);
  };
  const offsets = new Set([stamp-day, stamp, stamp+day].map(t => wallTime(t)-t));
  return [...offsets].map(offset => stamp-offset).filter(t => wallTime(t) === stamp).sort((a,b) => a-b);
}

export function reminderSchedule(date: string, time: string, team: string, customer: string) {
  if (!date || !time) return { error: "Enter the date and time shown on the team calendar." };
  if (date < "2000-01-01" || date > "2099-12-31") return { error: "Choose a date from 2000 through 2099." };
  try {
    const instants = localBookingInstants(date, time, team);
    if (!instants.length) return { error: "That local time does not exist. Check the date or choose a time outside the clock change." };
    if (instants.length > 1) return { error: "This time occurs twice when clocks move back. Choose an unambiguous time or verify the UTC offset on the booking." };
    const display = (zone: string) => new Intl.DateTimeFormat("en-US", {
      timeZone: zone, weekday: "short", month: "short", day: "numeric", year: "numeric",
      hour: "numeric", minute: "2-digit", timeZoneName: "short"
    });
    const a = display(team), b = display(customer);
    return { rows: reminderOffsets.map(([label, minutes]) => {
      const instant = instants[0] - minutes * minute;
      return {label, instant, team: a.format(instant), customer: b.format(instant)};
    }) };
  } catch {
    return {error: "This browser cannot resolve one of these time zones. Try another city or an updated browser."};
  }
}

type Slot = { date: string; time: string };
type ScheduleRow = NonNullable<ReturnType<typeof reminderSchedule>["rows"]>[number];
type ReminderAction = "Verify first" | "Check history" | "Skip" | "Cancel" | "Keep";

// Compare the actual instants. Two rows at the same time can belong to different
// bookings, and a minute-precision change cannot establish which action ran first.
export function compareReschedule(original: Slot, changed: Slot, replacement: Slot, team: string, customer: string) {
  const before = reminderSchedule(original.date, original.time, team, customer);
  if (!before.rows) return { error: "Original appointment. " + before.error };
  const at = reminderSchedule(changed.date, changed.time, team, customer);
  if (!at.rows) return { error: "Time of change. " + at.error };
  const after = reminderSchedule(replacement.date, replacement.time, team, customer);
  if (!after.rows) return { error: "New appointment. " + after.error };

  const change = at.rows[0];
  if (before.rows[0].instant === after.rows[0].instant) {
    return { error: "Choose a new appointment that differs from the original one." };
  }
  if (change.instant >= Math.min(before.rows[0].instant, after.rows[0].instant)) {
    return { error: "Enter a change time before both appointments. You can move the booking earlier or later." };
  }

  function actionFor(instant: number, isOriginal: boolean): ReminderAction {
    if (instant === change.instant) return "Verify first";
    if (instant < change.instant) return isOriginal ? "Check history" : "Skip";
    return isOriginal ? "Cancel" : "Keep";
  }

  const plan = (rows: ScheduleRow[], isOriginal: boolean) => ({
    appointment: rows[0],
    reminders: rows.slice(1).map(row => ({ ...row, action: actionFor(row.instant, isOriginal) }))
  });
  return { change, original: plan(before.rows, true), replacement: plan(after.rows, false) };
}
