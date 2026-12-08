import { useState } from "react";
import { database, useWorkspaceData } from "../lib/operations";

export default function ExpertBio({ id }: { id: string }) {
  const current = useWorkspaceData("bio:" + id, async () => {
    const { data, error } = await database().from("profiles").select("bio").eq("id", id).single();
    if (error) throw error;
    return data.bio as string;
  });
  const [edited, setEdited] = useState<string>();
  const [saved, setSaved] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const original = saved ?? current.data;
  const bio = edited ?? original ?? "";
  async function save() {
    if (busy || original === undefined) return;
    setBusy(true);
    setMessage("");
    const next = bio.trim();
    try {
      const { error } = await database().rpc("save_expert_bio", { previous_bio: original, new_bio: next });
      if (error) {
        setMessage(error.code === "P0001" ? "Your bio or account access changed. Copy your edits and refresh before saving." : "Could not save your bio. Please try again.");
        return;
      }
      setEdited(undefined);
      setSaved(next);
      setMessage("Bio saved.");
    } catch {
      setMessage("Could not save your bio. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return <section className="access-panel space-y-3">
    <h2 className="text-xl font-semibold"><label htmlFor="expert-bio">Professional bio</label></h2>
    <p id="bio-help" className="text-sm">Your bio appears on your public Team &amp; Experts listing.</p>
    {current.error ? <p role="alert">Could not load your bio. <button onClick={current.reload} className="underline">Try again</button></p> :
      <><textarea id="expert-bio" aria-describedby="bio-help bio-count" rows={5} maxLength={600}
        className="block w-full rounded-lg border p-3" value={bio} disabled={busy || original === undefined}
        onChange={event => { setEdited(event.target.value); setMessage(""); }}/>
        <p id="bio-count" className="text-sm">{bio.length}/600 characters</p>
        <button type="button" onClick={save} disabled={busy || original === undefined || bio.trim() === original}
          className="btn-primary disabled:opacity-50">{busy ? "Saving…" : "Save bio"}</button></>}
    <p role="status">{message}</p>
  </section>;
}
