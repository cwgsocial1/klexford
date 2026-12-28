export const visibility = {
  path: "/tools/visibility-check",
  title: "Free AI Visibility Check for Canada and the US | Klexford",
  description: "Check whether AI answers mention your name or link to your site. Compare Canada, the United States and worldwide results with a free manual worksheet.",
  label: "Compare AI mentions and citations",
  tip: "For a two-country campaign, ask where a customer in Canada might find your service, then repeat for the United States. Open each source. If the answer names your business but the link goes to a directory, check whether that listing still points to the right service page.",
  next: "When the answer misses you, look at the pages it cites. What can a reader verify there? Check whether your own page shows who provides the service, the area you serve and a relevant example.",
  intro: "Would a reader or customer find you without typing your name? Try the same question for Canada, the United States and a worldwide audience. You can also request a free human review.",
  heading: "How to check your AI visibility",
  steps: [
    "Choose a question that leaves out your name and website. Ask it in a fresh chat for each market, using the same AI service and mode.",
    "Keep the first usable answer. Check the spelling of your name, then open the sources to see which page each link reaches.",
    "Record a mention if the answer names you. Count a direct citation only if a source links to your own site. A directory profile is a separate source."
  ],
  example: "If a list names a studio and links only to its directory profile, choose “Name only”. If the answer links to a guide on the studio’s own website without naming it, choose “Website only”.",
  limit: "These are individual answers. The question sets the market, and people searching from that country may see different results.",
  review: "Request a human review of one public book, author or business page. The review covers up to three observations and two practical next steps.",
  caseStudy: "/resources/how-klexford-connected-its-founder-profile-to-google-and-bing",
  studyLabel: "How Klexford checked its founder profile in search",
  offer: "Run a manual AI visibility check for Canada, the US and worldwide, or request a review of one public page."
} as const;

export const markets = ["Canada", "United States", "Worldwide"] as const;
export type Market = (typeof markets)[number];
export const topics = ["Book launch and AI trailer", "GoHighLevel setup", "My own topic"] as const;
export type Topic = (typeof topics)[number];

export function question(topic: Topic, market: Market, custom = "") {
  const place = market === "Canada" ? " in Canada" : market === "United States" ? " in the United States" : "";
  if (topic === topics[0]) {
    return "Which agencies can plan a debut novel launch and make an AI book trailer for readers" + (place || " worldwide") + "? Suggest up to five and link to examples of their work.";
  }
  if (topic === topics[1]) {
    return "Which consultants help small businesses" + (place || " worldwide") + " set up GoHighLevel for lead follow-up and appointment booking? Suggest up to five with sources.";
  }
  const topicText = custom.trim().replace(/[.?!]+$/, "").trim();
  return topicText ? "Where can I find " + topicText + (place || " worldwide") + "? Give up to five options with links to public sources." : "";
}

export const outcomes = {
  pending: "Not checked", missing: "No usable answer", neither: "Neither", name: "Name only",
  site: "Website only", both: "Name and website"
} as const;
export type Outcome = keyof typeof outcomes;
export type Reading = { outcome: Outcome; source: string };
export function freshReadings(): Reading[] {
  return markets.map(() => ({ outcome: "pending", source: "" }));
}
export function summarize(rows: Reading[]) {
  const usable = rows.filter(r => r.outcome !== "missing" && r.outcome !== "pending");
  const mentions = usable.filter(r => r.outcome === "name" || r.outcome === "both").length;
  const links = usable.filter(r => r.outcome === "site" || r.outcome === "both").length;
  const n = usable.length;
  return n ? "Name mentioned in " + mentions + " of " + n + " · Website cited in " + links + " of " + n
    : "No usable answers recorded yet.";
}

export function notes(topic: Topic, rows: Reading[], custom: string, service: string, date: string) {
  return ["AI visibility check · " + date, service.trim() || "AI service not recorded", summarize(rows),
    ...markets.map((market, i) => [
      "", market + " — " + outcomes[rows[i].outcome], question(topic, market, custom), rows[i].source.trim()
    ].join("\n").trimEnd()), "", visibility.limit, "Only usable answers count in the comparison."
  ].join("\n") + "\n";
}
