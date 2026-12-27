import Analytics, { configured } from "./Analytics";
import { siteOrigin } from "../../config/public-supabase.json";
import {alternateEditions, companyProfiles, graph, pages as brandPages, socialPageType} from "../seo";
import {launchEdition} from "../launchEditions";
import {feedPath, feedTitle, showsFeed} from "../guideFeed";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ChevronDown, Instagram, Linkedin } from "lucide-react";
import { audiences, services } from "../data";
import { useSiteSettings } from "../lib/siteSettings";
import Brand from "./Brand";
import ReadingProgress from "./ReadingProgress";
import "./navigation-motion.css";
import "./home-navigation.css";

const pages = [["Our Work", "/work"], ["Team & Experts", "/experts"], ["About", "/about"]];
const groups = [
  { name: "Services", route: "/services", items: services },
  { name: "Who We Help", route: "/who-we-help", items: audiences },
];
const footerGroups = [
  ...groups.map(g => ({ title: g.name, links: g.items.map(i => [i.title, i.route]) })),
  { title: "Explore", links: [...pages, ["Resources", "/resources"], ["Tools", "/tools"], ["Visibility Check", "/tools/visibility-check"], ["Become an Expert", "/become-an-expert"], ["Start a Project", "/start-a-project"]] },
  { title: "Legal", links: [["Privacy", "/privacy"], ["Terms", "/terms"], ["Team portal", "/login"]] },
];

export default function Layout() {
  const { agency_name, contact_email } = useSiteSettings();
  const { pathname, hash } = useLocation();
  const path = pathname.replace(/\/$/, "") || "/";
  const language = launchEdition(path)?.lang ?? "en";
  const header = useRef<HTMLElement>(null);
  const main = useRef<HTMLElement>(null);
  const lastPath = useRef(pathname);
  const curtain = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState("");
  useEffect(() => {
    if (open) header.current?.querySelector<HTMLButtonElement>(".nav-group > button")?.focus();
  }, [open]);
  const close = () => { setOpen(false); setGroup(""); };
  useLayoutEffect(() => {
    const changed = pathname !== lastPath.current;
    close();
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
    if (changed && !hash) main.current?.focus({ preventScroll: true });
    lastPath.current = pathname;
    if (!changed || hash || !curtain.current?.animate) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches) return;
    const wipe = curtain.current.animate([
      { transform: "translateX(0)", opacity: .72 },
      { transform: "translateX(108%)", opacity: 0 },
    ], { duration: 410, easing: "cubic-bezier(.35,0,.18,1)" });
    const stop = () => wipe.cancel();
    motion.addEventListener("change", stop);
    return () => {
      motion.removeEventListener("change", stop);
      stop();
    };
  }, [pathname, hash]);
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.head.querySelectorAll('link[rel="alternate"][hreflang], link[type="application/atom+xml"]').forEach(node => node.remove());
    const links = alternateEditions(path,siteOrigin).map(({lang,href}) => {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.hreflang = lang;
      link.href = href;
      document.head.append(link);
      return link;
    });
    if (showsFeed(path)) {
      const feed = document.createElement("link");
      feed.rel = "alternate";
      feed.type = "application/atom+xml";
      feed.title = feedTitle;
      feed.href = siteOrigin + feedPath;
      document.head.append(feed);
      links.push(feed);
    }
    return () => {
      links.forEach(node => node.remove());
      document.documentElement.lang = "en";
    };
  }, [path,language]);
  useEffect(() => {
    const title = document.querySelector("main h1")?.textContent;
    if (/^\/work\/[^/]+$/.test(path) && document.querySelector('link[data-project-canonical]')) return;
    const info = Object.prototype.hasOwnProperty.call(brandPages,path) ? brandPages[path] : undefined;
    document.title = info?.[0] || (title || "Studio") + " | " + agency_name;
    const description = info?.[1] || document.querySelector("main p")?.textContent?.slice(0,160) || agency_name;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.head.querySelectorAll('link[rel="canonical"], meta[property^="og:"], #brand-schema').forEach(node=>node.remove());
    if (!info) return;
    const url = siteOrigin + path;
    const canonical = document.createElement("link");
    canonical.rel = "canonical";
    canonical.href = url;
    document.head.append(canonical);
    for (const [key,value] of Object.entries({title:document.title, description, url, type:socialPageType(path)})) {
      const tag = document.createElement("meta");
      tag.setAttribute("property","og:"+key);
      tag.content = value;
      document.head.append(tag);
    }
    const schema = document.createElement("script");
    schema.id = "brand-schema";
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify(graph(siteOrigin,path));
    document.head.append(schema);
  }, [path, agency_name]);
  useEffect(() => {
    const outside = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) close(); };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  return <>
    <ReadingProgress/>
    <div className="route-curtain" aria-hidden="true" ref={curtain}/>
    <a className="skip" href="#content">{language === "fr-CA" ? "Aller au contenu" : "Skip to content"}</a>
    <header lang="en" ref={header} className={'masthead ' + (pathname === "/" ? "on-cover" : "")} onKeyDown={e => {
      if(e.key !== "Escape") return;
      const active = header.current?.querySelector<HTMLButtonElement>('.nav-group button[aria-expanded="true"]');
      if(active) { setGroup(""); active.focus(); } else { close(); header.current?.querySelector<HTMLButtonElement>(".menu-toggle")?.focus(); }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <div className="mast-inner">
        <Brand name={agency_name}/>
        <nav id="agency-nav" className={'agency-nav ' + (open ? "is-open" : "")} aria-label="Main navigation">
          {groups.map(g => <div className="nav-group" key={g.route}>
            <button aria-expanded={group === g.name} aria-controls={'menu-'+g.route.slice(1)} onClick={() => setGroup(group === g.name ? "" : g.name)}>{g.name}<ChevronDown size={12}/></button>
            <div className="nav-panel" hidden={group !== g.name} id={'menu-'+g.route.slice(1)} onClick={close}>
              <Link to={g.route}>Explore {g.name.toLowerCase()}</Link>
              {g.items.map(i => <Link key={i.route} to={i.route}>{i.title}</Link>)}
            </div>
          </div>)}
          {pages.map(([name,url]) => <NavLink key={url} to={url} onClick={close}>{name}</NavLink>)}
        </nav>
        <Link to="/start-a-project" className="nav-cta" onClick={close}>Start a Project</Link>
        <button className="menu-toggle" aria-controls="agency-nav" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => {setOpen(!open);setGroup("");}}>
          <span className="menu-glyph" aria-hidden="true"><i/><i/><i/></span>
        </button>
      </div>
    </header>
    <main key={pathname} ref={main} id="content" tabIndex={-1} className={pathname === "/" ? undefined : "route-arrival"}><Outlet/></main>
    <footer lang="en" className="site-footer"><div className="container-x">
      <div className="footer-grid"><div>
        <Brand name={agency_name}/>
        <a href="https://cyberworldgroups.com" className="footer-partner">
          <img src="/images/cyberworldgroups.webp" alt="" width="48" height="48" loading="lazy" className="h-12 w-12 shrink-0 rounded-full"/>
          <span>In partnership with <strong className="block">CyberworldGroups</strong></span>
        </a>
        <p>Publishing, digital and growth services for authors and businesses.</p><Link to="/ayodele-ezekiel">Founder &amp; CEO · Ayodele Ezekiel</Link>
      </div>
        {footerGroups.map(g => <div key={g.title}><h2>{g.title}</h2>{g.links.map(([name,url]) => <Link key={url} to={url}>{name}</Link>)}</div>)}
      </div>
      <address className="footer-meta grid gap-5 not-italic sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <strong className="mb-1 block text-white">US headquarters</strong>
          1200 Alameda Rd NW<br/>Albuquerque, NM 87114, United States
        </div>
        <div>
          <strong className="mb-1 block text-white">Nigeria office</strong>
          Lagos, Nigeria
        </div>
        <div>
          <strong className="mb-1 block text-white">Contact us</strong>
          <a className="break-all hover:underline" href={`mailto:${contact_email}`}>{contact_email}</a><br/>
          <a className="hover:underline" href="tel:+17408604870">Call +1 740 860 4870</a>
        </div>
      </address>
      <nav aria-label="Social media" className="flex flex-wrap gap-x-6 gap-y-1 pb-5 text-sm">
        <a href={companyProfiles.Instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2 hover:underline">
          <Instagram size={17} aria-hidden="true"/> Instagram — @klexfordofficial
        </a>
        <a href={companyProfiles.LinkedIn} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2 hover:underline">
          <Linkedin size={17} aria-hidden="true"/> LinkedIn — Klexford
        </a>
      </nav>
      <div className="pb-5 text-xs text-white/70">© {new Date().getFullYear()} {agency_name}{configured && <Analytics path={pathname}/>}</div>
    </div></footer>
  </>;
}
