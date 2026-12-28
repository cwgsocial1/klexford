import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, Download } from "lucide-react";
import {
  freshReadings, markets, notes, outcomes, question, summarize, topics, visibility,
  type Outcome, type Reading, type Topic
} from "../visibilityCheck";

const input = "mt-2 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-base font-normal text-slate-900 focus:ring-2 focus:ring-blue-500";
const control = "inline-flex items-center gap-2 rounded-md py-2 text-sm font-semibold underline underline-offset-4 disabled:opacity-50";

function CopyQuestion({text}:{text:string}) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch { setStatus("Select and copy the text above"); }
  }
  return <button type="button" disabled={!text} className={control} onClick={copy} aria-live="polite">
    {status === "Copied" ? <Check size={16} aria-hidden/> : <Copy size={16} aria-hidden/>}
    {status || "Copy question"}
  </button>;
}

function localDate() {
  const now = new Date();
  return [now.getFullYear(), String(now.getMonth()+1).padStart(2,"0"), String(now.getDate()).padStart(2,"0")].join("-");
}

export function DiscoveryWorksheet() {
  const [topic, setTopic] = useState<Topic>(topics[0]);
  const [custom, setCustom] = useState("");
  const [services, setServices] = useState(() => topics.map(() => ""));
  const [allRows, setAllRows] = useState(() => topics.map(() => freshReadings()));
  const current = topics.indexOf(topic);
  const rows = allRows[current];
  const service = services[current];
  const used = rows.some(row => row.outcome !== "pending" || row.source.trim());
  const [confirm, setConfirm] = useState(false);
  function replace(next: Reading[]) {
    setAllRows(old => old.map((list,i) => i === current ? next : list));
    setConfirm(false);
  }
  function edit(index:number, change: Partial<Reading>) {
    replace(rows.map((row,i) => i === index ? {...row,...change} : row));
  }
  function download() {
    const date = localDate();
    const report = notes(topic,rows,custom,service,date);
    const href = URL.createObjectURL(new Blob([report], {type:"text/plain;charset=utf-8"}));
    const a = document.createElement("a");
    a.href = href;
    a.download = "ai-visibility-" + date + ".txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(href), 10000);
  }
  return <section id="compare-answers" aria-labelledby="compare-heading" className="container-x scroll-mt-28 py-14 text-slate-900">
    <div className="max-w-4xl">
      <p className="kicker"><i/>Manual worksheet</p>
      <h2 className="mt-4 text-3xl font-semibold" id="compare-heading">{visibility.heading}</h2>
      <ol className="mt-5 list-decimal space-y-2 pl-5 leading-7">
        {visibility.steps.map(step => <li key={step}>{step}</li>)}
      </ol>
      <p className="mt-4 text-sm leading-6 text-slate-600">You run the searches yourself. Your entries stay on this page and clear when you leave. Download your notes first.</p>
    </div>
    <div className="mt-7 grid gap-4 md:grid-cols-2">
      <label className="min-w-0 font-semibold">Question topic
        <select className={input} value={topic} onChange={e=>{setTopic(e.currentTarget.value as Topic);setConfirm(false);}}>
          {topics.map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
      <label className="min-w-0 font-semibold">AI service and mode (optional)
        <input autoComplete="off" className={input} maxLength={80} placeholder="e.g. Gemini Auto" value={service} onChange={e=>{ const value = e.currentTarget.value; setServices(old => old.map((s,i) => i === current ? value : s)); }}/>
      </label>
      {topic === topics[2] && <label className="font-semibold md:col-span-2">What would someone look for?
        <input autoComplete="off" className={input} maxLength={160} placeholder="e.g. a website designer for a cleaning company" readOnly={used} value={custom} onChange={e=>setCustom(e.currentTarget.value)}/>
        <span className="mt-1 block text-sm font-normal">{used ? "Clear the results below to edit this topic." : "Leave out the country and your name."}</span>
      </label>}
    </div>
    <div className="mt-7 grid gap-5 lg:grid-cols-3">
      {markets.map((market,i)=>{
        const prompt = question(topic,market,custom);
        return <section aria-label={market} key={market} className="flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="text-xl font-semibold">{market}</h3>
          <p className="mt-3 flex-1 break-words text-base leading-6 [overflow-wrap:anywhere]" style={{userSelect:"text"}}>{prompt || "Enter your topic above to build a question."}</p>
          <div className="my-3"><CopyQuestion key={prompt} text={prompt}/></div>
          <label className="text-sm font-semibold">Result for {market}
            <select className={input} disabled={!prompt} value={rows[i].outcome} onChange={e=>edit(i,{outcome:e.currentTarget.value as Outcome})}>
              {Object.entries(outcomes).map(([value,label])=><option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label className="mt-4 text-sm font-semibold">Source or note (optional)
            <input className={input} disabled={!prompt} maxLength={500} autoComplete="off" value={rows[i].source} onChange={e=>edit(i,{source:e.currentTarget.value})} placeholder="Public URL or observation"/>
          </label>
        </section>;
      })}
    </div>
    <div className="mt-6 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-ink p-6 text-white">
      <div><p role="status" className="text-lg font-semibold">{summarize(rows)}</p>
        <p className="mt-1 text-sm">Only usable answers count. Results are separate for each topic.</p></div>
      <div className="flex flex-wrap items-center gap-x-5">
        <button type="button" className={control} disabled={!used} onClick={download}><Download size={16} aria-hidden/>Download notes</button>
        {confirm ? <>
          <button type="button" className={control} onClick={()=>replace(freshReadings())}>Confirm clear</button>
          <button type="button" className={control} onClick={()=>setConfirm(false)}>Cancel</button>
        </> : <button type="button" className={control} disabled={!used} onClick={()=>setConfirm(true)}>Clear results</button>}
      </div>
    </div>
    <div className="mt-6 max-w-4xl space-y-2 text-base leading-7">
      <h3 className="font-semibold">What counts as a citation?</h3>
      <p>{visibility.example}</p><p>{visibility.limit}</p>
      <h3 className="pt-3 font-semibold">What if my name is missing?</h3>
      <p>{visibility.next}</p>
      <Link to={visibility.caseStudy} className={control}>{visibility.studyLabel}</Link>
    </div>
  </section>;
}
