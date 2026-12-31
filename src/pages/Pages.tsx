import { calendarLabel, calendarLink } from "../launchCalendar";
import { visibility } from "../visibilityCheck";
import { DiscoveryWorksheet } from "../components/DiscoveryWorksheet";
import { regionalGuide } from "../insights";
import { frenchGuide } from "../launchEditions";
import { agencyLaunch, launchHandoff, listingOptions } from "../agencyLaunch";
import { BookingTimePreview } from "../components/BookingTimePreview";
import { bookingExample, bookGroups, departmentGuides } from "../departmentGuides";
import {authorLaunch, projectIntro, projectPlans, audienceExamples, audienceBriefs, audienceExtra, pages, launchIntro, regionalBrief, launchExamples, trailerPath, trailerIntro, trailerSteps, founderServices, companyProfiles, companyStory, regionalTools, parentStory, bioText, expertise, founderPath} from "../seo";
import { database, useWorkspaceData } from "../lib/operations";
import { ExpertRegistrationForm } from "../components/ExpertRegistrationForm";
import { useSiteSettings } from "../lib/siteSettings";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Check, Target, Megaphone, Rocket } from "lucide-react";
import { services, audiences, steps, IMG } from "../data";
import { Section, Heading, Img, PageHero, CTA, FAQ, field } from "../components/ui";
import { ServiceCards, AudienceCards } from "./Home";
import ExpertDirectory from "../components/ExpertDirectory";
import { portfolioUrl, usePublishedWork } from "../lib/portfolio";
import { FormField, InquiryForm, ProjectInquiryForm } from "../components/ProjectInquiryForm";

/* ---------- Services ---------- */
function ProjectHandover() {
  const [choice, setChoice] = useState(0);
  const [name, ...steps] = projectPlans[choice];
  const notes = [name + " | Klexford project checklist", ...steps.map((step, i) =>
    (i + 1) + ". " + step + "\nOwner: __________  Due: __________  Approved by: __________"
  ), "Handover links and open issues: ____________________"].join("\n\n");
  return <Section>
    <div id="project-management" className="mx-auto max-w-4xl scroll-mt-28 space-y-5">
      <h2 className="text-3xl font-semibold">Digital project management</h2>
      <p className="leading-7">{projectIntro}</p>
      <label className="block font-semibold">Choose an example checklist
        <select className="mt-2 block w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900" value={choice} onChange={e=>setChoice(Number(e.target.value))}>
          {projectPlans.map(([label],i)=><option key={label} value={i}>{label}</option>)}
        </select>
      </label>
      <ol aria-live="polite" className="list-decimal space-y-3 pl-6">{steps.map(step=><li key={step}>{step}</li>)}</ol>
      <a className="btn-primary" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(notes)} download={name.toLowerCase().replace(/ /g,"-")+"-checklist.txt"}>Download checklist (.txt)</a>
    </div>
  </Section>;
}

export function Services() {
  return (<>
    <PageHero eyebrow="Our Services" title="Five departments," accent="one connected team." text="Compare our services and go straight to the department you need. Book & Author Services is our flagship." image={IMG.office}>
      <Link to="/start-a-project" className="btn-primary">Start a Project</Link>
    </PageHero>
    <Section><ServiceCards /></Section>
    <ProjectHandover/>
    <Section className="bg-slate-50"><div className="capability-layout">
      <Heading eyebrow="Finding your team" pre="Start with" accent="your audience."/>
      <div><p className="max-w-xl text-lg">An author preparing for publication needs a different team from a business redesigning its booking system. Explore the services that fit your brief.</p>
      <Link to="/who-we-help" className="line-link mt-6">Find your team <ArrowRight size={16}/></Link></div></div></Section>
    <CTA />
  </>);
}

function ProjectExamples({ tags }: { tags: string[] }) {
  const { rows, loading, error, retry } = usePublishedWork({ categories: tags, limit: 4 });
  if (!loading && !error && !rows.length) return null;
  return <Section className="bg-slate-50">
    <Heading eyebrow="Related work" pre="Explore the" accent="project scope."/>
    {loading && <p className="mt-8" role="status">Loading related projects…</p>}
    {error && <p className="mt-8" role="status">Related projects couldn’t be loaded. <button className="underline" onClick={retry}>Try again</button></p>}
    {rows.length > 0 && <div className="mt-8 grid gap-5 md:grid-cols-2">{rows.map(w =>
      <Link className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 hover:border-brand-500" key={w.id} to={portfolioUrl(w)}>
        {w.image && <Img src={w.image} alt="" className="h-20 w-20 shrink-0 rounded-xl"/>}
        <div className="min-w-0 break-words"><small>{[w.category, w.legacy_slug ? "Illustrative brief" : "Portfolio"].filter(Boolean).join(" · ")}</small><h3 className="text-lg font-semibold">{w.title}</h3></div><ArrowRight size={17} className="ml-auto shrink-0"/>
      </Link>
    )}</div>}
  </Section>;
}

function FrenchLaunchLink() {
  return <Link className="underline underline-offset-4" lang="fr-CA" hrefLang="fr-CA" to={frenchGuide.path}>{authorLaunch.frGuide}</Link>;
}

export function ServiceDetail({ slug }: { slug: string }) {
  const service = services.find(s => s.slug === slug);
  const guide = departmentGuides[slug];
  if (!service || !guide) return <NotFound/>;
  const inquiry = "/start-a-project?" + new URLSearchParams({ service: service.title, source: service.route });
  const book = slug === "book-author-services";
  return <>
    <PageHero eyebrow={service.title} title={guide.headline} accent={book ? "Reach your readers." : undefined} text={guide.brief} image={service.image}>
      <Link className="btn-primary" to={inquiry}>Start a Project <ArrowRight size={16}/></Link>
      {service.slug === "website-development" && <Link className="btn-ghost" to="/resources/should-a-service-business-build-a-mobile-app-or-a-booking-website">Compare an app and a booking website</Link>}
      {service.slug === "crm-automation" && <a className="btn-ghost" href="#appointment-times">Check reminder times</a>}
      {book && <Link className="btn-ghost" to={trailerPath}>AI book trailers</Link>}
      {book && <Link className="btn-ghost" to="/book-author-services/book-marketing">Explore book marketing</Link>}
    </PageHero>
    {service.slug === "crm-automation" && <Section>
      <div className="mx-auto max-w-4xl space-y-6">
        <p>Founded by <Link className="underline" to={founderPath}>Ayodele Ezekiel</Link>, Klexford has offices in Albuquerque, New Mexico, and Lagos, Nigeria.</p>
        <BookingTimePreview/>
        <h2 className="text-3xl font-semibold">{bookingExample.title}</h2>
        <p className="leading-7">{bookingExample.intro}</p>
        <ol className="grid gap-5 md:grid-cols-2">
          {bookingExample.checks.map(([step, detail], i) => <li key={step} className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-semibold">{i+1}. {step}</h3>
            <p className="mt-3 leading-7 text-slate-600">{detail}</p>
          </li>)}
        </ol>
        <p>{bookingExample.note}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3 font-semibold underline">
          <Link to="/tools/website-inquiry-checklist">Test your website inquiry form</Link>
          <Link to="/resources/how-to-stop-duplicate-sms-messages-in-gohighlevel">Troubleshoot duplicate texts</Link>
        </div>
      </div>
    </Section>}
    {service.slug === "growth-studio" && <Section className="bg-slate-50">
      <div className="max-w-3xl space-y-4">
        <h2 className="text-3xl font-semibold">Can customers find the right service page?</h2>
        <p className="leading-7">{visibility.tip}</p>
        <Link className="inline-block font-semibold underline underline-offset-4" to={visibility.path}>{visibility.label}</Link>
      </div>
    </Section>}
    <Section><Heading eyebrow="Department services" pre="Choose the work" accent="your project needs."/>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{guide.scope.map(([name, text]) =>
        <article key={name} className="rounded-2xl border border-slate-200 bg-white p-7"><h3 className="text-xl font-semibold">{name}</h3><p className="mt-3 text-slate-600">{text}</p></article>
      )}</div>
    </Section>
    <Section className="bg-ink text-white"><div className="grid items-start gap-8 lg:grid-cols-2">
      <h2 className="text-4xl">Scope &amp; handover</h2><div><p className="text-lg">{guide.agreement}</p>
      <p className="mt-5">If the brief spans departments, agree on a coordinator and the delivery owner for each part of the work.</p>
      {book && <Link to={authorLaunch.path} className="mt-5 inline-block underline underline-offset-4">Plan a book launch in Canada and the US</Link>}
      <div className="mt-6 flex flex-wrap gap-4">{services.filter(s => guide.related.includes(s.slug)).map(s => <Link className="underline underline-offset-4" to={s.route} key={s.slug}>{s.title}</Link>)}</div></div>
    </div></Section>
    <ProjectExamples tags={guide.examples}/>
    <Section><Heading eyebrow="Before you start" pre="Questions about" accent={service.title}/><div className="mt-8"><FAQ items={[
      { q: guide.question, a: guide.answer }, { q: "How do we agree a price?", a: "Share your goals, timeline and what already exists. The written proposal sets out the deliverables, fees, dependencies and review rounds for your brief." }
    ]}/></div></Section><CTA to={inquiry}/>
  </>;
}

/* ---------- Book Marketing ---------- */
export function BookMarketing() {
  const blocks = [
    { icon: Target, t: "Define the reader", pts: ["Intended audience & genre", "Book stage & release date", "Current author platform", "Campaign goal"] },
    { icon: Megaphone, t: "Present the work", pts: ["Positioning review", "Campaign plan", "Author platform improvements", "Promotional assets & channels"] },
    { icon: Rocket, t: "Launch & review", pts: ["Agreed responsibilities & dates", "Deliverables & media costs", "Launch activity", "Post-launch review"] },
  ];
  return (<>
    <PageHero eyebrow="Book & Author Services" title="Book Marketing that" accent="reaches real readers." text={launchIntro} image={IMG.bookLaunch}>
      <Link to="/start-a-project?service=Book%20%26%20Author%20Services&type=Authors%20%26%20Publishers&source=%2Fbook-author-services%2Fbook-marketing" className="btn-primary">Plan My Launch</Link>
      <Link to={visibility.path} className="btn-ghost">Free AI visibility check</Link>
    </PageHero>
    <Section>
      <div className="grid gap-6 lg:grid-cols-3">
        {blocks.map((b, i) => (
          <div key={b.t} className="rounded-2xl border border-slate-200 p-8">
            <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-500"><b.icon /></span><span className="text-sm font-bold text-slate-400">STEP 0{i + 1}</span></div>
            <h3 className="mt-5 text-xl font-semibold">{b.t}</h3>
            <ul className="mt-5 space-y-3">{b.pts.map((p) => <li key={p} className="flex items-center gap-2 text-sm text-slate-600"><Check size={16} className="text-mint" />{p}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
    <Section className="bg-slate-50">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Img src={IMG.writing} className="aspect-[4/3] w-full rounded-3xl shadow-card" />
        <div>
          <Heading eyebrow="The Complete Pathway" pre="From manuscript to" accent="reader's hands" />
          <p className="mt-5 text-slate-600">Marketing works best when the book is ready. Combine your campaign with any of our book services:</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">{bookGroups.map(([t]) => <div key={t} className="flex items-center gap-2 rounded-lg bg-white p-3 text-sm font-medium shadow-sm"><Check size={16} className="text-brand-500" />{t}</div>)}</div>
          <Link to="/book-author-services" className="btn-primary mt-8">All Book Services</Link>
        </div>
      </div>
    </Section>
    <Section>
      <div className="max-w-3xl space-y-4 leading-7">
        <h2 className="text-3xl font-semibold">Can one team plan the launch and make the trailer?</h2>
        <p>Yes. Klexford can coordinate the launch calendar, script, storyboard and video edits. Agree on formats, revision rounds and usage rights before production.</p>
        <p>{regionalBrief}</p>
        <p>For a first novel, try choosing a scene that ends with a question. Let the trailer raise it and use the sample chapter to give readers their first clue.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3 underline">
          <Link to={trailerPath}>Build a trailer brief from one scene</Link>
          <Link to={regionalGuide.path}>Check your launch in Canada and the US</Link>
          <FrenchLaunchLink/>
          <Link to="/tools/book-launch-checklist">Use the four-week launch checklist</Link>
          <Link to={calendarLink}>{calendarLabel}</Link>
        </div>
      </div>
    </Section>
    <ProjectExamples tags={["Book Marketing", "Website"]}/>
    <Section><Heading eyebrow="Campaign review" pre="Know what" accent="to measure."/><p className="mt-6 max-w-2xl text-lg text-slate-600">Agree on the reporting period, media budget and approval owner ahead of launch. Review completed assets, qualified visits and email engagement. Include sales only when the author provides reliable figures and an agreed measurement basis.</p><Link className="mt-4 inline-block font-semibold underline" to="/resources/how-to-measure-a-book-launch-campaign">Compare channels with the free book launch calculator</Link></Section>
    <Section className="bg-slate-50">
      <h2 className="text-3xl font-semibold">Three example launch plans</h2>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {launchExamples.map(([heading,detail,href,label])=><article key={href} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="text-xl font-semibold">{heading}</h3>
          <p className="my-4 flex-1 leading-7 text-slate-600">{detail}</p>
          <Link className="font-semibold underline underline-offset-4" to={href}>{label}</Link>
        </article>)}
      </div>
      <p className="mt-8 max-w-3xl leading-7">{companyStory}</p>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <Link className="btn-ghost" to="/resources/how-to-compare-ai-book-trailer-production-quotes">Compare trailer quotes</Link>
        <Link className="underline" to={founderPath}>Meet Ayodele Ezekiel</Link>
      </div>
    </Section>
    <CTA title="Let's plan your book launch." to="/start-a-project?service=Book%20%26%20Author%20Services&source=%2Fbook-author-services%2Fbook-marketing" />
  </>);
}

/* ---------- Who We Help ---------- */
export function WhoWeHelp() {
  return (<>
    <PageHero eyebrow="Who We Help" title="Choose the pathway" accent="built for you." text="Six audience pathways, each linking to the services, work and process most relevant to you." />
    <Section><AudienceCards /></Section>
    <CTA />
  </>);
}

function AgencyLaunchHandoff() {
  const [selections, setSelections] = useState<Record<string, string>>({});
  const { markets, report } = launchHandoff(selections);
  return <Section className="bg-slate-50">
    <div className="scroll-mt-28" id={agencyLaunch.id}>
      <p className="eyebrow">Example agency brief</p>
      <h2 className="mt-3 text-3xl font-semibold">{agencyLaunch.title}</h2>
      <p className="mt-4 max-w-3xl leading-7">{agencyLaunch.example}</p>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
        <div>
          <h3 className="text-xl font-semibold">Who checks what?</h3>
          <ol className="mt-5 space-y-5">
            {agencyLaunch.roles.map(([role,task]) => <li key={role}>
              <strong>{role}</strong><p className="mt-1 leading-7 text-slate-700">{task}</p>
            </li>)}
          </ol>
          <Link className="mt-5 inline-block font-semibold underline underline-offset-4" to={regionalGuide.path}>{agencyLaunch.guideLabel}</Link>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <h3 className="text-xl font-semibold">Prepare your handoff</h3>
          <p className="mt-2 leading-7 text-slate-600">Select what each store shows today. Download a draft to complete with your client.</p>
          {markets.map(({name,currency,state,line}) => <div key={currency} className="mt-5 border-t pt-4">
            <label className="block font-semibold" htmlFor={"store-"+currency}>{name} · {currency}</label>
            <select id={"store-"+currency} value={state} className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3"
              onChange={e => setSelections({...selections,[currency]:e.target.value})}>
              {listingOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            <p className="mt-2 leading-6 text-slate-700" aria-live="polite">{line}</p>
          </div>)}
          <a className="mt-6 inline-block font-semibold underline underline-offset-4" download="book-trailer-handoff.txt"
            href={"data:text/plain;charset=utf-8,"+encodeURIComponent(report)}>Download handoff (.txt)</a>
        </div>
      </div>
    </div>
  </Section>;
}

export function AudienceDetail() {
  const { slug } = useParams();
  const a = audiences.find((x) => x.slug === slug);
  if (!a) return <NotFound />;
  const ex = audienceExtra[a.slug];
  const brief = audienceBriefs[a.slug];
  const [serviceTitle, check, guide] = audienceExamples[a.slug];
  return (<>
    <PageHero eyebrow="Who We Help" title={a.title} text={a.slug === "agencies" || a.route === authorLaunch.path ? pages[a.route][1] : a.desc} image={a.image}>
      <Link to={`/start-a-project?type=${encodeURIComponent(a.title)}&source=${encodeURIComponent(a.route)}`} className="btn-primary">Start a Project</Link>
      {a.slug === "authors-publishers" && <Link className="btn-ghost" to="/book-author-services/book-marketing">Plan a book launch</Link>}
    </PageHero>
    <Section>
      <div className="grid gap-12 lg:grid-cols-2">
        <div><Heading eyebrow="Your Needs" pre="What matters" accent="most to you" />
          <ul className="mt-8 space-y-4">{ex.needs.map((n) => <li key={n} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4"><Check className="text-mint" />{n}</li>)}</ul></div>
        <div><Heading eyebrow="Recommended" pre="Relevant" accent="services" />
          <div className="mt-8 space-y-4">{ex.svc.map((sl) => { const s = services.find((x) => x.slug === sl)!; return (
            <Link key={sl} to={s.route} className="flex items-center gap-4 rounded-xl border border-slate-200 p-4 hover:border-brand-500 hover:shadow-card"><Img src={s.image} className="h-16 w-16 rounded-lg" /><div><p className="font-semibold">{s.title}</p><p className="text-sm text-slate-600">{s.desc}</p></div></Link>); })}</div></div>
      </div>
    </Section>
    <Section className="bg-ink text-white"><div className="grid gap-8 lg:grid-cols-2"><h2 className="text-4xl">From brief to delivery</h2><p className="max-w-2xl text-lg">{brief.plan}</p></div></Section>
    <Section><div className="max-w-3xl space-y-4"><h2 className="text-3xl font-semibold">{serviceTitle}</h2><p className="leading-7"><strong>Example project check. </strong>{check}</p><Link className="font-semibold underline" to={guide}>{pages[guide][0].split(" | ")[0]}</Link></div></Section>
    {a.route === authorLaunch.path && <Section className="bg-slate-50">
      <div className="grid items-start gap-8 lg:grid-cols-2" id="reader-links">
        <div className="space-y-5">
          <h2 className="max-w-lg text-3xl font-semibold tracking-tight">{authorLaunch.heading}</h2>
          <p className="max-w-xl leading-7 text-slate-700">{authorLaunch.intro}</p>
          <div className="flex flex-col items-start gap-3 font-semibold">
            <Link className="underline underline-offset-4" to={regionalGuide.path}>{authorLaunch.enGuide}</Link>
            <FrenchLaunchLink/>
            <Link className="underline underline-offset-4" to={trailerPath}>Plan the final shot of a book trailer</Link>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 leading-7 sm:p-8">
          <p>{authorLaunch.example}</p>
          <ul className="my-5 space-y-2 border-l-2 border-brand-500 pl-5 font-semibold">
            <li>{authorLaunch.english}</li>
            <li lang="fr-CA">{authorLaunch.french}</li>
          </ul>
          <p className="text-slate-600">{authorLaunch.check}</p>
        </div>
      </div>
    </Section>}
    {a.slug === "agencies" && <AgencyLaunchHandoff/>}
    <ProjectExamples tags={brief.tags}/>
    <Section><Heading eyebrow="FAQ" pre="Questions from" accent={a.title} center /><div className="mt-10"><FAQ items={[{ q: brief.question, a: brief.answer }, { q: "What should I bring to the first conversation?", a: "Share your main goal, timeline, existing materials and a budget range. We use these details to agree on the work, the project owner and the review points." }]} /></div></Section>
    <CTA to={`/start-a-project?type=${encodeURIComponent(a.title)}&source=${encodeURIComponent(a.route)}`} />
  </>);
}

/* ---------- Experts ---------- */
export function Experts() {
  return (<>
    <PageHero eyebrow="Team & Experts" title="Specialists for" accent="each stage." text="Meet our experts, explore their portfolios and find the right specialty for your project.">
      <Link to="/become-an-expert" className="btn-primary">Become an Expert</Link><Link to="/login" className="btn-ghost">Expert Login</Link>
    </PageHero>
    <ExpertDirectory/>
    <Section className="bg-slate-50"><Heading eyebrow="Departments" pre="Explore by" accent="specialty."/><div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{services.map(s =>
      <article key={s.slug} className="rounded-2xl border border-slate-200 bg-white p-7">
        <s.icon size={24} className="text-brand-500"/><h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
        <p className="mt-3 text-slate-600">{s.items.join(" · ")}</p>
        <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
          <Link className="underline underline-offset-4" to={s.route}>Explore department</Link>
          <Link className="underline underline-offset-4" to={"/start-a-project?" + new URLSearchParams({ service:s.title, source:"/experts" })}>Discuss a brief</Link>
        </div>
      </article>)}</div></Section>
    <CTA title="Want to collaborate with Klexford?" text="We welcome skilled specialists in publishing, web, automation, growth and creative work." to="/become-an-expert" />
  </>);
}

export function BecomeExpert() {
  return <>
    <PageHero eyebrow="Become an Expert" title="Bring your" accent="specialism." text="Register to collaborate on publishing, websites, automation, campaigns or brand projects." image={IMG.agencies}/>
    <Section><div className="grid items-start gap-10 lg:grid-cols-5">
      <div className="lg:col-span-2"><h2 className="text-4xl">Join the expert team</h2>
        <p className="mt-4 text-slate-600">Create your profile and confirm your email. An administrator reviews your registration and approves access to the expert workspace.</p>
        <Link className="line-link mt-5" to="/expert">Already registered? Sign in <ArrowRight size={16}/></Link>
      </div>
      <div className="lg:col-span-3"><ExpertRegistrationForm /></div>
    </div></Section>
  </>;
}

export function VisibilityCheck() {
  const [review, setReview] = useState("");
  return <>
    <PageHero eyebrow="Free tool" title="AI visibility" accent="check." text={visibility.intro} image={IMG.growth_studio}>
      <a className="btn-primary" href="#compare-answers">Compare answers <ArrowRight size={16}/></a>
      <a className="btn-ghost" href="#request-review">Request a review</a>
    </PageHero>
    <DiscoveryWorksheet/>
    <Section className="bg-slate-50"><div id="request-review" className="mx-auto max-w-3xl scroll-mt-28">
      <h2 className="mb-4 text-3xl font-semibold">Request a free human review</h2>
      <p className="mb-6 leading-7">{visibility.review} This form does not include your worksheet entries.</p>
      <InquiryForm kind="visibility" action="Request review" owner={review === "Book or Author Visibility" ? "Author services lead" : "Website lead"}>
        <FormField label="Full name"><input name="name" autoComplete="name" required className={field}/></FormField>
        <FormField label="Email for your review"><input type="email" name="email" autoComplete="email" required className={field}/></FormField>
        <FormField label="Review type"><select name="reviewType" required value={review} onChange={e => setReview(e.target.value)} className={field}>
          <option value="" disabled>Select review type</option><option>Book or Author Visibility</option><option>Business Website Visibility</option>
        </select></FormField>
        <FormField label="Customer type"><select name="customerType" required defaultValue="" className={field}><option value="" disabled>Select audience</option>{audiences.map(a => <option key={a.slug}>{a.title}</option>)}<option>Other</option></select></FormField>
        <FormField label="Public page to review" wide><input type="url" name="url" required pattern="https?://.+" placeholder="https://" className={field}/></FormField>
        <FormField label="Main goal" wide><textarea name="goal" required rows={3} placeholder="What should a visitor find or do on this page?" className={field}/></FormField>
      </InquiryForm>
    </div></Section>
  </>;
}

/* ---------- About ---------- */
export function About() {
  const bio = useWorkspaceData("ceo-bio", async () => {
    const { data, error } = await database().from("site_settings").select("ceo_bio").eq("id", true).single();
    if (error) throw error;
    return data.ceo_bio as string;
  });
  return (<>
    <PageHero eyebrow="About Klexford" title="Publishing, Digital" accent="& Growth Services." text={companyStory} image={IMG.about1} />
    <Section>
      <div className="mx-auto max-w-3xl space-y-4 leading-7">
        <h2 className="text-3xl font-semibold">Our roots</h2>
        <p>{parentStory} <a className="underline" href="https://cyberworldgroups.com/">Visit CyberworldGroups</a></p>
        <p>Explore our <Link className="underline" to="/book-author-services/book-marketing">book launch plans</Link> or <Link className="underline" to={trailerPath}>create a trailer brief</Link>.</p>
        <p>Find Klexford on <a className="underline" href={companyProfiles.Clutch}>Clutch</a> and <a className="underline" href={companyProfiles["The Manifest"]}>The Manifest</a>.</p>
        <a className="inline-block underline" href="mailto:adminklexford@gmail.com">adminklexford@gmail.com</a>
        <h2 className="pt-5 text-2xl font-semibold">Free planning tools</h2>
        <ul className="list-disc space-y-2 pl-5">
          {regionalTools.map(([href,label]) =>
            <li key={href}><Link className="underline underline-offset-4" to={href}>{label}</Link></li>)}
        </ul>
      </div>
    </Section>
    <Section>
      <div className="grid gap-6 md:grid-cols-3">
        {[["Our mission", "Give every author and business a clear, connected path from idea to audience."], ["Our approach", "One agency brand, five departments, and an identified owner for every offer."], ["Our promise", "Agreed scope, honest reporting and quality review before every handover."]].map(([t, d]) => (
          <div key={t} className="rounded-2xl bg-brand-50 p-8"><h3 className="text-lg font-semibold text-brand-700">{t}</h3><p className="mt-3 text-slate-600">{d}</p></div>))}
      </div>
    </Section>
    <Section className="bg-ink text-white"><Heading eyebrow="Process" pre="How we" accent="work" center light />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{steps.map((st) => <div key={st.n} className="rounded-2xl border border-white/10 bg-white/5 p-6"><span className="text-3xl font-bold text-brand-500">{st.n}</span><h3 className="mt-3 font-semibold">{st.title}</h3><p className="mt-2 text-sm text-white/70">{st.desc}</p></div>)}</div>
    </Section>
    <Section>
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 sm:flex-row sm:gap-12">
        <img src="/images/ayodele-ezekiel.webp" alt="Ayodele Ezekiel" width="500" height="500"
          loading="lazy" className="w-full max-w-72 rounded-2xl"/>
        <div className="min-w-0 text-center sm:text-left">
          <p className="eyebrow">Founder &amp; CEO of Klexford</p>
          <h2 className="mt-2 text-4xl font-semibold">Ayodele Ezekiel</h2>
          {<p className="mt-4 whitespace-pre-line break-words leading-7 text-slate-600">{bio.data || bioText}</p>}
          <Link className="mt-4 inline-block underline" to={founderPath}>Meet Ayodele Ezekiel</Link>
        </div>
      </div>
    </Section>
    <CTA />
  </>);
}

/* ---------- Start a Project ---------- */
export function StartProject() {
  const { contact_email } = useSiteSettings();
  return <>
    <PageHero eyebrow="Start a Project" title="Tell us about" accent="your project." text="Choose one service or bring several departments into the same brief."/>
    <Section><div className="grid gap-10 lg:grid-cols-5">
      <div className="lg:col-span-2"><Img src={IMG.about2} alt="" className="aspect-[4/3] w-full rounded-2xl"/>
        <h2 className="mt-5 text-2xl">Prefer email?</h2><a href={`mailto:${contact_email}`} className="line-link mt-2">{contact_email} <ArrowRight size={15}/></a>
        <h2 className="mt-5 text-2xl">Prefer to call?</h2><a href="tel:+17408604870" className="line-link mt-2">+1 740 860 4870</a>
      </div>
      <div className="lg:col-span-3"><ProjectInquiryForm/></div>
    </div></Section>
  </>;
}

/* ---------- Legal & 404 ---------- */
export function Legal({ kind }: { kind: "privacy" | "terms" }) {
  const { contact_email } = useSiteSettings();
  const title = kind === "privacy" ? "Privacy Policy" : "Terms of Service";
  return (<>
    <PageHero eyebrow="Legal" title={title} text={kind === "privacy" ? "How Klexford handles information submitted through this website." : "Using the Klexford website and workspace."} />
    <Section><div className="mx-auto max-w-2xl space-y-5 text-lg">
      <h2 className="text-4xl">{kind === "privacy" ? "Inquiries and workspace records" : "Using the workspace"}</h2>
      <p>{kind === "privacy" ? "Klexford uses the information you submit to respond to your inquiry, review your application or manage your project. Authorized team members use the workspace to manage submissions and invoices. If you choose email, your email application opens a draft for you to review and send." : "Use your own account to access the team workspace. Keep your sign-in details and private invoice links secure. Contact the studio if you have a question about a project or invoice."}</p>
      {kind === "privacy" && <p>With your permission, we use Google Analytics cookies to measure public page visits, phone and email clicks, and successful inquiries and applications. We exclude form answers from these events. You can decline or withdraw consent through Cookie settings in the footer.</p>}
      <a className="line-link" href={`mailto:${contact_email}`}>Contact the studio <ArrowRight size={16}/></a>
    </div></Section>
  </>);
}

export function NotFound() {
  return <Section><div className="py-20 text-center"><p className="text-7xl font-bold text-brand-500">404</p><h1 className="mt-4 text-2xl font-semibold">Page not found</h1><Link to="/" className="btn-primary mt-8">Back Home</Link></div></Section>;
}

export function Founder() {
  return <>
    <PageHero eyebrow="Founder & CEO of Klexford" title="Ayodele" accent=" Ezekiel" text="Book marketing consultant and creative strategist"/>
    <Section>
      <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[16rem_1fr]">
        <img src="/images/ayodele-ezekiel.webp" width="500" height="500" className="w-full max-w-72 rounded-2xl" alt="Ayodele Ezekiel, founder and CEO of Klexford"/>
        <div className="space-y-5 leading-8">
          <p>{bioText}</p>
          <h2 className="text-2xl font-semibold">From book launch to reader outreach</h2>
          <p>{expertise}</p>
          <TrailerSample/>
          <p>Launching in two countries? <Link className="underline" to={regionalGuide.path}>Check the release dates, editions and store links for Canada and the United States</Link>.</p>
          <h2 className="text-2xl font-semibold">Work with Ayodele and the Klexford team</h2>
          {founderServices.map(([href,label,detail])=><div key={href}><Link to={href} className="font-semibold underline">{label}</Link><p>{detail}</p></div>)}
          <p><Link className="underline" to="/resources/how-klexford-connected-its-founder-profile-to-google-and-bing">Read Klexford’s search visibility case study</Link></p><p><Link className="underline" to="/resources/how-to-measure-a-book-launch-campaign">Try the book launch calculator</Link></p>
          <p><Link className="underline" to="/about">About Klexford</Link></p>
        </div>
      </div>
    </Section>
    <CTA />
  </>;
}

function TrailerSample() {
  // The public project ID is stable when an editor changes the title.
  const { rows } = usePublishedWork({ id: "8811cba9-b78c-4a4d-8b43-b997f1de548b", limit: 1 });
  const sample = rows[0];
  if (!sample || (!sample.video_path && !sample.drive_url)) return null;
  return <aside className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-slate-900">
    <h2 className="break-words text-xl font-semibold">Klexford portfolio · {sample.title}</h2>
    <p className="my-3 leading-7">Watch this memoir trailer on a phone. What do the records and the campaign poster tell you about the story before the cover appears? On the final frame, check how easily you can read the title.</p>
    <Link className="font-semibold underline" to={portfolioUrl(sample)}>Watch the book trailer and read the production brief</Link>
  </aside>;
}

export function BookTrailers() {
  const [title,setTitle] = useState("");
  const [scene,setScene] = useState("");
  const [format,setFormat] = useState("Vertical · 9:16");
  const [duration,setDuration] = useState("30 seconds");
  const [action,setAction] = useState("Read chapter one");
  const brief = [
    title.trim() || "Untitled book", duration + " · " + format,
    scene.trim() || "Choose a moment just before the reveal.",
    "Closing invitation — " + (action.trim() || "Find the book"),
    "Before production, confirm the cover, sample frame, sound rights, captions, delivery date and revision rounds."
  ].join("\n\n");
  return <>
    <PageHero eyebrow="Klexford · Book & Author Services" title="AI book trailer" accent=" production" text={trailerIntro} image={IMG.bookLaunch}>
      <a className="btn-primary" href="#brief">Build a trailer brief</a>
    </PageHero>
    <Section>
      <div className="grid gap-8 md:grid-cols-2">
        {trailerSteps.map(([heading,body])=><div key={heading}><h2 className="mb-3 text-2xl font-semibold">{heading}</h2><p className="leading-7">{body}</p></div>)}
      </div>
      <TrailerSample/>
    </Section>
    <Section>
      <div id="brief" className="grid scroll-mt-28 gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold">Build your trailer brief</h2>
          <p>Use a short description. Your answers stay on this page until you download them.</p>
          <label className="block">Book title<input className={field} value={title} maxLength={180} onChange={e=>setTitle(e.target.value)}/></label>
          <label className="block">Opening scene<textarea className={field} rows={4} maxLength={900} value={scene} onChange={e=>setScene(e.target.value)} placeholder="What should the viewer see first?"/></label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>Screen format<select className={field} value={format} onChange={e=>setFormat(e.target.value)}><option>Vertical · 9:16</option><option>Widescreen · 16:9</option><option>Square · 1:1</option></select></label>
            <label>Runtime<select className={field} value={duration} onChange={e=>setDuration(e.target.value)}><option>15 seconds</option><option>30 seconds</option><option>60 seconds</option></select></label>
          </div>
          <label className="block">What should readers do next?<input className={field} value={action} maxLength={160} onChange={e=>setAction(e.target.value)}/></label>
        </div>
        <div className="rounded-2xl bg-slate-900 p-7 text-white">
          <h3 className="text-xl font-semibold text-white">Your production notes</h3>
          <p className="my-6 whitespace-pre-wrap break-words leading-7">{brief}</p>
          <a className="inline-block rounded-lg bg-white px-5 py-3 font-semibold text-slate-900" download="book-trailer-brief.txt" href={"data:text/plain;charset=utf-8,"+encodeURIComponent(brief.replace(/[\uD800-\uDFFF]/gu,"�"))}>Download brief (.txt)</a>
        </div>
      </div>
      <div className="mt-10 flex flex-wrap gap-6 underline">
        <Link to={regionalGuide.path}>Check the Canadian and US versions of your trailer</Link>
        <FrenchLaunchLink/>
        <Link to={regionalGuide.to}>Plan your book launch</Link>
        <Link to={calendarLink}>{calendarLabel}</Link>
        <Link to="/resources/how-to-compare-ai-book-trailer-production-quotes">Compare production quotes</Link>
        <Link to="/resources/how-to-script-a-30-second-book-trailer">See a timed script</Link>
        <Link to="/resources/who-approves-the-face-in-an-ai-book-trailer">Review character approvals</Link>
        <Link to={founderPath}>Meet our founder, Ayodele Ezekiel</Link>
      </div>
    </Section>
    <CTA title="Discuss your book trailer" to="/start-a-project?service=Book%20%26%20Author%20Services&source=%2Fbook-author-services%2Fai-book-trailers" />
  </>;
}
