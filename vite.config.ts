import { frenchGuide } from "./src/launchEditions";
import { buildGuideFeed, feedPath, sitemapLocation } from "./src/guideFeed";
import {pages as brandPages, companyProfiles, renderPage, founderPath} from "./src/seo";
import { defineConfig, loadEnv, type Plugin, type Connect } from "vite";
import react from "@vitejs/plugin-react";
import { createClient } from "@supabase/supabase-js";
import inquiries from "./api/inquiries.js";
import inviteExpert from "./api/invite-expert.js";
import production from "./config/public-supabase.json";
import { audiences, resources, services } from "./src/data";
import { portfolioUrl, checklistIds, resourcePath } from "./src/lib/publicPaths";

// Reject misplaced server keys before Vite can embed them in a browser bundle.
function validateBrowserConfig(env: Record<string, string>) {
  const keys = [env.VITE_SUPABASE_PUBLISHABLE_KEY, env.VITE_SUPABASE_ANON_KEY].filter(Boolean);
  if (!keys.length) return;
  for (const key of keys) {
    if (key.startsWith("sb_publishable_")) continue;
    try {
      if (JSON.parse(Buffer.from(key.split(".")[1], "base64url").toString()).role === "anon") continue;
    } catch {}
    throw new Error("Use a Supabase publishable or anon key in browser configuration. Keep server keys in SUPABASE_SECRET_KEY.");
  }
  try {
    const url = new URL(env.VITE_SUPABASE_URL);
    if (["http:", "https:"].includes(url.protocol) && !url.username && !url.password) return;
  } catch {}
  throw new Error("Set VITE_SUPABASE_URL to the project's HTTP(S) URL.");
}

function localApi(env: Record<string, string>): Plugin {
  const routes = new Map([["/api/inquiries", inquiries], ["/api/invite-expert", inviteExpert]]);
  const middleware: Connect.NextHandleFunction = async (req, res, next) => {
    const handler = routes.get(req.url?.split("?")[0] ?? "");
    if (!handler) return next();
    const response = {
      setHeader: res.setHeader.bind(res),
      status(code: number) { res.statusCode = code; return this; },
      json(data: unknown) { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(data)); },
    };
    try {
      const chunks: Buffer[] = [];
      let size = 0;
      for await (const chunk of req) {
        const bytes = Buffer.from(chunk);
        size += bytes.length;
        if (size > 24576) { response.status(413).json({ message: "Request exceeds the size limit." }); return; }
        chunks.push(bytes);
      }
      await handler({ method: req.method, headers: req.headers, socket: req.socket, body: Buffer.concat(chunks).toString("utf8") }, response, env);
    } catch { if (!res.headersSent) response.status(500).json({ message: "Unable to process the request." }); }
  };
  return {
    name: "workspace-local-api",
    configureServer(server) { server.middlewares.use(middleware); },
    configurePreviewServer(server) { server.middlewares.use(middleware); },
  };
}

async function publishedProjectPaths(env: Record<string, string>, site: URL) {
  const url = env.VITE_SUPABASE_URL || (site.origin === production.siteOrigin ? production.url : "");
  const key = env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_ANON_KEY || (url === production.url ? production.publishableKey : "");
  if (!url || !key) return [];
  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const paths: string[] = [];
  const size = 200;
  for (let offset = 0; ; offset += size) {
    const { data, error } = await db.from("portfolio_work").select("id,legacy_slug").eq("status", "published")
      .order("id").range(offset, offset + size - 1).abortSignal(AbortSignal.timeout(10000));
    if (error) {
      console.warn("Could not list all published projects for the sitemap. " + error.message);
      return paths;
    }
    paths.push(...data.map(portfolioUrl));
    if (data.length < size) return paths;
  }
}

function sitemapPlugin(publicUrl: string | undefined, previewDeployment: boolean, env: Record<string, string>): Plugin {
  return {
    name: "klexford-public-sitemap",
    apply: "build",
    enforce: "post",
    async generateBundle(_options, bundle) {
      const rules = ["User-agent: *"];
      if (previewDeployment) {
        rules.push("Disallow: /");
      } else {
        rules.push("Disallow: /account/password", "Disallow: /login", "Disallow: /admin", "Disallow: /expert$", "Disallow: /expert/", "Disallow: /invoice/");
      }
      if (publicUrl && !previewDeployment) {
        const site = new URL(publicUrl);
        if (!["http:", "https:"].includes(site.protocol) || site.pathname !== "/" || site.username || site.password || site.search || site.hash) {
          throw new Error("Set PUBLIC_SITE_ORIGIN to the public HTTP(S) origin, such as https://your-domain.com.");
        }
        const projectPaths = await publishedProjectPaths(env, site);
        // Public topic labels only. Never embed client copy, media paths or signed links.
        const samples = new Map<string, [string, string, string]>([
          ["/work/p-8811cba9-b78c-4a4d-8b43-b997f1de548b", [
            "Vertical book trailer for a memoir",
            "Explore a Klexford book trailer brief. Watch for the transition from a scene to the cover and check whether the title is easy to read on a phone.",
            "/book-author-services/ai-book-trailers"
          ]],
          ["/work/p-211dec2d-d640-4601-a27f-50915573408b", [
            "Book marketing on Goodreads Listopia",
            "Explore a Klexford book marketing project focused on Goodreads lists. Consider the intended reader and how the book fits the theme of a list.",
            "/book-author-services/book-marketing"
          ]]
        ]);
        const bookSamples = projectPaths.filter(path => samples.has(path));
        const trailerSamples = bookSamples.filter(path => samples.get(path)?.[2] === "/book-author-services/ai-book-trailers");
        const groups: Record<string, string[]> = {
          "/": ["/about", "/who-we-help", "/work", "/experts", "/tools", "/privacy", "/terms"],
          [founderPath]: trailerSamples,
          "/book-author-services/ai-book-trailers": trailerSamples,
          "/book-author-services/book-marketing": bookSamples,
          "/experts": ["/become-an-expert"],
          "/tools": ["/tools/visibility-check", ...checklistIds.map(id => "/tools/" + id)],
          "/who-we-help": audiences.map(a => a.route),
          "/work": projectPaths.filter(p => /^\/work\/[a-z0-9-]+$/.test(p))
        };
        const entry = bundle["index.html"];
        if (entry?.type === "asset") {
          for (const path of Object.keys(brandPages)) {
            const fileName = "brand-" + (path.slice(1).split("/").join("-") || "home") + ".html";
            const links = (groups[path] || []).map((route, index) => {
              const label = samples.get(route)?.[0] || brandPages[route]?.[0].split(" | ")[0] ||
                (/^\/work\/p-[a-f0-9-]{36}$/.test(route) ? "Portfolio project " + (index + 1) : route.slice(6).replace(/-/g, " "));
              return '<li><a href="' + route + '">' + label.replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</a></li>';
            });
            const page = renderPage(String(entry.source),site.origin,path);
            const source = links.length ? page.replace("</div></body>", '<nav aria-label="Explore Klexford"><ul>' + links.join("") + '</ul></nav></div></body>') : page;
            this.emitFile({type:"asset", fileName, source});
          }
        }
        if (entry?.type === "asset") {
          // Keep editable client content out of static files. Describe the public topic only.
          const projectTopics: Record<string, [string,string,string]> = {
            "cleaning-company-booking-crm": ["Cleaning company booking and CRM", "Follow a cleaning inquiry from a booking form to a CRM record. Review how the service address, requested cleaning date and confirmation fit together.", "/crm-automation"],
            "author-website-newsletter": ["Author website and newsletter", "Explore the path from an author’s book page to a reader newsletter signup and the first email a subscriber receives.", "/website-development"],
            "coach-brand-identity": ["Brand identity for a coach", "Review how a coach’s visual identity carries across brand materials, from typography to color choices.", "/branding-creative"],
            "non-fiction-cover-interior": ["Nonfiction book cover and interior", "Explore the relationship between cover design, chapter openings and interior typography in a nonfiction book.", "/book-author-services"],
            "local-clinic-seo-ads": ["Local clinic search and advertising", "Explore how local search and advertising connect people looking for a clinic with an appointment inquiry.", "/growth-studio"],
            "debut-novel-launch-campaign": ["Debut novel launch campaign", "Explore the book marketing work behind a debut novel launch, from introducing the story to directing readers to the book.", "/book-author-services/book-marketing"]
          };
          for (const path of projectPaths) {
            const slug = /^\/work\/([a-z0-9-]+)$/.exec(path)?.[1];
            if (!slug) continue;
            const name = /^p-[a-f0-9-]{36}$/.test(slug) ? "Portfolio project"
              : slug.replace(/-/g, " ").replace(/\b[a-z]/g, c => c.toUpperCase()).replace(/\b(Seo|Crm)\b/g, c => c.toUpperCase());
            const sample = samples.get(path);
            const topic = sample || projectTopics[slug];
            const title = sample ? sample[0] + " | Klexford portfolio" : topic ? topic[0] + " | Klexford concept" : name + " | Klexford Work";
            const description = sample ? sample[1] : topic ? "Illustrative brief. " + topic[1] : "Explore " + name + " in Klexford’s portfolio, including the project goals, scope and handover.";
            const source = String(entry.source)
              .replace(/<title>.*?<\/title>/, "<title>"+title+"</title>")
              .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="'+description+'">')
              .replace("</head>", '<link rel="canonical" href="'+site.origin+path+'"></head>')
              .replace('<div id="root"></div>', topic
                ? '<div id="root"><main><a href="/work">Klexford portfolio</a><p>'+(sample ? 'Portfolio project' : 'Concept project')+'</p><h1>'+topic[0]+'</h1><p>'+description+'</p><a href="'+topic[2]+'">Explore '+brandPages[topic[2]][0].split(" | ")[0].replace(/&/g,"&amp;")+'</a></main></div>'
                : '<div id="root"></div>');
            this.emitFile({type:"asset", fileName:"project-"+slug+".html", source});
          }
        }
        const paths = [
          "/", founderPath, "/about", "/services", "/who-we-help", "/work", "/experts", "/become-an-expert",
          "/resources", "/tools", "/tools/visibility-check", "/book-author-services/book-marketing", "/book-author-services/ai-book-trailers",
          "/start-a-project", "/privacy", "/terms",
          ...services.map(s => s.route), ...audiences.map(a => a.route),
          ...projectPaths, ...resources.map(r => resourcePath(r.title)), frenchGuide.path,
          "/book-campaign-report.html", ...checklistIds.map(id => "/tools/" + id)
        ];
        const guide = ["# Klexford", "", "> Klexford is a publishing and digital services agency founded by Ayodele Ezekiel in 2025.", "", "## Company, services and resources", ""];
        for (const path of paths) {
          if (brandPages[path]) guide.push("- [" + brandPages[path][0].split(" | ")[0] + "](" + new URL(path, site).href + "): " + brandPages[path][1]);
        }
        guide.push("- [Book marketing case study worksheet](" + site.origin + "/book-campaign-report.html): Compare daily rates and document author campaign results.");
        if (bookSamples.length) {
          guide.push("", "## Book marketing portfolio", "");
          for (const path of bookSamples) {
            const sample = samples.get(path);
            if (sample) guide.push("- [" + sample[0] + "](" + new URL(path, site).href + "): " + sample[1]);
          }
        }
        guide.push("", "## External profiles", "");
        for (const [name, href] of Object.entries(companyProfiles)) {
          guide.push("- [Klexford on " + name + "](" + href + ")");
        }
        this.emitFile({type:"asset", fileName:"llms.txt", source:guide.join("\n") + "\n"});
        this.emitFile({type:"asset", fileName:feedPath.slice(1), source:buildGuideFeed(site.origin)});
        const locations = paths.map(path => sitemapLocation(site.origin,path));
        const xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...locations, '</urlset>'];
        this.emitFile({ type: "asset", fileName: "sitemap.xml", source: xml.join("\n") + "\n" });
        rules.push("Sitemap: " + new URL("/sitemap.xml", site).href);
      }
      this.emitFile({ type: "asset", fileName: "robots.txt", source: rules.join("\n") + "\n" });
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ["PUBLIC_SITE_ORIGIN", "VERCEL", "SUPABASE_", "VITE_SUPABASE_", "UPSTASH_", "KLEXFORD_INQUIRY_"]);
  validateBrowserConfig(env);
  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL;
  const origin = env.VERCEL_ENV === "production" ? production.siteOrigin : env.PUBLIC_SITE_ORIGIN || (vercelHost ? "https://" + vercelHost : undefined);
  return { plugins: [react(), localApi(env), sitemapPlugin(origin, env.VERCEL_ENV === "preview", env)] };
});
