export const preferenceKey = "klexford.analytics.v1";
type AnalyticsWindow = Window & { dataLayer?: unknown[] };
let enabled = false;
let lastPage = "";

export function publicPath(path: string) {
  if (!/^\/[a-z0-9/-]*$/i.test(path) || /^\/(admin|expert|account|login|invoice|api)(\/|$)/i.test(path)) return "";
  return path.replace(/\/$/, "") || "/";
}

function tag(..._args: unknown[]) {
  const host = window as AnalyticsWindow;
  (host.dataLayer ??= []).push(arguments);
}

// Only forward a known public origin. A referrer may contain a prompt, a
// private document link or a customer-specific hostname.
const referralHosts = new Set([
  "chatgpt.com", "chat.openai.com", "perplexity.ai", "claude.ai", "gemini.google.com",
  "copilot.microsoft.com", "grok.com", "search.brave.com", "duckduckgo.com",
  "google.ca", "google.com", "google.co.uk", "google.com.au", "bing.com", "search.yahoo.com", "ca.search.yahoo.com",
  "scbwi.org", "kcbookbeat.com", "qwf.org", "nmwriters.org", "booklinker.com", "505spotlight.com",
  "clutch.co", "themanifest.com", "linkedin.com", "instagram.com", "facebook.com",
  "youtube.com", "x.com", "t.co", "cyberworldgroups.com"
]);

function landingReferrer(value: string) {
  if (!value) return "";
  try {
    const source = new URL(value);
    if (source.protocol !== "https:" || source.port || source.username || source.password) return "";
    return referralHosts.has(source.hostname.replace(/^www\./, "")) ? source.origin : "";
  } catch {
    return "";
  }
}

export function pageView(id: string, pathname: string) {
  const path = publicPath(pathname);
  if (!path || path === lastPage || !/^G-[A-Z0-9]+$/.test(id) || location.origin !== "https://klexford.com") return;
  const url = location.origin + path;
  // The first view is sent by config, before subsequent page_view events.
  const referrer = lastPage ? location.origin + lastPage : landingReferrer(document.referrer);
  const first = !enabled;
  if (!enabled) {
    enabled = true;
    tag("js", new Date());
    tag("config", id, { send_page_view: true, cookie_prefix: "klexford", allow_google_signals: false,
      allow_ad_personalization_signals: false, page_location: url, page_referrer: referrer });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.append(script);
  }
  lastPage = path;
  tag("set", { page_location: url, page_referrer: referrer });
  if (!first) tag("event", "page_view", { page_location: url, page_referrer: referrer, page_title: document.title });
}

export function track(event: "generate_lead" | "expert_application" | "phone_click" | "email_click", kind?: string) {
  if (enabled && lastPage && publicPath(location.pathname) === lastPage) {
    tag("event", event, { page_location: location.origin + lastPage, ...(kind && { form_type: kind }) });
  }
}

export function disableAnalytics(id: string) {
  enabled = false;
  Reflect.set(window, "ga-disable-" + id, true);
  for (const cookie of ["klexford_ga", "klexford_ga_" + id.slice(2)]) {
    document.cookie = cookie + "=; Max-Age=0; Path=/; Domain=klexford.com";
  }
}
