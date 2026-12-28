import { useState } from "react";
import { appointmentExamples, bookingTimeGuide } from "../departmentGuides";
import { bookingCities, reminderSchedule } from "../lib/appointmentTimes";

export function BookingTimePreview() {
  const [team, setTeam] = useState("America/Denver");
  const [customer, setCustomer] = useState("America/Toronto");
  const [date, setDate] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0,10));
  const [time, setTime] = useState("09:00");
  const schedule = reminderSchedule(date, time, team, customer);
  const activeExample = appointmentExamples.find(item => item.team === team && item.customer === customer &&
    item.date === date && item.time === time);
  const options = bookingCities.map(([city, zone]) => <option key={zone} value={zone}>{city}</option>);
  const cityName = (zone:string) => bookingCities.find(([,id]) => id === zone)?.[0];
  const control = "mt-2 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-base font-normal text-slate-900";
  return <section id="appointment-times" aria-labelledby="appointment-heading" className="scroll-mt-28 space-y-5 rounded-3xl border border-slate-200 bg-slate-50 p-5 sm:p-8">
    <h2 id="appointment-heading" className="text-2xl font-semibold sm:text-3xl">{bookingTimeGuide.title}</h2>
    <p className="leading-7">{bookingTimeGuide.intro}</p>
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
    <a className="block text-sm font-semibold underline underline-offset-4" href={bookingTimeGuide.guide}>{bookingTimeGuide.guideLabel}</a>
  </section>;
}
