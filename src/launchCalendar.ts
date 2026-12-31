export const calendarId = "launch-calendar";
export const calendarLink = "/tools/book-launch-checklist#" + calendarId;
export const calendarLabel = "Build a US and Canada book launch calendar";
export const calendarHeading = "Book launch calendar";
export const calendarIntro = "Enter a release date for the United States, Canada or both. Get five tasks per launch, from choosing a trailer scene to reviewing the first week.";
export const calendarExample = "If the US edition launches on March 9 and the Canadian edition on March 23, two tasks fall on March 9. Check that US readers can buy the book and review the Canadian trailer while the Canadian edition is still on preorder.";

export const territories = [
  { code: "US", name: "United States", currency: "USD" },
  { code: "CA", name: "Canada", currency: "CAD" }
] as const;
type Territory = typeof territories[number];
export type Market = Territory["code"];
export type ReleaseDates = Record<Market, string>;
export const emptyReleases: ReleaseDates = { US: "", CA: "" };

export const milestones = [
  { offset: -28, title: "Choose the opening scene", detail: "Pick a scene that leaves readers with a question. Decide where the trailer will send them and record your current weekly sample requests." },
  { offset: -14, title: "Review the trailer and sample", detail: "Watch the trailer on a phone with the sound off. Check the captions, cover and closing frame. Ask a reader to find the sample in the right language." },
  { offset: -2, title: "Test the store link", detail: "Open the link from the announcement. Confirm the edition, release date and price in {currency}. Match the trailer’s closing line to the store’s buy or preorder button." },
  { offset: 0, title: "Confirm the release", detail: "Check that readers can buy the right edition for the advertised {currency} price. If the store still shows a preorder, hold the launch announcement for this market." },
  { offset: 7, title: "Review the first week", detail: "Compare sample requests with the week before your campaign. Which link brought more readers, the trailer or the newsletter? Record sales separately." }
] as const;

// These are calendar dates, independent of the device time zone and clock changes.
const shiftDay = (date: string, days: number) => {
  const day = new Date(date + "T00:00:00Z");
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
};

export function isReleaseDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && value >= "1900-01-01" && value <= "9998-12-31" &&
    Number.isFinite(Date.parse(value + "T00:00:00Z")) && shiftDay(value, 0) === value;
}

export function exampleReleases(today: string): ReleaseDates {
  const first = shiftDay(today, 35);
  // The first Tuesday at least five weeks from today.
  const US = shiftDay(first, (9 - new Date(first + "T00:00:00Z").getUTCDay()) % 7);
  return { US, CA: shiftDay(US, 14) };
}

export interface LaunchEvent {
  market: Territory;
  date: string;
  release: string;
  offset: number;
  title: string;
  detail: string;
}

export function launchEvents(dates: ReleaseDates, filter: Market | "both" = "both"): LaunchEvent[] {
  if (territories.some(({ code }) => dates[code] && !isReleaseDate(dates[code]))) return [];
  return territories.flatMap(market => {
    if (filter !== "both" && market.code !== filter) return [];
    const release = dates[market.code];
    if (!release) return [];
    return milestones.map(step => ({
      market, release, offset: step.offset, date: shiftDay(release, step.offset),
      title: step.title, detail: step.detail.replace("{currency}", market.currency)
    }));
  }).sort((a, b) => a.date.localeCompare(b.date) || b.offset - a.offset);
}

export function calendarNotes(events: LaunchEvent[]) {
  return [calendarHeading + " | Klexford", ...events.flatMap(e => [
    "", "[ ] " + e.date + " · " + e.market.name + " · " + e.title, e.detail
  ])].join("\n");
}

// iCalendar text values escape punctuation. Fold without splitting a UTF-8 character.
function field(name: string, text: string) {
  const encoder = new TextEncoder();
  const value = text.replace(/([\\,;])/g, "\\$1").replace(/\r\n?|\n/g, "\\n");
  let result = name + ":", bytes = result.length;
  for (const char of value) {
    const length = encoder.encode(char).length;
    if (bytes + length > 75) {
      result += "\r\n ";
      bytes = 1;
    }
    result += char;
    bytes += length;
  }
  return result;
}

export function calendarFile(events: LaunchEvent[], created = new Date()) {
  const stamp = created.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const day = (value: string) => value.replace(/-/g, "");
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Klexford//Book Launch Calendar//EN",
    ...events.flatMap(e => [
      "BEGIN:VEVENT",
      "UID:book-" + e.market.code + "-" + day(e.release) + "-" + (e.offset + 28) + "@klexford.com",
      "DTSTAMP:" + stamp, "DTSTART;VALUE=DATE:" + day(e.date),
      "DTEND;VALUE=DATE:" + day(shiftDay(e.date, 1)), "TRANSP:TRANSPARENT",
      field("SUMMARY", e.market.name + " book launch · " + e.title),
      field("DESCRIPTION", e.detail), "END:VEVENT"
    ]),
    "END:VCALENDAR", ""
  ].join("\r\n");
}
