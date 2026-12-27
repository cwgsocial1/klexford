import { launchMarkets } from "./insights";

export const agencyLaunch = {
  id: "launch-handoff",
  title: "One book trailer, two release dates",
  example: "Suppose the paperback is on sale in Canada, but the US store is taking preorders. Keep the same opening scene. End the Canadian cut with “Buy in Canada” and the US cut with “Preorder in the US”. For a shared post, link to a page where readers can choose their store.",
  roles: [
    ["Agency lead", "Confirm the edition, language, release date and store link with the client for each country."],
    ["Video producer", "Match each closing frame to its store button. Label the exports CA and US so the media buyer can tell them apart."],
    ["Web lead", "Open both links on a phone. Check the format, currency and button, then save a dated screenshot of each listing."],
    ["Client reviewer", "Approve each closing frame alongside its store screenshot. If a listing changes, pause that version and check it again."]
  ],
  guideLabel: "Check prices, editions and retailer links in both countries",
  linkLabel: "Build a Canada and US launch handoff for your agency"
} as const;

export const listingOptions = [
  ["unknown", "Not verified"],
  ["preorder", "Preorders open"],
  ["available", "On sale"]
] as const;

export function launchHandoff(selections: Record<string, string>) {
  const markets = launchMarkets.map(({ name, currency }) => {
    const [state, label] = listingOptions.find(([value]) => value === selections[currency]) ?? listingOptions[0];
    const region = currency === "CAD" ? "Canada" : "the US";
    const line = state === "unknown"
      ? "Hold this version until someone checks the store link and release date."
      : "Use “" + (state === "available" ? "Buy" : "Preorder") + " in " + region + "”. Check the " + currency + " price before approval.";
    return { name, currency, state, label, line };
  });
  const report = [
    "Book trailer handoff | Canada and the United States", "Book and edition ____________________", "Agency lead ____________________",
    ...markets.flatMap(({ name, label, line }) => [
      "", name + " · " + label, line, "Release date __________  Store link ____________________",
      "Video file __________  Screenshot __________", "Reviewer and sign-off date ____________________"
    ]),
    "", "Review checklist", ...agencyLaunch.roles.map(([role, task]) => "[ ] " + role + " — " + task)
  ].join("\n");
  return { markets, report };
}
