import { useEffect, useState } from "react";
import { disableAnalytics, pageView, preferenceKey, track } from "../lib/analytics";

const id = "G-TPWEF8LVH7";
export const configured = /^G-[A-Z0-9]+$/.test(id) && location.origin === "https://klexford.com";

function preference() {
  try { return localStorage.getItem(preferenceKey); } catch { return null; }
}

export default function Analytics({ path }: { path: string }) {
  const [choice, setChoice] = useState(preference);
  const [open, setOpen] = useState(!choice);
  useEffect(() => {
    if (choice !== "yes") return;
    // Layout updates the document title after its child effects.
    const timer = window.setTimeout(() => pageView(id, path), 0);
    function click(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest("a");
      if (!link) return;
      if (link.protocol === "tel:") track("phone_click");
      if (link.protocol === "mailto:") track("email_click");
    }
    document.addEventListener("click", click);
    return () => { window.clearTimeout(timer); document.removeEventListener("click", click); };
  }, [choice, path]);
  function choose(value: string) {
    try { localStorage.setItem(preferenceKey, value); } catch { /* Session-only choice. */ }
    setChoice(value);
    setOpen(false);
    if (choice === "yes" && value === "no") {
      disableAnalytics(id);
      location.reload();
    }
  }
  return <>
    <button className="ml-3 underline" onClick={() => setOpen(true)}>Cookie settings</button>
    {open && <section aria-label="Analytics cookies" className="fixed bottom-4 left-4 right-4 z-[100] max-w-md rounded-2xl border border-slate-200 bg-white p-5 text-left text-sm text-slate-800 shadow-xl">
      <strong>Allow analytics cookies?</strong>
      <p className="my-3">Google Analytics helps us understand which pages people visit and how they contact us. You can change your choice in the footer. <a className="underline" href="/privacy">Privacy policy</a></p>
      <div className="flex gap-3">{["Decline", "Allow"].map(label =>
        <button key={label} className="flex-1 rounded-lg border border-slate-300 py-2 font-semibold hover:bg-slate-100"
          onClick={() => choose(label === "Allow" ? "yes" : "no")}>{label}</button>)}</div>
    </section>}
  </>;
}
