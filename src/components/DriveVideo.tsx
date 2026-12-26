import { drivePreview } from "../lib/drive";

export function DriveVideo({ link, title }: { link: string; title: string }) {
  const src = drivePreview(link);
  if (!src) return null;
  return <div className="mb-4">
    <iframe className="aspect-video w-full rounded-lg border-0 bg-black" src={src}
      title={title} loading="lazy" allowFullScreen referrerPolicy="no-referrer"/>
    <a className="mt-2 inline-block text-sm underline" href={src.replace("/preview", "/view")}
      target="_blank" rel="noopener noreferrer">Watch on Google Drive ↗</a>
  </div>;
}
