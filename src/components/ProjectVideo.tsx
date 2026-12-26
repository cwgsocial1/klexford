import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { DriveVideo } from "./DriveVideo";
import { type DisplayWork, contentClient, portfolioVideoBucket } from "../lib/portfolio";

export function ProjectVideo({ item }: { item: DisplayWork }) {
  const [playing, setPlaying] = useState(false);
  const [broken, setBroken] = useState(false);
  const poster = (!broken && item.thumbnailUrl) || item.image || "/images/studio.jpg";
  if (!playing) return <button type="button" onClick={() => setPlaying(true)}
    aria-label={"Play video for " + item.title}
    className="group relative grid aspect-video w-full place-items-center overflow-hidden rounded-xl bg-ink">
    <img alt="" loading="lazy" src={poster} onError={() => setBroken(true)}
      className="absolute inset-0 h-full w-full object-cover opacity-80"/>
    <span className="relative grid h-14 w-14 place-items-center rounded-full bg-white text-brand-600 shadow-lg ring-8 ring-white/20 motion-safe:transition-transform group-hover:scale-110">
      <Play aria-hidden="true" size={24} fill="currentColor" className="ml-1"/>
    </span>
  </button>;
  if (item.drive_url) return <DriveVideo link={item.drive_url} title={item.title}/>;
  return item.video_path ? <UploadedVideo path={item.video_path} title={item.title} poster={poster}/> : null;
}

function UploadedVideo({ path, title, poster }: { path: string; title: string; poster: string }) {
  const [url, setUrl] = useState("");
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    void contentClient().storage.from(portfolioVideoBucket).createSignedUrl(path, 3600)
      .then(({ data, error }) => {
        if (!active) return;
        if (error || !data) setFailed(true);
        else setUrl(data.signedUrl);
      }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [path, retry]);
  if (failed) return <p role="alert">Video unavailable. <button className="line-link" onClick={() => {
    setUrl(""); setFailed(false); setRetry(n => n + 1);
  }}>Retry video</button></p>;
  return url ? <video aria-label={title} controls autoPlay playsInline preload="metadata" poster={poster || undefined}
    className="mx-auto max-h-[75vh] w-full rounded-xl bg-black" src={url} onError={() => setFailed(true)}/>
    : <p role="status">Loading video…</p>;
}
