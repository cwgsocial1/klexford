import { useRef, useState } from "react";
import { CalendarDays, Download } from "lucide-react";
import {
  calendarId, calendarHeading, calendarIntro, calendarExample, calendarNotes, calendarFile,
  emptyReleases, exampleReleases, isReleaseDate, launchEvents, territories,
  type LaunchEvent, type Market, type ReleaseDates
} from "../launchCalendar";

const displayDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC", month: "short", day: "numeric", year: "numeric"
});

function localDay() {
  const now = new Date();
  return [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, "0")).join("-");
}

function download(events: LaunchEvent[], format: "ics" | "txt") {
  if (!events.length) return;
  const isCalendar = format === "ics";
  const content = isCalendar ? calendarFile(events) : calendarNotes(events) + "\n";
  const type = isCalendar ? "text/calendar" : "text/plain";
  const file = new Blob([content], { type: type + ";charset=utf-8" });
  const markets = [...new Set(events.map(e => e.market.code))].sort().join("-");
  const link = document.createElement("a");
  link.download = "Klexford-book-launch-" + markets + "." + format;
  link.href = URL.createObjectURL(file);
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

export function LaunchCalendar() {
  const inputs = useRef<Partial<Record<Market, HTMLInputElement | null>>>({});
  const [dates, setDates] = useState(emptyReleases);
  const [errors, setErrors] = useState<Market[]>([]);
  const [filter, setFilter] = useState<Market | "both">("both");
  const [sample, setSample] = useState(false);

  // Let the browser keep incomplete year/month/day edits until the date is valid.
  function readDates() {
    const next = { ...emptyReleases };
    const invalid: Market[] = [];
    for (const { code } of territories) {
      const input = inputs.current[code];
      if (!input) continue;
      next[code] = input.value;
      if (!input.validity.valid || (input.value && !isReleaseDate(input.value))) invalid.push(code);
    }
    setDates(next);
    setErrors(invalid);
    setFilter("both");
    setSample(false);
  }

  function fill(next: ReleaseDates, example: boolean) {
    for (const { code } of territories) {
      const input = inputs.current[code];
      if (input) input.value = next[code];
    }
    setDates(next);
    setErrors([]);
    setFilter("both");
    setSample(example);
    if (!example) inputs.current.US?.focus();
  }

  const empty = !dates.US && !dates.CA && !errors.length;
  const events = errors.length ? [] : launchEvents(dates, filter);
  const today = localDay();
  const past = events.filter(e => e.date < today).length;
  const label = events.length > 5 ? "both countries" : events[0]?.market.name;
  const filters = [{ code: "both", name: "Both" } as const, ...territories];

  return <section id={calendarId} aria-labelledby="launch-heading" className="mt-12 scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-5 sm:p-8">
    <h2 id="launch-heading" className="flex items-center gap-3">
      <CalendarDays className="shrink-0 text-brand-500" size={26} aria-hidden="true"/>{calendarHeading}
    </h2>
    <p>{calendarIntro}</p>
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      {territories.map(({ code, name, currency }) => <label key={code} className="min-w-0 text-sm font-semibold">
        {name} release date <span className="font-normal text-slate-600">({currency})</span>
        <input type="date" min="1900-01-01" max="9998-12-31" autoComplete="off"
          ref={node => { inputs.current[code] = node; }} onInput={readDates}
          aria-invalid={errors.includes(code)} aria-describedby={errors.includes(code) ? "launch-error" : undefined}
          className="mt-2 block min-h-12 w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-base font-normal"/>
      </label>)}
    </div>
    {errors.length > 0 && <p id="launch-error" role="alert" className="mt-3 rounded-lg bg-brand-50 p-3">
      Complete or clear the date for {territories.filter(m => errors.includes(m.code)).map(m => m.name).join(" and ")}.
    </p>}
    <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 text-sm">
      <span className="text-slate-600">Dates stay on your device.</span>
      <button type="button" className="py-2 font-semibold underline underline-offset-4"
        onClick={() => empty ? fill(exampleReleases(localDay()), true) : fill(emptyReleases, false)}>
        {empty ? "Use sample dates" : "Clear dates"}
      </button>
    </div>
    {empty && <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm">{calendarExample}</p>}
    {dates.US && dates.CA && !errors.length && <div role="group" aria-label="Countries to view and download" className="mt-5 flex flex-wrap gap-2">
      {filters.map(({ code, name }) => <button key={code} type="button" aria-pressed={filter === code}
        onClick={() => setFilter(code)} className={"rounded-full px-4 py-2 text-sm font-semibold " +
          (filter === code ? "bg-ink text-white" : "bg-slate-100 text-ink hover:bg-slate-200")}>{name}</button>)}
    </div>}
    <div aria-live="polite" aria-atomic="true">
      {events.length > 0 && <h3 className="mt-5 text-lg font-semibold">
        {sample && "Sample dates · "}{events.length} tasks for {label}{past > 0 && " · " + past + " in the past"}
      </h3>}
    </div>
    {events.length > 0 && <>
      <div className="my-4 flex flex-wrap gap-3">
        <button type="button" className="btn-primary" onClick={() => download(events, "ics")}><Download size={17} aria-hidden="true"/>Calendar (.ics)</button>
        <button type="button" className="btn-ghost" onClick={() => download(events, "txt")}>Checklist (.txt)</button>
      </div>
      <p className="text-sm">The calendar adds all-day events without alerts. If you change dates after importing, remove the old entries before importing again.</p>
      <ol className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
        {events.map(e => <li key={e.market.code + "/" + e.offset}>
          <details>
            <summary className="cursor-pointer py-2 text-sm font-semibold text-ink">
              <time dateTime={e.date}>{displayDate.format(new Date(e.date + "T00:00:00Z"))}</time>
              <span className="ml-2 text-brand-600">{e.market.name}</span>
              <span className="mt-1 block pl-4 text-base">{e.title}</span>
            </summary>
            <p className="pb-3 pl-4 text-sm">{e.detail}</p>
          </details>
        </li>)}
      </ol>
    </>}
  </section>;
}
