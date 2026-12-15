import recordInquiry from "../supabase/functions/_shared/inquiries.js";
import { edgeEndpoint, useHostedWorkspace } from "../server/workspace-edge.js";

export default async function inquiries(req, res, env = process.env) {
  const crmReady = env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN && env.KLEXFORD_INQUIRY_WEBHOOK;
  if (crmReady || !useHostedWorkspace(req, env)) return recordInquiry(req, res, env);

  res.setHeader("Cache-Control", "no-store");
  // Use a same-origin endpoint while the hosted workspace migrates.
  if (req.headers.host === "klexford.com") {
    if (req.method === "GET") return res.status(200).json({ live: true, edge: false });
    if (req.method === "POST") {
      if (req.headers.origin && req.headers.origin !== "https://klexford.com")
        return res.status(403).json({ ok: false });
      if (!/^application\/json(?:;|$)/i.test(req.headers["content-type"] || ""))
        return res.status(415).json({ ok: false });
      const body = typeof req.body === "string" ? req.body : JSON.stringify(req.body ?? null);
      if (Buffer.byteLength(body) > 24576) return res.status(413).json({ ok: false });
      try {
        const reply = await fetch(edgeEndpoint("inquiries"), {
          method: "POST", headers: { "Content-Type": "application/json" }, body,
          redirect: "error", signal: AbortSignal.timeout(12000)
        });
        const data = await reply.json();
        return res.status(reply.status).json({ ok: reply.ok && data.ok === true });
      } catch { return res.status(503).json({ ok: false }); }
    }
  }
  if (req.method === "GET") return res.status(200).json({ live: true, edge: true });
  if (req.method === "POST") {
    res.setHeader("Location", edgeEndpoint("inquiries"));
    return res.status(307).json({ ok: false, message: "Submit the inquiry to the workspace endpoint." });
  }
  res.setHeader("Allow", "GET, POST");
  return res.status(405).json({ ok: false });
}
