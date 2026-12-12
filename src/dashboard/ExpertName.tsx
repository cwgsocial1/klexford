import { useEffect, useState } from "react";
import { database } from "../lib/operations";
import { useAuth } from "./PortalContext";

export default function ExpertName({ name }: { name: string }) {
  const { reload } = useAuth();
  // Preserve the original value across background profile refreshes while editing.
  const [draft, setDraft] = useState<{ original: string; value: string }>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (draft?.original === name && draft.value === name) setDraft(undefined);
  }, [name, draft]);
  const value = draft?.value ?? name;
  const next = value.trim();
  const invalid = !next || next.includes("@") || next.length > 160;
  async function save() {
    if (!draft || busy || invalid || next === name) return;
    setBusy(true);
    setMessage("");
    try {
      const { error } = await database().rpc("save_expert_name", {
        previous_name: draft.original, new_name: next,
      });
      if (error) {
        setMessage(error.code === "P0001" ? "Your name or access changed. Copy your edits and refresh before saving." : "Could not save your name. Please try again.");
        return;
      }
      setDraft({ original: next, value: next });
      setMessage("Name saved.");
      reload();
    } catch {
      setMessage("Could not save your name. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return <form className="access-panel space-y-3" onSubmit={event => { event.preventDefault(); void save(); }}>
    <h2 className="text-xl font-semibold"><label htmlFor="expert-name">Display name</label></h2>
    <p id="name-help" className="text-sm">This name appears on your public Team &amp; Experts listing.</p>
    <input id="expert-name" autoComplete="name" required maxLength={160} aria-describedby="name-help name-status"
      className="block w-full rounded-lg border p-3" disabled={busy} value={value}
      onChange={event => { setDraft({ original: draft?.original ?? name, value: event.target.value }); setMessage(""); }}/>
    <button type="submit" disabled={busy || invalid || next === name || next === draft?.original}
      className="btn-primary disabled:opacity-50">{busy ? "Saving…" : "Save name"}</button>
    <p id="name-status" role="status">{invalid ? "Enter a name of up to 160 characters without @." : message}</p>
  </form>;
}
