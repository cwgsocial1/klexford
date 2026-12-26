import { useState } from "react";
import { Play, Quote } from "lucide-react";
import type { ClientQuote } from "../lib/portfolio";
import { DriveVideo } from "./DriveVideo";
import { drivePreview } from "../lib/drive";

function Film({ item }: { item: ClientQuote }) {
  const [playing, setPlaying] = useState(false);
  const [broken, setBroken] = useState(false);
  const [failed, setFailed] = useState(false);
  const title = "Video testimonial from " + item.client_name;
  const drive = drivePreview(item.drive_url || "");
  if (playing && drive) return <DriveVideo link={drive} title={title}/>;
  const poster = broken ? undefined : item.thumbnailUrl;
  return <div className="relative aspect-video overflow-hidden rounded-xl bg-ink text-white">
    <img src={item.coverUrl || "/images/library.jpg"} alt="" loading="lazy"
      className="absolute inset-0 h-full w-full object-cover opacity-50 blur-sm"/>
    {item.videoUrl && !failed && (playing || !poster) && <video key={playing ? "player" : "preview"}
      aria-label={title} aria-hidden={!playing} playsInline controls={playing} autoPlay={playing}
      preload="metadata" onError={() => setFailed(true)}
      src={item.videoUrl + (playing ? "" : "#t=0.5")}
      className={"absolute inset-0 h-full w-full " + (playing ? "bg-black object-contain" : "object-cover")}/>}
    {!playing && <button type="button" aria-label={"Play " + title} onClick={() => setPlaying(true)}
      className="group absolute inset-0 grid w-full place-items-center focus-visible:outline-offset-[-5px]">
      {poster && <img src={poster} alt="" loading="lazy" onError={() => setBroken(true)}
        className="absolute inset-0 h-full w-full object-cover"/>}
      <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"/>
      <span className="relative grid h-16 w-16 place-items-center rounded-full bg-white text-brand-600 shadow-lg ring-8 ring-white/20 motion-safe:transition-transform group-hover:scale-110">
        <Play size={26} fill="currentColor" className="ml-1"/>
      </span>
      <span className="absolute bottom-4 left-5 text-sm font-semibold">Watch testimonial</span>
    </button>}
    {playing && failed && <button type="button" className="absolute inset-0 w-full bg-ink" onClick={() => setFailed(false)}>Video unavailable. Retry</button>}
  </div>;
}

export default function TestimonialCard({ item }: { item: ClientQuote }) {
  const film = item.videoUrl || drivePreview(item.drive_url || "");
  const [expanded, setExpanded] = useState(false);
  const long = item.quote.length > 280;
  return <figure className="flex min-w-0 flex-col rounded-3xl border border-slate-200 bg-white p-3 shadow-card">
    {film ? <Film item={item}/> :
      <div className="flex items-center gap-4 rounded-xl bg-brand-50 px-6 py-5 text-brand-700">
        <Quote aria-hidden="true" fill="currentColor" size={34}/>
        <span className="text-xs font-semibold uppercase tracking-widest">Client review</span>
      </div>}
    <div className="flex flex-1 flex-wrap items-start gap-5 px-3 py-6 sm:px-5">
      {item.coverUrl && <div className="mx-auto flex aspect-[2/3] w-28 items-center justify-center rounded-lg border border-slate-100 bg-slate-50 p-2">
        <img src={item.coverUrl} alt={"Book cover for " + item.client_name} loading="lazy"
          className="h-full w-full rounded-sm object-contain shadow-md"/>
      </div>}
      {item.quote && <div className="min-w-0 flex-1 basis-48">
        <blockquote className={"whitespace-pre-line break-words leading-relaxed " + (film ? "text-base" : "text-xl")}>
          “{film && long && !expanded ? item.quote.slice(0,280).replace(/\s+\S*$/, "") + "…" : item.quote}”
        </blockquote>
        {film && long && <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}
          className="mt-3 text-sm font-semibold text-brand-700 underline underline-offset-4">{expanded ? "Show less" : "Read full review"}</button>}
      </div>}
    </div>
    <figcaption className="mx-3 flex items-center gap-3 border-t border-slate-200 py-4 sm:mx-5">
      <span aria-hidden="true" className="h-6 w-1 rounded-full bg-brand-500"/>
      <div className="min-w-0 break-words"><strong>{item.client_name}</strong>
        {item.client_title && <span className="block text-sm text-slate-600">{item.client_title}</span>}</div>
    </figcaption>
  </figure>;
}
