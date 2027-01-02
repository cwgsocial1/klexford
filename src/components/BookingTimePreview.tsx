import { useState } from "react";
import { appointmentExamples, bookingTimeGuide, rescheduleGuide } from "../departmentGuides";
import { bookingCities, compareReschedule, reminderSchedule } from "../lib/appointmentTimes";

const cityName = (zone:string) => bookingCities.find(([,id]) => id === zone)?.[0];
const control = "mt-2 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-base font-normal text-slate-900";
const initialMove = { changedTime: "08:30", newTime: "11:00" };
type Move = typeof initialMove & { changedDate?: string; newDate?: string };

const actionStyle = {
  "Check history": "bg-amber-100 text-amber-950",
  "Verify first": "bg-amber-100 text-amber-950",
  Cancel: "bg-brand-50 text-brand-700",
  Keep: "bg-emerald-50 text-emerald-900",
  Skip: "bg-slate-100 text-slate-700"
};

export function BookingTimePreview() {
  const [team, setTeam] = useState("America/Denver");
  const [customer, setCustomer] = useState("America/Toronto");
  const [date, setDate] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0,10));
  const [time, setTime] = useState("09:00");
  const [move, setMove] = useState<Move>(initialMove);
  const schedule = reminderSchedule(date, time, team, customer);
  // Each date follows the original until the visitor edits that field.
  const changed = { date: move.changedDate ?? date, time: move.changedTime };
  const replacement = { date: move.newDate ?? date, time: move.newTime };
  const result = compareReschedule({date, time}, changed, replacement, team, customer);
  const activeExample = appointmentExamples.find(item => item.team === team && item.customer === customer &&
    item.date === date && item.time === time);
  const options = bookingCities.map(([city, zone]) => <option key={zone} value={zone}>{city}</option>);
  return <section id="appointment-times" aria-labelledby="appointment-heading" className="scroll-mt-28 space-y-5 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-8">
    <h2 id="appointment-heading" className="text-2xl font-semibold sm:text-3xl">{bookingTimeGuide.title}</h2>
    <p className="leading-7">{bookingTimeGuide.intro}</p>
    <a className="block text-sm font-semibold underline underline-offset-4" href="#reschedule-test">{rescheduleGuide.link}</a>
    <fieldset className="min-w-0">
      <legend className="mb-2 text-sm font-semibold">{bookingTimeGuide.examples}</legend>
      <div className="flex flex-wrap gap-2">
        {appointmentExamples.map(example => {
          const selected = example === activeExample;
          return <button type="button" key={example.label} aria-pressed={selected}
            className={"min-h-11 max-w-full rounded-lg border px-3 py-2 text-left text-sm font-semibold " +
              (selected ? "border-ink bg-ink text-white" : "border-slate-300 bg-white hover:border-brand-500")}
            onClick={() => {
              setTeam(example.team);
              setCustomer(example.customer);
              setDate(example.date);
              setTime(example.time);
              setMove(initialMove);
            }}>{example.label}</button>;
        })}
      </div>
      {activeExample && schedule.rows && <p className="mt-3 text-sm leading-6 text-slate-700">{activeExample.result}</p>}
    </fieldset>
    <div className="grid gap-4 text-sm font-semibold sm:grid-cols-2">
      <label className="min-w-0">Team time zone
        <select className={control} value={team} onChange={e=>setTeam(e.currentTarget.value)}>{options}</select>
      </label>
      <label className="min-w-0">Customer time zone
        <select className={control} value={customer} onChange={e=>setCustomer(e.currentTarget.value)}>{options}</select>
      </label>
      <label className="min-w-0">Appointment date for the team
        <input className={control} type="date" min="2000-01-01" max="2099-12-31" value={date} onChange={e=>setDate(e.currentTarget.value)}/>
      </label>
      <label className="min-w-0">Appointment time for the team
        <input className={control} type="time" value={time} onChange={e=>setTime(e.currentTarget.value)}/>
      </label>
    </div>
    <div aria-live="polite" aria-atomic="true">
      {schedule.rows ? <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {schedule.rows.map(({label, team: atOffice, customer: atCustomer}) =>
          <div key={label} className="grid gap-3 p-4 sm:grid-cols-[0.8fr_1.3fr_1.3fr] sm:items-center">
            <h3 className="font-semibold">{label}</h3>
            <p><span className="mb-1 block text-xs font-medium text-slate-600">Team · {cityName(team)}</span>{atOffice}</p>
            <p><span className="mb-1 block text-xs font-medium text-slate-600">Customer · {cityName(customer)}</span>{atCustomer}</p>
          </div>
        )}
      </div> : <p className="rounded-xl bg-amber-100 p-4 font-medium text-amber-950">{schedule.error}</p>}
    </div>
    <p className="text-sm leading-6 text-slate-700">{bookingTimeGuide.check}</p>
    <details className="rounded-xl bg-white p-4">
      <summary className="cursor-pointer font-semibold">Why might the reminder arrive at the wrong hour?</summary>
      <p className="mt-3 leading-7">{bookingTimeGuide.example}</p>
      <p className="mt-3 leading-7">{bookingTimeGuide.tip}</p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold underline">{bookingTimeGuide.sources.map(([title,url]) =>
        <a key={url} href={url}>{title}</a>
      )}</div>
    </details>
    <section id="reschedule-test" aria-labelledby="reschedule-heading" className="scroll-mt-28 space-y-4 border-t border-slate-300 pt-6">
      <h3 id="reschedule-heading" className="text-2xl font-semibold">{rescheduleGuide.title}</h3>
      <p className="leading-7">{rescheduleGuide.intro}</p>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm leading-6">
          <a href="#appointment-times" className="font-semibold underline underline-offset-4">Edit original booking and time zones</a>
          {schedule.rows && <p>{schedule.rows[0].team} · {cityName(team)}</p>}
        </div>
        <button type="button" className="min-h-11 rounded-lg border border-brand-500 bg-white px-4 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-50"
          onClick={() => {
            setTeam("America/Denver");
            setCustomer("America/Toronto");
            setDate("2027-01-12");
            setTime("09:00");
            setMove(initialMove);
          }}>Load Albuquerque to Toronto example</button>
      </div>
      <p className="text-sm">Enter both times in the team’s time zone ({cityName(team)}).</p>
      <div className="grid gap-4 text-sm font-semibold sm:grid-cols-2">
        <label className="min-w-0">Date the booking changed
          <input type="date" className={control} min="2000-01-01" max="2099-12-31" value={changed.date} onChange={e=>setMove({...move, changedDate: e.currentTarget.value})}/>
        </label>
        <label className="min-w-0">Time the booking changed
          <input type="time" className={control} value={changed.time} onChange={e=>setMove({...move, changedTime: e.currentTarget.value})}/>
        </label>
        <label className="min-w-0">New appointment date
          <input type="date" className={control} min="2000-01-01" max="2099-12-31" value={replacement.date} onChange={e=>setMove({...move, newDate: e.currentTarget.value})}/>
        </label>
        <label className="min-w-0">New appointment time
          <input type="time" className={control} value={replacement.time} onChange={e=>setMove({...move, newTime: e.currentTarget.value})}/>
        </label>
      </div>
      <div aria-live="polite" className="space-y-4">
        {result.original ? <>
          <p className="text-sm leading-6">Time of change in {cityName(customer)} · {result.change.customer}</p>
          <div className="grid gap-4 md:grid-cols-2">
            {([["Original booking", result.original], ["New booking", result.replacement]] as const).map(([title, plan]) =>
              <div key={title} className="min-w-0 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white text-sm">
                <div className="bg-ink p-4 text-white">
                  <h4 className="mb-2 text-lg font-semibold">{title}</h4>
                  <p>Team · {plan.appointment.team}</p>
                  <p>Customer · {plan.appointment.customer}</p>
                </div>
                {plan.reminders.map(row => <div key={row.label} className="space-y-1 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-semibold">
                    <span>{row.label}</span>
                    <span className={"rounded-lg px-2 py-1 " + actionStyle[row.action]}>{row.action}</span>
                  </div>
                  <p>Team · {row.team}</p>
                  <p>Customer · {row.customer}</p>
                </div>)}
              </div>)}
          </div>
          {[...result.original.reminders, ...result.replacement.reminders].some(row => row.action === "Verify first") &&
            <p className="rounded-lg bg-amber-100 p-3 text-sm text-amber-950">A reminder falls in the same minute as the change. Verify the send log before queuing another message.</p>}
          <p className="text-sm leading-6">{rescheduleGuide.check}</p>
        </> : <p className="rounded-xl bg-amber-100 p-4 font-medium text-amber-950">{result.error}</p>}
      </div>
      <details className="rounded-xl bg-white p-4">
        <summary className="cursor-pointer font-semibold">How do I check this in HighLevel?</summary>
        <p className="mt-3 leading-7">{rescheduleGuide.example}</p>
        <p className="mt-3 leading-7">{rescheduleGuide.workflow}</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold underline">
          {rescheduleGuide.sources.map(([title,url]) => <a key={url} href={url}>{title}</a>)}
        </div>
      </details>
    </section>
    <a className="block text-sm font-semibold underline underline-offset-4" href={bookingTimeGuide.guide}>{bookingTimeGuide.guideLabel}</a>
  </section>;
}
