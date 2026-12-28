import { launchDescription, launchTasks, launchTimeline, launchResources } from "../launchChecklist";
import { ProjectVideo } from "../components/ProjectVideo";
import { siteOrigin } from "../../config/public-supabase.json";
import { agencyLaunch } from "../agencyLaunch";
import { feedPath, guideDate } from "../guideFeed";
import { insights, discoverySources } from "../insights";
import { frenchGuide, launchEdition, launchEditions, launchChecklist, type LaunchEdition } from "../launchEditions";
import { useEffect, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Check, ClipboardList, Globe, Search } from "lucide-react";
import { PageHero, Img } from "../components/ui";
import { audiences, IMG, resources, workDisciplines } from "../data";
import { type DisplayWork, portfolioUrl, usePublishedWork } from "../lib/portfolio";
import { resourcePath, slug, checklistIds } from "../lib/publicPaths";
import { guideExample, projectInfo, studyFor } from "../portfolioDiscovery";
import { supabase } from "../lib/supabase";
import "./Library.css";

function EmptyPath({ to, label }: { to: string; label: string }) {
  return <PageHero eyebrow="Page unavailable" title="We couldn’t find that page." text="Choose an item from the directory to continue.">
    <Link className="btn-primary" to={to}>{label}<ArrowRight size={16}/></Link>
  </PageHero>;
}

function DirectoryCard({ image, type, title, text, to, video }: { video?: DisplayWork; image: string; type: string; title: string; text: string; to: string }) {
  return <article className="library-card">
    {video && <ProjectVideo item={video}/>}
    <Link to={to} className="block">
    {!video && <div className="library-card-frame">{image ? <Img className="library-card-image" src={image} alt=""/> : <div aria-hidden="true" className="library-card-image bg-brand-50"/>}</div>}
    <div className="library-card-copy"><span>{type}</span><h2 className="break-words">{title}</h2><p className="line-clamp-3 break-words">{text}</p><ArrowRight aria-hidden="true" size={19}/></div>
    </Link>
  </article>;
}

function Detail({ back, label, children }: { back: string; label: string; children: ReactNode }) {
  return <section className="library-detail container-x">
    <Link to={back} className="library-back"><ArrowLeft size={15}/>{label}</Link>
    <div className="library-reading">{children}</div>
  </section>;
}

export function WorkDirectory() {
  const [discipline, setDiscipline] = useState("");
  const [audience, setAudience] = useState("");
  const [page, setPage] = useState(0);
  const published = usePublishedWork({ category: discipline, audience, page });
  const total = published.rows.length;
  return <>
    <PageHero eyebrow="Our work" title="Project studies." text="Browse the studio’s portfolio and explore illustrative briefs across publishing, brand and digital."/>
    <section className="library-content container-x" aria-label="Project studies">
      <div className="library-filters">
        <label>Discipline<select value={discipline} onChange={e => { setDiscipline(e.target.value); setPage(0); }}><option value="">All disciplines</option>{workDisciplines.map(name => <option key={name}>{name}</option>)}</select></label>
        <label>Audience<select value={audience} onChange={e => { setAudience(e.target.value); setPage(0); }}><option value="">All audiences</option>{audiences.map(a => <option key={a.slug}>{a.title}</option>)}</select></label>
      </div>
      <p className="sr-only" role="status">{published.loading ? "Loading portfolio" : total + " projects shown."}</p>
      {published.error && <p role="status" className="mb-5">The portfolio could not be loaded. <button className="underline" onClick={published.retry}>Try again</button></p>}
      <div className="library-grid library-results" key={discipline + "/" + audience + "/" + page}>
        {published.rows.map(item => <DirectoryCard key={item.id} image={item.image} video={item.video_path || item.drive_url ? item : undefined} type={[(item.video_path || item.drive_url) && "Video", item.category, item.legacy_slug ? "Concept" : "Portfolio"].filter(Boolean).join(" · ")} title={item.title} text={item.summary} to={portfolioUrl(item)}/>)}
      </div>
      {!total && !published.loading && !published.error && <div className="library-empty"><p>No studies match these selections.</p><button className="btn-ghost" onClick={() => { setPage(0); setAudience(""); setDiscipline(""); }}>Show all studies</button></div>}
      {(page > 0 || published.more) && <nav aria-label="Portfolio pages" className="mt-8 flex gap-4">
        <button className="btn-ghost" disabled={!page || published.loading} onClick={() => setPage(v => v-1)}>Previous page</button>
        <button className="btn-ghost" disabled={!published.more || published.loading} onClick={() => setPage(v => v+1)}>Next page</button>
      </nav>}
      <aside className="mt-12 border-t border-slate-200 pt-6" aria-label="Client feedback">
        <h2 className="text-xl font-semibold">Worked with Klexford?</h2>
        <p className="mt-2 max-w-2xl leading-7">Share what you hired us to do, what changed and what we could improve. Please leave out confidential project details.</p>
        <div className="mt-4 flex flex-wrap gap-5">
          <a className="underline underline-offset-4" href="https://review.clutch.co/review/?provider_id=2793046">Leave an honest review on Clutch</a>
          <a className="underline underline-offset-4" href="https://clutch.co/profile/klexford">View Klexford’s Clutch profile</a>
        </div>
      </aside>
    </section>
  </>;
}

export function ProjectStudy() {
  const { slug: path = "" } = useParams<{ slug: string }>();
  const byId = /^p-[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(path);
  const published = usePublishedWork(byId ? { id: path.slice(2), limit: 1 } : { legacySlug: path, limit: 1 });
  const project = published.rows[0];
  useEffect(() => {
    if (!project || published.loading || published.error) return;
    const info = projectInfo(siteOrigin, portfolioUrl(project), {
      name:project.title, summary:project.summary, concept:!!project.legacy_slug
    });
    if (!info) return;
    document.title = info.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", info.description.slice(0,160));
    document.head.querySelectorAll('link[rel="canonical"], meta[property^="og:"], #brand-schema').forEach(node => node.remove());
    const canonical = document.createElement("link");
    canonical.rel = "canonical";
    canonical.dataset.projectCanonical = "true";
    canonical.href = info.url;
    const social = Object.entries(info.social).map(([key,value]) => {
      const tag = document.createElement("meta");
      tag.setAttribute("property", "og:" + key);
      tag.content = value;
      return tag;
    });
    const schema = document.createElement("script");
    schema.id = "brand-schema";
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify(info.schema);
    document.head.append(canonical, ...social, schema);
    return () => {
      schema.remove();
      canonical.remove();
      social.forEach(tag => tag.remove());
    };
  }, [project, published.loading, published.error]);
  if (published.loading) return <div className="container-x py-20" role="status">Loading project…</div>;
  if (published.error) return <section className="container-x py-20"><h1 className="text-3xl">Unable to load the project.</h1><button className="btn-ghost mt-4" onClick={published.retry}>Try again</button></section>;
  const item = published.rows[0];
  if (!item) return <EmptyPath to="/work" label="Browse work"/>;
  const study = studyFor(portfolioUrl(item));
  return <>
    <PageHero eyebrow={[item.category, item.legacy_slug ? "Illustrative brief" : "Portfolio"].filter(Boolean).join(" · ")}
      title={item.title} text={item.goal || item.audience} image={item.image}/>
    <Detail back="/work" label="All project studies">
      {(item.video_path || item.drive_url) && <ProjectVideo key={item.id} item={item}/>}
      <h2>About the project</h2><p className="whitespace-pre-line break-words">{item.summary}</p>
      {item.goal && item.audience && <><h2>Who it’s for</h2><p>{item.audience}</p></>}
      {item.scope.length > 0 && <><h2>Proposed scope</h2><ul>{item.scope.map((task, index) => <li key={index}>{task}</li>)}</ul></>}
      {item.handover && <><h2>Review and handover</h2><p className="whitespace-pre-line break-words">{item.handover}</p></>}
      {study?.readingLists && <section aria-labelledby="reading-lists" className="mt-8">
        <h2 id="reading-lists">{study.readingLists.heading}</h2>
        <p>{study.readingLists.note}</p>
        <ul className="mt-3">
          {study.readingLists.pages.map(([url,label]) =>
            <li key={url}><a className="underline underline-offset-4" href={url}>{label}</a></li>)}
        </ul>
      </section>}
      {study && <section aria-labelledby="project-check" className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7">
        <span className="text-sm font-semibold text-slate-600">{study.name}</span>
        <h2 id="project-check">{study.heading}</h2>
        <p>{study.check}</p>
        <ul className="mt-3">
          {study.links.map(([href,label,lang]) =>
            <li key={href}><Link className="underline underline-offset-4" lang={lang} hrefLang={lang} to={href}>{label}</Link></li>)}
          {study.service !== item.service_path &&
            <li><Link className="underline underline-offset-4" to={study.service}>{study.service.endsWith("/ai-book-trailers") ? "Explore book trailer production" : study.service.endsWith("/book-marketing") ? "Explore book marketing" : "Explore the related service"}</Link></li>}
        </ul>
      </section>}
      <Link className="btn-primary" to={item.service_path || "/start-a-project"}>{item.service_path ? "Explore this service" : "Discuss a similar project"} <ArrowRight size={16}/></Link>
    </Detail>
  </>;
}

const readings: Record<string, { group: string; intro: string; details: string[]; to: string; action: string }> = {
  ...Object.fromEntries(insights.map(a=>[a.title, {...a, details:a.sections.map(s=>s[1])}])),
  "Planning a book launch: the first 90 days": {
    group: "Books & Authors", intro: "Work back from release day with a plan for the reader, the materials and the announcement.",
    details: ["Read the pitch aloud. A reader should be able to tell who the book follows, what is at stake, or what question it answers. Keep the release date provisional until the production files are ready.", "Build a single folder for approved copy, cover artwork, retailer links and the author biography. Give each item an owner so a late edit reaches every channel.", "Check the live book page before sending the first message. At the end of the launch, write down which messages drew engaged readers and what you would repeat."],
    to: "/tools/book-launch-checklist", action: "Open the launch checklist"
  },
  "Manuscript-to-upload publishing checklist": {
    group: "Books & Authors", intro: "A clean handover helps an editor, designer and publisher work from the same version.",
    details: ["Name one file as the master. Include any acknowledgements, image credits and permissions in the handover folder so they are checked with the text.", "For print, inspect running heads and chapter starts. For an ebook, change the reading size and test the contents links in a reader app.", "Copy the confirmed metadata into one sheet. Compare the author name, subtitle, description and edition to the title page before approving an upload."],
    to: "/book-author-services", action: "Explore author services"
  },
  "Is your website ready to take inquiries?": {
    group: "Business & Digital", intro: "Test your contact journey from the perspective of someone who has never worked with you.",
    details: ["Ask a colleague to read the page once. Have them describe what you do and point to the next step without giving them directions.", "Use sample data and a new browser session. Try the required fields, validation messages and confirmation on both a narrow and a wide screen.", "Trace the test inquiry into the system where staff work. Check the assigned owner and confirm that a reply can reach the same visitor."],
    to: "/tools/website-inquiry-checklist", action: "Run the inquiry checklist"
  },
  "Setting up follow-up workflows that feel personal": {
    group: "Business & Digital", intro: "Build a follow-up sequence around the decisions your customer is making.",
    details: ["Write down what the visitor has already told you. Each new message should answer a likely question or help the person take one clear step.", "Use a named handoff for pricing changes, availability or complex questions. Keep a short note explaining the last contact and the planned next action.", "Run a returning contact through the sequence. Confirm a reply, booking or opt-out stops scheduled messages and gives the owner enough context to respond."],
    to: "/crm-automation", action: "Explore automation services"
  },
  "Brand identity essentials for small businesses": {
    group: "Business & Digital", intro: "Start with the few design choices your business repeats most often.",
    details: ["Collect a storefront image, social profile and web page. Compare how the name reads at the smallest size and where backgrounds hide part of the mark.", "Make a one-page reference with your primary logo files, type sizes and colour values. Include examples of a headline, paragraph and action button.", "Build one useful item such as a proposal page. Use what you learn about spacing, contrast and typography to refine the rest of the system."],
    to: "/branding-creative", action: "Explore brand identity"
  },
  "Email vs SMS: choosing your customer channel": {
    group: "Business & Digital", intro: "Choose a channel around the message, the recipient’s preference and the response you need.",
    details: ["Separate permission for service updates from promotional signups. Make preference changes easy for staff to see before they send again.", "A detailed project update can stay in email. A requested appointment reminder can be short and time-specific. Avoid sending the same notice twice by default.", "Send samples to real devices with test contact details. Review delivery failures and replies so someone can take over when automation stops."],
    to: "/growth-studio", action: "Explore growth services"
  }
};

function GuideFeedLink() {
  const url = siteOrigin + feedPath;
  const [status, setStatus] = useState("");
  async function copyFeed() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Feed link copied.");
    } catch {
      setStatus("Select and copy the feed address above.");
    }
  }
  return <section aria-label="Guide updates" className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-slate-200 pt-6">
    <div>
      <h2 className="text-xl font-semibold">Follow new guides</h2>
      <p className="mt-2 text-slate-600">Add this Atom feed to your reader for new guides in English and French.</p>
      <a className="mt-2 inline-block break-all underline underline-offset-4" href={feedPath}>{url}</a>
    </div>
    <div>
      <button type="button" className="btn-ghost" onClick={copyFeed}>Copy feed link</button>
      <p className="mt-1 text-sm text-slate-700" role="status">{status}</p>
    </div>
  </section>;
}

export function ResourceDirectory() {
  const [group, setGroup] = useState("All resources");
  const visible = resources.filter(item => group === "All resources" || readings[item.title].group === group);
  return <>
    <PageHero eyebrow="Resources" title="Field guides." text="Practical notes for preparing a book, building a digital presence and improving the way inquiries reach your team."/>
    <section className="library-content container-x" aria-label="Resource library">
      <div className="library-tabs">{["All resources", "Books & Authors", "Business & Digital"].map(label => <button key={label} aria-pressed={label === group} onClick={() => setGroup(label)}>{label}</button>)}</div>
      {group !== "Business & Digital" && <p lang="fr-CA" className="mb-6"><Link className="font-semibold underline underline-offset-4" hrefLang="fr-CA" to={frenchGuide.path}>Guide en français · {frenchGuide.title}</Link></p>}
      <p className="sr-only" role="status">{visible.length} resources shown.</p>
      <div className="library-grid library-results" key={group}>{visible.map(r => <DirectoryCard key={r.title} title={r.title} image={r.image} text={readings[r.title].intro} type={readings[r.title].group} to={resourcePath(r.title)}/>)}</div>
      <GuideFeedLink/>
    </section>
  </>;
}

function launchResult(values:string[], currency:string) {
  if(values.some(x=>!x.trim())) return "Enter all three values.";
  const [visits, opens, spend] = values.map(Number);
  if(!Number.isSafeInteger(visits) || visits<1) return "Enter at least one visit as a whole number.";
  if(!Number.isSafeInteger(opens) || opens<0 || opens>visits) return "Enter a whole number of opens between zero and visits.";
  if(!Number.isFinite(spend) || spend<0) return "Enter a nonnegative cost.";
  return (100*opens/visits).toFixed(1)+"% opened the sample · "+(opens ? currency+" "+(spend/opens).toFixed(2)+" per open" : "No cost per open yet");
}

function LaunchCalculator(){
  const example=[["200","30","60"],["80","20","15"]];
  const [rows,setRows]=useState(example);
  const [currency,setCurrency]=useState("USD");
  return <section aria-label="Book launch calculator" className="my-8 rounded-2xl bg-slate-100 p-5 text-slate-900">
    <h2>Book launch calculator</h2>
    <p>Replace the examples with counts from the same time period. Count each visit once, even if the reader opened the sample twice. Enter 0 for an unpaid channel.</p>
    <label className="mt-4 block font-semibold">Currency for both channels
      <select className="ml-2 rounded-lg border border-slate-400 bg-white p-2" value={currency} onChange={e=>setCurrency(e.currentTarget.value)}>
        <option value="USD">USD</option>
        <option value="CAD">CAD</option>
      </select>
    </label>
    <p className="text-sm">Enter both costs in the same currency. Changing this label does not convert amounts.</p>
    <div className="grid gap-4 my-5 md:grid-cols-2">{rows.map((row,i)=>
      <fieldset key={i} className="min-w-0 rounded-xl bg-white p-4">
        <legend className="font-semibold">{i ? "Channel B · Newsletter example" : "Channel A · Trailer example"}</legend>
        {["Landing page visits","Visits with a sample open","Spend ("+currency+")"].map((label,j)=>
          <label className="block mb-3 text-sm" key={label}>{label}
            <input className="mt-1 w-full rounded-lg border border-slate-400 bg-white p-2 text-base text-slate-900" type="number" min={j===0?1:0} step={j===2?"0.01":"1"} value={row[j]} onChange={e=>{
              const value=e.currentTarget.value;
              setRows(old=>old.map((r,k)=>k===i?r.map((v,l)=>l===j?value:v):r));
            }}/>
          </label>)}
        <output aria-live="polite" className="block font-semibold">{launchResult(row,currency)}</output>
      </fieldset>)}</div>
    <button className="underline" type="button" onClick={()=>setRows(example)}>Restore example numbers</button>
    <p className="text-sm">Open rate = visits with an open ÷ visits × 100. Cost per open = spend ÷ visits with an open. These figures measure sample interest. Track purchases separately.</p>
  </section>;
}

function WorksheetLink({edition}:{edition:LaunchEdition}) {
  const { worksheet, lang } = edition;
  return <a className="font-semibold underline underline-offset-4" type="application/pdf"
    lang={lang} hrefLang={lang} href={worksheet.path}>{worksheet.label}</a>;
}

function RegionalLaunchChecks({edition}:{edition:LaunchEdition}) {
  const [checked, setChecked] = useState<string[]>([]);
  const { markets, report } = launchChecklist(edition, checked);

  return <section className="my-8 rounded-2xl bg-slate-100 p-4 sm:p-6" aria-labelledby="market-title">
    <h2 id="market-title">{edition.heading}</h2>
    <p>{edition.instructions}</p>
    <div className="my-5 grid gap-4 sm:grid-cols-2">
      {markets.map(({name, tasks, progress}) => <fieldset key={name} className="min-w-0 rounded-xl bg-white px-4 pb-3 pt-1">
        <legend className="rounded-lg bg-white px-2 pt-2 font-semibold">{name}</legend>
        <output className="block px-2 text-sm text-slate-600" aria-live="polite">{name} · {progress}</output>
        <div className="library-task-list text-sm leading-5">{tasks.map(({task, done, id}) =>
          <label key={id}><input type="checkbox" checked={done} aria-label={name + " — " + task} onChange={()=>
            setChecked(old => old.includes(id) ? old.filter(item=>item!==id) : [...old,id])
          }/>{task}</label>
        )}</div>
      </fieldset>)}
    </div>
    <a className="font-semibold underline" download={edition.filename} href={"data:text/plain;charset=utf-8,"+encodeURIComponent(report)}>{edition.download}</a>
  </section>;
}

function FurtherReading({current}:{current:string}) {
  return <nav aria-label="Further reading" className="mt-10 border-t pt-5">
    <h2>Further reading</h2>
    <ul className="space-y-3">{insights.filter(item=>item.path!==current).map(item=>
      <li key={item.path}><Link className="underline" to={item.path}>{item.title}</Link></li>)}</ul>
  </nav>;
}

function GuideExample({path}:{path:string}) {
  const example = guideExample(path);
  const target = example?.path;
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!target || !supabase) return;
    let current = true;
    // The guide needs only a published link. Do not request media or signed URLs.
    const request = supabase.from("portfolio_work").select("id,legacy_slug")
      .eq("status","published").eq("id",target.slice("/work/p-".length)).maybeSingle();
    void Promise.resolve(request).then(({data,error}) => {
      if (current && !error && data && portfolioUrl(data) === target) setActive(target);
    }).catch(() => { /* Keep the guide usable if the optional project is offline. */ });
    return () => { current = false; };
  }, [target]);
  if (!example || active !== example.path) return null;
  return <p className="mt-5"><Link className="font-semibold underline underline-offset-4" hrefLang="en" to={example.path}>{example.label}</Link></p>;
}

function GuideByline({path, label = "By Klexford"}:{path:string; label?:string}) {
  const date = guideDate(path);
  return date ? <p><Link to="/about" className="underline">{label}</Link> · <time dateTime={date.stamp}>{date.text}</time></p> : null;
}

function LaunchArticle({edition}:{edition:LaunchEdition}) {
  const {guide, lang, otherLang, otherPath} = edition;
  const fr = lang === "fr-CA";
  return <>
    <PageHero eyebrow={edition.eyebrow} title={guide.title} text={guide.intro} image={IMG.bookLaunch}>
      <Link className="btn-ghost" lang={otherLang} hrefLang={otherLang} to={otherPath}><Globe size={16} aria-hidden="true"/>{edition.otherLabel}</Link>
    </PageHero>
    <Detail back="/resources" label={edition.back}>
      <GuideByline path={guide.path} label={edition.byline}/>
      <div id="worksheet" className="my-6 border-l-4 border-brand-500 pl-4">
        <WorksheetLink edition={edition}/>
        <p className="mt-2 text-slate-700">{edition.worksheet.note}</p>
      </div>
      <RegionalLaunchChecks edition={edition} key={lang}/>
      {guide.sections.map(([heading, detail]) => <div key={heading}><h2>{heading}</h2><p>{detail}</p></div>)}
      <GuideExample path={guide.path}/>
      <section>
        <h2>{edition.references}</h2>
        <ul>{edition.sources.map(([label,href]) => <li key={href}><a className="underline" href={href}>{label}</a></li>)}</ul>
        <p className="mt-6"><Link className="underline" to={"/who-we-help/agencies#"+agencyLaunch.id}>{fr ? "Préparer les consignes pour les deux bandes-annonces (en anglais)" : agencyLaunch.linkLabel}</Link></p>
        {fr ? <p className="mt-6">Deux outils en anglais pour aller plus loin</p> : null}
        <ul className="mt-4">
          <li><Link className="underline" to="/tools/book-launch-checklist">{fr ? "Planifier les quatre semaines avant la parution" : "Use the four-week launch checklist"}</Link></li>
          <li><Link className="underline" to="/book-author-services/ai-book-trailers">{fr ? "Préparer le scénario d’une bande-annonce" : "Build a brief for your book trailer"}</Link></li>
        </ul>
      </section>
      <Link to={guide.to} className="btn-primary">{edition.action}<ArrowRight size={16}/></Link>
      {!fr && <FurtherReading current={guide.path}/>}
    </Detail>
  </>;
}

export function Article() {
  const { slug: id } = useParams();
  const edition = launchEdition("/resources/"+id);
  if (edition) return <LaunchArticle edition={edition}/>;
  const article = resources.find(r => slug(r.title) === id);
  if (!article) return <EmptyPath to="/resources" label="Browse resources"/>;
  const guide = readings[article.title];
  return <>
    <PageHero eyebrow={guide.group + " · " + article.type} title={article.title} text={guide.intro} image={article.image}/>
    <Detail back="/resources" label="All resources">
      <GuideByline path={resourcePath(article.title)}/>
      {resourcePath(article.title)==="/resources/how-to-measure-a-book-launch-campaign" && <><LaunchCalculator/><p><a className="font-semibold underline" href="/book-campaign-report.html">Open the printable book marketing case study worksheet</a></p></>}
      {article.notes.map((note, i) => <div key={note}><h2>{note}</h2><p>{guide.details[i]}</p></div>)}
      {resourcePath(article.title)==="/resources/how-klexford-connected-its-founder-profile-to-google-and-bing" && <section><h2>Check the evidence</h2><ul className="space-y-2">{discoverySources.map(([label, href])=><li key={href}><a className="underline" href={href}>{label}</a></li>)}</ul></section>}
      <GuideExample path={resourcePath(article.title)}/>
      <Link to={guide.to} className="btn-primary">{guide.action}<ArrowRight size={16}/></Link>
      <FurtherReading current={resourcePath(article.title)}/>
    </Detail>
  </>;
}

const checklists = {
  "book-launch-checklist": {
    title: "Book Launch Checklist", description: launchDescription,
    tasks: launchTasks,
    action: "Explore book marketing", to: "/book-author-services/book-marketing", icon: BookOpen
  },
  "website-inquiry-checklist": {
    title: "Website Inquiry Checklist", description: "Walk through your website with a test contact and follow an inquiry from first visit to handoff.",
    tasks: ["Read the homepage on a phone and identify the main offer.", "Find the contact action on a relevant service page.", "Check that required fields and error messages are easy to understand.", "Send an inquiry using test details and check the confirmation.", "Find the request in your inbox or CRM and confirm its owner.", "Verify that a reply or booking stops unnecessary reminders."],
    action: "Explore website services", to: "/website-development", icon: Globe
  }
};

export function ToolDirectory() {
  return <>
    <PageHero eyebrow="Tools" title="Plan your next step." text="Check your preparation for a book launch or a website inquiry, or request a focused review of a public page."/>
    <section className="library-content container-x"><div className="library-grid">{Object.entries(checklists).map(([id, tool]) =>
      <Link to={"/tools/" + id} key={id} className="library-tool"><tool.icon/><h2>{tool.title}</h2><p>{tool.description}</p><strong>Open checklist <ArrowRight size={16}/></strong></Link>)}
      <Link to="/tools/visibility-check" className="library-tool"><Search/><h2>Free Visibility Check</h2><p>Share one public book, author or business URL and your main goal for a scoped visibility review.</p><strong>Request a review <ArrowRight size={16}/></strong></Link>
    </div></section>
  </>;
}

type ChecklistId = (typeof checklistIds)[number];

function ChecklistBody({ id }: { id: ChecklistId }) {
  const tool = checklists[id];
  const storageKey = "kx-checklist-" + id;
  const [completed, setCompleted] = useState<string[]>(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      return Array.isArray(stored) ? tool.tasks.filter(task => stored.includes(task)) : [];
    } catch { return []; }
  });
  const complete = completed.length === tool.tasks.length;
  function update(next: string[]) {
    setCompleted(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Keep this session usable without device storage. */ }
  }
  return <>
    <PageHero eyebrow="Interactive checklist" title={tool.title} text={tool.description}/>
    <Detail back="/tools" label="All tools">
      <div className="library-progress"><ClipboardList size={20}/><strong aria-live="polite">{completed.length} of {tool.tasks.length} complete</strong></div>
      <div className="library-meter">
        <progress className="sr-only" max={tool.tasks.length} value={completed.length} aria-label="Checklist progress"/>
        <span aria-hidden="true" style={{ transform: `scaleX(${completed.length / tool.tasks.length})` }}/>
      </div>
      <div className="library-task-list">{tool.tasks.map(task => <label key={task}><input type="checkbox" checked={completed.includes(task)} onChange={e => update(e.target.checked ? [...completed, task] : completed.filter(c => c !== task))}/><span>{task}</span></label>)}</div>
      {complete && <p className="library-success" role="status"><Check size={18}/> All checks complete.</p>}
      <div className="library-task-actions"><Link className="btn-primary" to={tool.to}>{tool.action}<ArrowRight size={16}/></Link><button disabled={!completed.length} className="library-back" onClick={() => update([])}>Reset checklist</button></div>
      {id === "book-launch-checklist" && <section className="mt-12 space-y-6" aria-label="Book launch timeline">
        <h2 className="text-2xl font-semibold">A four-week book launch plan</h2>
        {launchTimeline.map(([when, step]) => <div key={when}><h3 className="font-semibold">{when}</h3><p>{step}</p></div>)}
        <nav aria-label="Book launch resources" className="grid gap-3">
          {launchEditions.map(edition => <WorksheetLink key={edition.lang} edition={edition}/>)}
          {launchResources.map(([href, label]) => <Link className="font-semibold underline" key={href} to={href}>{label}</Link>)}
        </nav>
      </section>}
    </Detail>
  </>;
}

export function Checklist() {
  const { slug: id } = useParams();
  const checklistId = checklistIds.find(value => id === value);
  if (!checklistId) return <EmptyPath to="/tools" label="Browse tools"/>;
  return <ChecklistBody key={checklistId} id={checklistId}/>;
}
