import { useRef, useState } from "react";
import { database, useWorkspaceData } from "../lib/operations";

async function preparePortrait(file: File) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 8 * 1024 * 1024)
    throw new Error("Choose a JPG, PNG or WebP image up to 8 MB.");
  const image = new Image();
  const url = URL.createObjectURL(file);
  try {
    image.src = url;
    await image.decode();
    const side = Math.min(image.naturalWidth, image.naturalHeight);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = Math.min(side, 320);
    const ctx = canvas.getContext("2d");
    if (!ctx || !side) throw new Error("This image could not be opened.");
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, (image.naturalWidth-side)/2, (image.naturalHeight-side)/2, side, side, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.85).split(",")[1];
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function ExpertPortrait({ id }: { id: string }) {
  const current = useWorkspaceData("portrait:" + id, async () => {
    const { data, error } = await database().from("profiles").select("portrait").eq("id", id).single();
    if (error) throw error;
    return data.portrait as string | null;
  });
  const [pending, setPending] = useState("");
  const [saved, setSaved] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const photo = pending || saved || current.data;
  async function choose(file?: File) {
    if (!file) return;
    setBusy(true);
    setPending("");
    setMessage("");
    try { setPending(await preparePortrait(file)); }
    catch (error) { setMessage(error instanceof Error ? error.message : "Choose another image."); }
    finally { setBusy(false); }
  }
  async function save() {
    setBusy(true);
    setMessage("");
    try {
      const { error } = await database().rpc("save_expert_portrait", { jpeg: pending });
      if (error) throw error;
      setSaved(pending);
      setPending("");
      if (input.current) input.current.value = "";
      setMessage("Profile photo saved.");
    } catch { setMessage("Your photo could not be saved. Please try again."); }
    finally { setBusy(false); }
  }
  return <section className="access-panel space-y-3">
    <h2 className="text-xl font-semibold">Professional photo</h2>
    <p className="text-sm">This photo appears beside your name in the public Team &amp; Experts directory when your profile is listed.</p>
    {photo && <img src={"data:image/jpeg;base64," + photo} alt="Your profile photo" width={112} height={112} className="rounded-full"/>}
    <label className="block text-sm">Choose a JPG, PNG or WebP photo up to 8 MB
      <input className="mt-2 block max-w-full" type="file" ref={input} disabled={busy} accept="image/jpeg,image/png,image/webp" onChange={e => void choose(e.target.files?.[0])}/>
    </label>
    <button type="button" disabled={busy || !pending} className="btn-primary disabled:opacity-50" onClick={save}>Save photo</button>
    <p role="status">{message || (busy ? "Processing photo…" : current.error ? "Your current photo could not be loaded." : "")}</p>
  </section>;
}
