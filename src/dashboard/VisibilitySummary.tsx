import { database, useWorkspaceData } from "../lib/operations";
import { blockers, type DirectoryProfile } from "./visibility";

export function VisibilitySummary({ canRemove, revision, review }: { canRemove: boolean; revision: number; review: (id: string) => void }) {
  const summary = useWorkspaceData("visibility:" + revision, async () => {
    const approved: DirectoryProfile[] = [];
    let pending = 0;
    let offset = 0;
    while (true) {
      let query = database().from("profiles")
        .select("id,display_name,active,email_verified,has_directory_name", { count: "exact" })
        .eq("role", "expert");
      if (canRemove) query = query.eq("removed", false);
      const { data, error, count } = await query.order("id").range(offset, offset + 499);
      if (error || !data || count === null) throw error;
      for (const profile of data) {
        if (profile.active) approved.push(profile);
        else pending++;
      }
      offset += data.length;
      if (offset >= count) break;
      if (!data.length) throw new Error("Incomplete directory");
    }
    return { total: approved.length, pending, hidden: approved.filter(p => blockers(p).length) };
  });
  if (summary.error) return <p role="alert">Could not load visibility. <button className="underline" onClick={summary.reload}>Retry</button></p>;
  if (!summary.data) return <p role="status">Checking directory visibility…</p>;
  const { total, pending, hidden } = summary.data;
  return <section className="access-panel mt-6" aria-label="Directory visibility">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2>Team &amp; Experts visibility</h2>
      <a className="line-link" href="/experts" target="_blank" rel="noopener noreferrer">View public directory ↗</a>
    </div>
    <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {Object.entries({ Approved: total, Visible: total - hidden.length, "Approved but hidden": hidden.length, Pending: pending }).map(([label, count]) =>
        <div className="rounded-lg bg-slate-50 p-3" key={label}>
          <dt className="text-sm text-slate-600">{label}</dt><dd className="text-2xl font-semibold">{count}</dd>
        </div>)}
    </dl>
    {hidden.length > 0 && <><h3 className="mt-5 font-semibold">Approved but hidden</h3>
      <ul className="divide-y divide-slate-200">{hidden.map(p =>
        <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
          <div className="min-w-0 break-words"><strong>{p.display_name.trim() || "Unnamed expert"}</strong>
            <p className="text-sm text-amber-800">{blockers(p).join(" · ")}</p></div>
          <button className="line-link" onClick={() => review(p.id)}>Review</button>
        </li>)}</ul></>}
  </section>;
}
