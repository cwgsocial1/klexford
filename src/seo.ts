import { markets, question, topics, visibility } from "./visibilityCheck";
import { agencyLaunch } from "./agencyLaunch";
import { feedPath, feedTitle, findArticle, guideDate, showsFeed, englishGuides } from "./guideFeed";
import { inquiryChecklist } from "./fieldGuides";
import { calendarId, calendarLink, calendarLabel, calendarHeading, calendarIntro, calendarExample } from "./launchCalendar";
import { launchDescription, launchTasks, launchTimeline, launchResources } from "./launchChecklist";
import { appointmentExamples, bookingExample, bookingTimeGuide, departmentGuides, rescheduleGuide } from "./departmentGuides";
import { insights, discoverySources, regionalGuide, launchMarkets } from "./insights";
import { frenchGuide, launchEdition, launchEditions, type LaunchEdition } from "./launchEditions";
export const companyProfiles = {
  Instagram: "https://www.instagram.com/klexfordofficial/",
  LinkedIn: "https://www.linkedin.com/company/klexford/",
  Clutch: "https://clutch.co/profile/klexford",
  "The Manifest": "https://themanifest.com/company/klexford",
} as const;

export const regionalTools = [
  [regionalGuide.path, "Check book prices, release dates and retailer links in Canada and the United States"],
  ["/crm-automation#appointment-times", "Preview appointment reminders in your customer’s time zone and yours"],
] as const;

export const companyStory = "Ayodele Ezekiel founded Klexford in 2025 and serves as its CEO. With offices in Albuquerque, New Mexico, and Lagos, Nigeria, the team of 20 provides book marketing, AI video production, website design and CRM automation.";
export const launchIntro = "Klexford plans book launches and produces AI book trailers for independent authors and publishers reaching readers in Canada, the United States and beyond.";
export const authorLaunch = {
  path: "/who-we-help/authors-publishers",
  heading: "Can I use one book link for Canada and the US?",
  intro: "Yes. Send readers to one book page where they can choose the edition and then the store. A Canadian reader may want the English edition, and a US reader may want the French one. Keep both choices available regardless of location.",
  example: "For example, if the English paperback is on sale in the US and the French paperback is on preorder in Canada, give each button its own label.",
  english: "Buy the English paperback in the US",
  french: "Précommander le livre broché en français au Canada",
  check: "Open each link on a phone. Match the sample language, release date and format to the listing, then check that Canadian prices show CAD and US prices show USD.",
  enGuide: "Canada and US launch checklist",
  frGuide: "Guide en français pour le Canada et les États-Unis"
} as const;

export const regionalBrief = "For a launch in both countries, share your cover, synopsis and release date for each edition. We can plan the reader emails, script the trailer and create separate endings if one store is taking preorders while the other is already selling the book.";
export const launchExamples = [
  ["A debut novel with a finished cover", "Open a 30-second trailer with one unresolved scene. End on the cover and a link to chapter one. Use the same opening line on the sample page so readers know they landed in the right place.", "/resources/how-to-script-a-30-second-book-trailer", "See the timed trailer script"],
  ["A nonfiction author building an email list", "Turn one chapter into a useful worksheet. Offer it on an author website, explain what future emails will contain and give readers a separate choice to join the newsletter. Test the download and welcome email on a phone.", "/tools/website-inquiry-checklist", "Check the signup experience"],
  ["A backlist title with a small ad budget", "Choose two reader groups and give each a separate campaign link. Keep the book description and offer constant. Compare the cost of a sample start before deciding where to spend the next part of the budget.", "/resources/how-to-measure-a-book-launch-campaign", "Compare campaign results"]
] as const;
export const parentStory = "Our parent company and partner, CyberworldGroups, began operations in 2020 and registered in 2024.";
export const trailerPath = "/book-author-services/ai-book-trailers";
export const trailerIntro = "Klexford produces AI book trailers for authors and publishers. For launches in Canada and the United States, we can pair one story with two local release messages.";
export const trailerSteps = [
  ["Choose a scene readers can picture", "For fiction, start with a decision just before the consequences unfold. For nonfiction, show a problem the book helps solve. A synopsis, a short excerpt and your cover are enough to start a conversation."],
  ["Approve the look before production", "Agree on a script and sample frame first. Mark details that must stay consistent, such as a character’s age, the decade or a distinctive object. To leave faces to the reader’s imagination, build the scene around objects and sound."],
  ["Decide where the trailer will run", "A vertical teaser for a phone and a widescreen video for a launch event need different framing. Confirm the runtime, formats, captions, music and voice permissions, revision rounds and intended advertising use in the project brief."],
  ["Example storyboard for a fictional mystery", "0–5 seconds. A hotel clerk slides a key across the counter. 5–13 seconds. The guest opens a door to a room filled with her own luggage. 13–23 seconds. A handwritten tag says she checked out yesterday. 23–30 seconds. Show the cover and invite viewers to read chapter one."]
] as const;
export const projectIntro = "Klexford coordinates projects that span design, marketing and automation. Agree on one owner for each deliverable, who can approve it and what has to work before launch.";
export const projectPlans = [
  ["Book launch", "Author approves the cover and excerpt", "Designer prepares the trailer and sample page", "Campaign lead tests the sample link on a phone and checks that the right chapter arrives"],
  ["Booking website", "Business owner confirms hours and service areas", "Web designer connects the form to the calendar", "Booking lead reschedules a test appointment and checks that the old reminder stops"],
  ["CRM migration", "Operations lead approves the field map", "CRM specialist imports a small set of test records", "Account owner checks record counts, assignments and opt-out settings before the full import"]
] as const;
export const founderServices = [
  ["/book-author-services/book-marketing","Book marketing","Plan a launch around one reader action and measure the response."],
  [trailerPath,"AI video production and creative strategy","Choose the hook, storyboard the scene and plan short edits for social media."],
  ["/growth-studio","Digital advertising and social media marketing","Compare campaign creative and decide which audience to reach next."],
  ["/crm-automation","CRM automation","Connect inquiries to a booking calendar and prevent duplicate follow-ups."],
  ["/website-development","Website design and mobile app consulting","Compare the costs and benefits of a booking site and an app."],
  ["/services#project-management","Project management","Define responsibilities, approval dates and the files needed at handover."]
] as const;
export const founderPath = "/ayodele-ezekiel";
export const bioText = "Ayodele Ezekiel is the founder and CEO of Klexford, an agency with offices in Albuquerque, New Mexico, and Lagos, Nigeria. As a book marketing consultant and creative strategist, he helps authors plan launches and turn scenes from their books into short AI video trailers.";
export const expertise = "His work spans AI video production, digital advertising, social media marketing and CRM automation. For a book launch, he can help an author choose a scene for a trailer, design a page where readers can request a sample and set up the email that delivers it. He also advises businesses on website design, mobile apps and project management.";
export const audienceExtra: Record<string, { needs: string[]; svc: string[] }> = {
  "authors-publishers": { needs: ["Reach the right readers", "A professional, ready-to-publish book", "An author platform that grows"], svc: ["book-author-services", "website-development", "branding-creative"] },
  creators: { needs: ["A portfolio that wins work", "A recognisable brand", "Organised inquiries"], svc: ["website-development", "branding-creative", "crm-automation"] },
  agencies: { needs: ["Reliable white-label delivery", "Clear scope & communication", "Defined responsibilities"], svc: ["website-development", "branding-creative", "crm-automation"] },
  "home-services": { needs: ["More estimate requests", "Fast follow-up", "Repeat customers"], svc: ["website-development", "crm-automation", "growth-studio"] },
  appointments: { needs: ["Easy online booking", "Fewer no-shows", "Consistent communication"], svc: ["crm-automation", "website-development", "growth-studio"] },
  "local-businesses": { needs: ["Be found locally", "A credible brand", "Organised inquiries"], svc: ["website-development", "growth-studio", "branding-creative"] },
};

export const audienceBriefs: Record<string, { plan: string; question: string; answer: string; tags: string[] }> = {
  "authors-publishers": {
    plan: "Choose the intended reader and release window first. Check what the manuscript needs, agree on cover and interior formats, then prepare the author page, sample and launch materials.",
    question: "Can an author commission only a launch plan?", answer: "Yes. Tell us the genre, release stage and existing reader channels. We can scope positioning, assets and activity around those without adding editing or design.", tags: ["Book Marketing", "Website"]
  },
  creators: {
    plan: "Select the work you want to be hired for. Turn those examples into a portfolio, align the identity and connect service pages to an inquiry form you can manage.",
    question: "Can I keep my existing identity?", answer: "Bring your logo, colours, type choices and portfolio. We can start from those materials and agree which gaps, if any, need design work.", tags: ["Branding"]
  },
  agencies: {
    plan: "Share the client brief and delivery standard. Agree on the assets your team supplies, who speaks to the client, how reviews run and who owns each handover.",
    question: "Who handles feedback from the end client?", answer: "Agree one contact before delivery. Your account lead can collect consolidated feedback and send it to the assigned Klexford specialist at each review round.", tags: ["Website", "Branding"]
  },
  "home-services": {
    plan: "Capture the service area, job type and preferred date at inquiry. Send the request to the estimate owner, record the reply and stop estimate reminders once a booking is confirmed.",
    question: "Can different service areas have different owners?", answer: "Yes, if the selected platform supports the routing. Map each area to an owner, choose a fallback for unmatched requests and test with sample addresses.", tags: ["Automation"]
  },
  appointments: {
    plan: "Map availability and booking rules before choosing a calendar. Confirm each request, handle cancellations, and make sure staff can see replies that need personal attention.",
    question: "What happens when a customer reschedules?", answer: "We check how the booking system records changes, cancel reminders associated with the old appointment and test that the replacement reminder uses the new time.", tags: ["Growth Studio", "Automation"]
  },
  "local-businesses": {
    plan: "Start with the services, opening hours and locations people search for. Build a clear route from those pages to a call or inquiry and identify who handles each new request.",
    question: "Can we start with one branch or location?", answer: "Yes. Scope one location first and agree how to track its inquiries. Reuse the working approach for additional locations once the team has reviewed it.", tags: ["Growth Studio", "Branding"]
  },
};

export const audienceExamples: Record<string, [string, string, string]> = {
  "authors-publishers": [
    "Book marketing and launch planning for authors",
    "Before promoting a memoir, open the trailer link on a phone. Can a reader recognise the cover, request a chapter and find the email? Track chapter requests separately from trailer views to see where readers drop off.",
    "/resources/how-to-measure-a-book-launch-campaign"
  ],
  "creators": [
    "Portfolio websites for creators and personal brands",
    "A photographer offers both weddings and commercial shoots. Give each gallery its own inquiry link. Send a test request from each gallery and check that the photographer can tell which service the visitor chose.",
    "/tools/website-inquiry-checklist"
  ],
  "agencies": [
    "White-label project management for agencies",
    "For a website launch, give one person approval over the page copy and another responsibility for form testing. Before handover, submit a test inquiry and ask the account lead to locate it in the client’s CRM.",
    "/tools/website-inquiry-checklist"
  ],
  "home-services": [
    "GoHighLevel and estimate follow-up for home services",
    "A cleaning company gets an estimate request through its website. Test one address inside the service area and one outside. Check who receives each inquiry, then book the first job and confirm that the estimate reminders stop.",
    "/resources/how-to-stop-duplicate-sms-messages-in-gohighlevel"
  ],
  "appointments": [
    "Online booking and appointment reminder automation",
    "A salon client moves a Friday appointment to Monday. Use a test booking to check the calendar, the confirmation and the reminder queue. Only the Monday appointment should have a reminder waiting.",
    "/resources/how-to-stop-duplicate-sms-messages-in-gohighlevel"
  ],
  "local-businesses": [
    "Local business websites and digital advertising",
    "A business advertises two branches. Follow each ad to its landing page, check the hours and phone number, then submit a test inquiry. Confirm that the right branch receives it and that the campaign report counts it once.",
    "/tools/website-inquiry-checklist"
  ]
};
export const pages: Record<string, [string,string]> = {
  ...Object.fromEntries([...englishGuides, frenchGuide].map(guide =>
    [guide.path, [guide.title + " | Klexford", guide.intro] as [string, string]]
  )),
  "/book-author-services": [
    "Book & Author Services | Klexford",
    "Book marketing first, plus everything an author needs to prepare, design and publish."
  ],
  "/website-development": [
    "Website Design & Mobile App Consulting | Klexford",
    "Klexford designs websites and advises businesses on mobile apps, booking tools, integrations and the cost of maintaining each option."
  ],
  "/crm-automation": [
    "GoHighLevel CRM Setup & Booking Automation | Klexford",
    "Klexford sets up GoHighLevel CRM and booking automation for Canadian and US businesses. Check appointment reminders in your team’s and customer’s time zones."
  ],
  "/growth-studio": [
    "Digital Advertising & Social Media Marketing | Klexford",
    "Klexford plans paid ads and social media campaigns for authors and small businesses, tracking chapter requests, inquiries and bookings."
  ],
  "/branding-creative": [
    "Creative Strategy, Branding & AI Video Production | Klexford",
    "Klexford creates brand identities, campaign graphics and promotional videos for authors and businesses, from the first concept to final files."
  ],
  "/who-we-help/authors-publishers": [
    "Book launch planning for Canada and the US | Klexford",
    "Klexford helps authors and publishers plan book launches, trailers and author websites. Check Canadian and US store links with a guide in English or French."
  ],
  "/who-we-help/creators": [
    "Portfolio websites for creators and personal brands | Klexford",
    "Portfolio websites, brand identity, content and inquiry management."
  ],
  "/who-we-help/agencies": [
    "White-label project management for agencies | Klexford",
    "Klexford helps agencies deliver websites, creative work and CRM automation under their own brand. Plan a book launch in Canada and the United States."
  ],
  "/who-we-help/home-services": [
    "GoHighLevel and estimate follow-up for home services | Klexford",
    "Websites, estimate inquiries, follow-up and campaigns — cleaning businesses included."
  ],
  "/who-we-help/appointments": [
    "Online booking and appointment reminder automation | Klexford",
    "Booking, CRM, reminders, websites and customer communication."
  ],
  "/who-we-help/local-businesses": [
    "Local business websites and digital advertising | Klexford",
    "Business websites, visibility, branding and organised customer inquiries."
  ],
  "/services": [
    "Services & Digital Project Management | Klexford",
    "Explore publishing, website design, CRM automation, marketing and branding services for authors and businesses."
  ],
  "/who-we-help": [
    "Who We Help | Klexford",
    "Find services for authors, publishers, creators, agencies and local businesses."
  ],
  "/work": [
    "Project Portfolio | Klexford",
    "Explore examples of publishing, marketing, design and website projects from Klexford."
  ],
  "/experts": [
    "Team and Experts | Klexford",
    "Meet the specialists behind Klexford’s publishing, technology and marketing services."
  ],
  "/become-an-expert": [
    "Become a Klexford Expert | Klexford",
    "Apply to join the Klexford team and share your experience and portfolio."
  ],
  "/resources": [
    "Publishing and Marketing Guides | Klexford",
    "Read practical guides on book launches, website inquiries, brand identity and customer follow-up."
  ],
  "/tools": [
    "Free Tools and Checklists | Klexford",
    "Test a book launch, trace a website inquiry or compare AI answers for Canada, the US and worldwide."
  ],
  [visibility.path]: [visibility.title, visibility.description],
  "/tools/book-launch-checklist": [
    "Free Book Launch Checklist and Calendar | Klexford",
    launchDescription
  ],
  "/tools/website-inquiry-checklist": [
    inquiryChecklist.title + " | Klexford",
    inquiryChecklist.description
  ],
  "/start-a-project": [
    "Start a Project | Klexford",
    "Tell Klexford about your goals, timeline and project needs."
  ],
  "/terms": [
    "Terms of Service | Klexford",
    "Read the terms for using Klexford and its services."
  ],
  "/privacy": [
    "Privacy Policy | Klexford",
    "Learn how Klexford handles personal information."
  ]
,
  "/": ["Klexford | Book Marketing, AI Video & Digital Growth", "Klexford helps authors and businesses with publishing, book marketing, AI video production, websites and CRM automation. Founded by Ayodele Ezekiel."],
  "/about": ["About Klexford | Agency and Founder Ayodele Ezekiel", "Ayodele Ezekiel founded Klexford, a book marketing and AI video production agency with offices in Albuquerque, New Mexico, and Lagos, Nigeria."],
  [trailerPath]: ["AI Book Trailer Production for Authors | Klexford",trailerIntro],
  [founderPath]: ["Ayodele Ezekiel | Book Marketing Consultant & Klexford Founder", "Meet Ayodele Ezekiel, founder and CEO of Klexford, a book marketing consultant and creative strategist specializing in AI video and digital growth."],
  "/book-author-services/book-marketing": ["Book Marketing, Launch Plans & AI Book Trailers | Klexford", launchIntro]
};
export function alternateEditions(path:string, origin:string) {
  return launchEdition(path) ? launchEditions.map(({guide,lang}) => ({lang,href:origin+guide.path})) : [];
}

export function socialPageType(path:string) {
  return path === founderPath ? "profile" : findArticle(path) ? "article" : "website";
}

function serviceMarkets(path:string) {
  const countries = launchMarkets.map(({name}) => ({"@type":"Country",name}));
  if (path === "/crm-automation") return {areaServed:["Lagos, Nigeria", "Albuquerque, New Mexico", ...countries]};
  if (path === trailerPath || path === regionalGuide.to) return {areaServed:countries};
  return {};
}

export function graph(origin:string, path:string) {
  const article = findArticle(path);
  const edition = launchEdition(path);
  const org = origin + "/#organization", person = origin + founderPath + "#person";
  const servicePaths = [trailerPath, "/book-author-services", "/book-author-services/book-marketing", "/website-development", "/crm-automation", "/growth-studio", "/branding-creative"];
  const service = servicePaths.includes(path);
  const department = departmentGuides[path.slice(1)];
  const serviceCatalog = servicePaths.map(route => ({
    "@type": "Offer",
    itemOffered: {"@type": "Service", "@id": origin + route + "#service",
      name: pages[route][0].split(" | ")[0], url: origin + route, provider: {"@id": org}, ...serviceMarkets(route)}
  }));
  const projectService = {"@type":"Service","@id":origin+"/services#project-management",name:"Digital project management",url:origin+"/services#project-management",provider:{"@id":org}};
  serviceCatalog.push({"@type":"Offer",itemOffered:projectService});
  const site = origin + "/#website";
  const subject = article && serviceCatalog.find(offer => offer.itemOffered.url === origin + article.to);
  const parents = path.startsWith("/resources/") ? ["/resources"]
    : path === visibility.path ? ["/tools"]
    : path.startsWith("/who-we-help/") ? ["/who-we-help"]
    : path.startsWith("/book-author-services/") ? ["/services", "/book-author-services"]
    : service ? ["/services"] : [];
  const trail = ["/", ...parents, path];
  const breadcrumb = origin + path + "#breadcrumb";
  return {"@context":"https://schema.org","@graph":[
    {"@type":"WebSite","@id":site,url:origin+"/",name:"Klexford",publisher:{"@id":org}},
    {"@type":"Organization","@id":org,name:"Klexford",url:origin+"/",sameAs:Object.values(companyProfiles),founder:{"@id":person},foundingDate:"2025",numberOfEmployees:{"@type":"QuantitativeValue",value:20},
      description:companyStory,
      ...(path === "/" || path === "/services" ? {hasOfferCatalog:{"@type":"OfferCatalog",name:"Klexford services",itemListElement:serviceCatalog}} : {}),
      email:"adminklexford@gmail.com",address:[
        {"@type":"PostalAddress",addressLocality:"Albuquerque",addressRegion:"NM",addressCountry:"US"},
        {"@type":"PostalAddress",addressLocality:"Lagos",addressCountry:"NG"}],
      parentOrganization:{"@type":"Organization",name:"CyberworldGroups",url:"https://cyberworldgroups.com/"}},
    {"@type":"Person","@id":person,name:"Ayodele Ezekiel",jobTitle:"Founder and CEO",description:bioText,worksFor:{"@id":org},url:origin+founderPath,image:origin+"/images/ayodele-ezekiel.webp",knowsAbout:["Book marketing","AI video production","Digital advertising","CRM automation","Social media marketing","Creative strategy","Website design","Mobile app consulting","Project management"]},
    ...(service ? [{"@type":"Service","@id":origin+path+"#service",name:pages[path][0].split(" | ")[0],description:pages[path][1],url:origin+path,
      ...serviceMarkets(path),
      serviceType:path === "/crm-automation" ? ["GoHighLevel CRM setup", "Lead follow-up", "Booking automation", "Workflow troubleshooting"] : path === trailerPath ? "AI book trailer production" : department ? department.scope.map(([name]) => name) : ["Book marketing", "Book launch planning", "AI book trailer production"],
      provider:{"@id":org}}] : []),
    ...(path !== "/" ? [{"@type":"BreadcrumbList","@id":breadcrumb,
      itemListElement:trail.map((route,index)=>({"@type":"ListItem",position:index+1,
        name:route === "/" ? "Klexford" : pages[route][0].split(" | ")[0],item:origin+route}))}] : []),
    ...(article ? [{"@type":"Article",datePublished:article.published,dateModified:article.updated,
      ...(edition ? {
        inLanguage:edition.lang, citation:edition.sources.map(([,href])=>href),
        hasPart:{"@type":"DigitalDocument",name:edition.worksheet.title,description:edition.worksheet.note,
          url:origin+edition.worksheet.path,inLanguage:edition.lang,encodingFormat:"application/pdf",isAccessibleForFree:true,
          publisher:{"@id":org}},
        [edition.lang === "en" ? "workTranslation" : "translationOfWork"]:{"@id":origin+edition.otherPath+"#article"}
      } : {}),
      ...(subject ? {about:subject.itemOffered} : article.to === founderPath ? {about:{"@id":person}} : {}),"@id":origin+path+"#article",headline:article.title,description:article.intro,author:{"@id":org},publisher:{"@id":org},mainEntityOfPage:origin+path}] : []),
    {"@type":path===founderPath?"ProfilePage":path==="/about"?"AboutPage":"WebPage",url:origin+path,...(edition ? {inLanguage:edition.lang} : {}),isPartOf:{"@id":site},...(path !== "/" ? {breadcrumb:{"@id":breadcrumb}} : {}),...(service || article ? {mainEntity:{"@id":origin+path+(article?"#article":"#service")}} : {}),name:pages[path][0],publisher:{"@id":org},...(path===founderPath || path==="/" || path==="/about" ? {mainEntity:{"@id":path===founderPath?person:org}} : {})}
  ]};
}

export function renderPage(html:string, origin:string, path:string) {
  const escape = (s:string) => s.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const [title, description] = pages[path].map(escape);
  const url = origin + path;
  const article = findArticle(path);
  const edition = launchEdition(path);
  const department = departmentGuides[path.slice(1)];
  const audienceKey = path.startsWith("/who-we-help/") ? path.slice("/who-we-help/".length) : "";
  const example = audienceExamples[audienceKey];
  const brief = audienceBriefs[audienceKey];
  const fr = edition?.lang === "fr-CA";
  const date = guideDate(path);
  const bylineDate = date ? ' · <time datetime="'+date.stamp+'">'+escape(date.text)+'</time>' : "";
  const feedLink = showsFeed(path) ? '<link type="application/atom+xml" rel="alternate" title="'+feedTitle+'" href="'+escape(origin+feedPath)+'">' : "";
  const follow = path === "/resources" ? '<p>Follow new guides in your reader with the <a href="'+feedPath+'">Klexford Atom feed</a>.</p>' : "";
  const alternateLinks = alternateEditions(path,origin).map(({lang,href}) =>
    '<link rel="alternate" hreflang="'+lang+'" href="'+escape(href)+'">').join("");
  const sheetLink = ({worksheet, lang}:LaunchEdition) =>
    '<a type="application/pdf" lang="'+lang+'" hreflang="'+lang+'" href="'+escape(worksheet.path)+'">'+escape(worksheet.label)+'</a>';
  const regionalChecks = edition
    ? '<p><a lang="'+edition.otherLang+'" hreflang="'+edition.otherLang+'" href="'+edition.otherPath+'">'+escape(edition.otherLabel)+'</a></p>'+
      '<div id="worksheet"><p>'+sheetLink(edition)+'</p><p>'+escape(edition.worksheet.note)+'</p></div>'+
      '<h2>'+escape(edition.heading)+'</h2>' + edition.markets.map(({name,checks}) =>
      '<h3>'+escape(name)+'</h3><ul>'+checks.map(task=>'<li>'+escape(task)+'</li>').join("")+'</ul>'
    ).join("") : "";
  const authorExample = path === authorLaunch.path ? [
    '<section id="reader-links"><h2>'+escape(authorLaunch.heading)+'</h2>',
    '<p>'+escape(authorLaunch.intro)+'</p><p>'+escape(authorLaunch.example)+'</p>',
    '<ul><li>'+escape(authorLaunch.english)+'</li><li lang="fr-CA">'+escape(authorLaunch.french)+'</li></ul>',
    '<p>'+escape(authorLaunch.check)+'</p>',
    '<a href="'+regionalGuide.path+'">'+escape(authorLaunch.enGuide)+'</a></section>'
  ].join("") : "";
  const frenchShortcut = path === authorLaunch.path || path === regionalGuide.to || path === trailerPath
    ? '<p><a lang="fr-CA" hreflang="fr-CA" href="'+frenchGuide.path+'">'+escape(authorLaunch.frGuide)+'</a></p>' : "";
  const handoff = audienceKey === "agencies" ?
    '<section id="'+agencyLaunch.id+'"><h2>'+escape(agencyLaunch.title)+'</h2><p>'+escape(agencyLaunch.example)+'</p><ol>'+
    agencyLaunch.roles.map(([role,task]) => '<li><strong>'+escape(role)+'</strong> '+escape(task)+'</li>').join("")+
    '</ol><a href="'+escape(regionalGuide.path)+'">'+escape(agencyLaunch.guideLabel)+'</a></section>' : "";
  const regionalReferences = edition
    ? '<h2>'+escape(edition.references)+'</h2><ul>'+edition.sources.map(([label,href])=>
      '<li><a href="'+escape(href)+'">'+escape(label)+'</a></li>').join("")+'</ul>'+
      '<p><a href="/who-we-help/agencies#'+agencyLaunch.id+'">'+escape(fr ? "Préparer les consignes pour les deux bandes-annonces (en anglais)" : agencyLaunch.linkLabel)+'</a></p>' : "";
  const guideLinks = (items:ReadonlyArray<readonly [string,string]>) =>
    '<nav aria-label="Related tools and guides"><h2>Related tools and guides</h2><ul>' +
    items.map(([href,label]) => '<li><a href="'+escape(href)+'">'+escape(label)+'</a></li>').join("") + '</ul></nav>';
  const calendarShortcut = '<p><a href="'+escape(calendarLink)+'">'+escape(calendarLabel)+'</a></p>';
  const body = path === visibility.path ? [
    '<h1>AI visibility check</h1><p>'+escape(visibility.intro)+'</p>',
    '<section id="compare-answers"><h2>'+escape(visibility.heading)+'</h2><ol>',
    visibility.steps.map(step => '<li>'+escape(step)+'</li>').join(""), '</ol>',
    topics.slice(0,2).map(topic => '<h3>'+escape(topic)+'</h3><ul>'+
      markets.map(market => '<li><strong>'+market+'</strong> '+escape(question(topic,market))+'</li>').join("") + '</ul>').join(""),
    '<h3>What counts as a citation?</h3><p>'+escape(visibility.example)+'</p><p>'+escape(visibility.limit)+'</p>',
    '<h3>What if my name is missing?</h3><p>'+escape(visibility.next)+'</p>',
    '<a href="'+visibility.caseStudy+'">'+escape(visibility.studyLabel)+'</a></section>',
    '<section id="request-review"><h2>Request a free human review</h2><p>'+escape(visibility.review)+'</p>',
    '<p>Enable JavaScript to record results, download notes or send a review request.</p></section>',
    '<a href="/tools">Browse all tools</a>'
  ].join("") : path === "/tools/website-inquiry-checklist" ?
    '<h1>'+escape(inquiryChecklist.title)+'</h1><p>'+description+'</p><ol>'+
    inquiryChecklist.tasks.map(task => '<li>'+escape(task)+'</li>').join("")+'</ol>'+
    '<a href="'+escape(inquiryChecklist.to)+'">'+escape(inquiryChecklist.action)+'</a>'+
    '<h2>'+escape(inquiryChecklist.exampleTitle)+'</h2><p>'+escape(inquiryChecklist.example)+'</p>'+
    guideLinks(inquiryChecklist.links)
    : path === "/tools/book-launch-checklist" ?
    '<h1>Book Launch Checklist</h1><p>'+escape(launchDescription)+'</p>'+calendarShortcut+'<ol>'+
    launchTasks.map(task => '<li>'+escape(task)+'</li>').join("")+
    '</ol><a href="/book-author-services/book-marketing">Explore book marketing</a>'+
    '<section id="'+calendarId+'"><h2>'+escape(calendarHeading)+'</h2><p>'+escape(calendarIntro)+'</p>'+
    '<p>'+escape(calendarExample)+'</p><p>Enable JavaScript to download a calendar (.ics) or a checklist (.txt).</p></section>'+
    '<h2>A four-week book launch plan</h2>'+
    launchTimeline.map(([when,step]) => '<h3>'+escape(when)+'</h3><p>'+escape(step)+'</p>').join("")+
    '<nav aria-label="Book launch resources">'+launchEditions.map(item=>'<p>'+sheetLink(item)+'</p>').join("")+
      launchResources.map(([href,label]) => '<p><a href="'+escape(href)+'">'+escape(label)+'</a></p>').join("")+'</nav>'
    : path === "/services" ? '<h1>Klexford services</h1><p>'+description+'</p><section id="project-management"><h2>Digital project management</h2><p>'+escape(projectIntro)+'</p>'+projectPlans.map(([name,...steps])=>'<h3>'+escape(name)+'</h3><ol>'+steps.map(step=>'<li>'+escape(step)+'</li>').join("")+'</ol>').join("")+'</section><a href="/start-a-project">Discuss a project</a>' : example ? [
    "<h1>"+escape(example[0])+"</h1><p>"+description+"</p>",
    "<h2>From brief to delivery</h2><p>"+escape(brief.plan)+"</p>",
    "<h2>Example project check</h2><p>"+escape(example[1])+"</p>",
    handoff, authorExample,
    "<h2>"+escape(brief.question)+"</h2><p>"+escape(brief.answer)+"</p>"
  ].join("") : path === "/book-author-services/book-marketing"
    ? '<h1>Book marketing for authors</h1><p>'+escape(launchIntro)+'</p><h2>Can one team plan the launch and make the trailer?</h2><p>'+escape(regionalBrief)+'</p>'+calendarShortcut+'<h2>Three example launch plans</h2>'+
      launchExamples.map(([heading,detail,href,label])=>'<h3>'+escape(heading)+'</h3><p>'+escape(detail)+'</p><a href="'+href+'">'+escape(label)+'</a>').join("")+
      '<p>'+escape(companyStory)+'</p><a href="/start-a-project">Plan my launch</a>'
    : path === trailerPath ? '<h1>AI book trailer production</h1><p>'+escape(trailerIntro)+'</p>'+trailerSteps.map(([h,p])=>'<h2>'+escape(h)+'</h2><p>'+escape(p)+'</p>').join("")+calendarShortcut : department ? [
    '<h1>'+escape(department.headline)+'</h1><p>'+escape(department.brief)+'</p>',
    path === "/crm-automation" ? '<p>Founded by <a href="'+founderPath+'">Ayodele Ezekiel</a>, Klexford has offices in Albuquerque, New Mexico, and Lagos, Nigeria.</p>'+
      '<section id="appointment-times"><h2>'+escape(bookingTimeGuide.title)+'</h2><p>'+escape(bookingTimeGuide.intro)+'</p>'+
      '<p><a href="#reschedule-test">'+escape(rescheduleGuide.link)+'</a></p>'+
      '<h3>'+escape(bookingTimeGuide.examples)+'</h3><ul>'+
      appointmentExamples.map(item => '<li><strong>'+escape(item.label)+'</strong><p>'+escape(item.result)+'</p></li>').join("")+'</ul>'+
      '<p>'+escape(bookingTimeGuide.check)+'</p><h3>Why might the reminder arrive at the wrong hour?</h3><p>'+escape(bookingTimeGuide.example)+'</p><p>'+escape(bookingTimeGuide.tip)+'</p>'+
      bookingTimeGuide.sources.map(([label,url])=>'<p><a href="'+escape(url)+'">'+escape(label)+'</a></p>').join("")+
      '<section id="reschedule-test"><h3>'+escape(rescheduleGuide.title)+'</h3><p>'+escape(rescheduleGuide.intro)+'</p>'+
      '<p>'+escape(rescheduleGuide.example)+'</p><p>'+escape(rescheduleGuide.check)+'</p><p>'+escape(rescheduleGuide.workflow)+'</p>'+
      rescheduleGuide.sources.map(([label,url])=>'<p><a href="'+escape(url)+'">'+escape(label)+'</a></p>').join("")+'</section>'+
      '<a href="'+escape(bookingTimeGuide.guide)+'">'+escape(bookingTimeGuide.guideLabel)+'</a></section>'+
      '<h2>'+escape(bookingExample.title)+'</h2><p>'+escape(bookingExample.intro)+'</p><ol>'+
      bookingExample.checks.map(([step,detail])=>'<li><strong>'+escape(step)+'</strong><p>'+escape(detail)+'</p></li>').join("")+
      '</ol><p>'+escape(bookingExample.note)+'</p><a href="/tools/website-inquiry-checklist">Test your website inquiry form</a>' : "",
    path === "/growth-studio" ? '<h2>Can customers find the right service page?</h2><p>'+escape(visibility.tip)+'</p>' : "",
    department.scope.map(([name, detail]) => '<h2>'+escape(name)+'</h2><p>'+escape(detail)+'</p>').join(""),
    '<h2>Scope &amp; handover</h2><p>'+escape(department.agreement)+'</p>',
    '<h2>'+escape(department.question)+'</h2><p>'+escape(department.answer)+'</p>',
    '<a href="/start-a-project">Start a Project</a>'
  ].join("") : article ? `<article><h1>${escape(article.title)}</h1><p>${edition?.byline ?? "By Klexford"}${bylineDate}</p><p>${description}</p>${regionalChecks}${article.path === "/resources/how-to-measure-a-book-launch-campaign" ? '<p><a href="/book-campaign-report.html">Open the printable book marketing case study worksheet</a></p>' : ""}${article.sections.map(([h,p])=>`<h2>${escape(h)}</h2><p>${escape(p)}</p>`).join("")}${regionalReferences}${article.path === visibility.caseStudy ? '<h2>Check the evidence</h2><ul>'+discoverySources.map(([label,href])=>'<li><a href="'+escape(href)+'">'+escape(label)+'</a></li>').join("")+'</ul>' : ""}</article>` : path === "/about" ? `<h1>About Klexford</h1><p>${companyStory}</p><p>${parentStory}</p><p>Albuquerque, New Mexico, USA · Lagos, Nigeria · adminklexford@gmail.com</p>` : path === founderPath ? "<h1>Ayodele Ezekiel</h1><p>"+bioText+"</p><p>"+expertise+"</p>"+founderServices.map(([href,label,detail])=>'<h2><a href="'+href+'">'+escape(label)+'</a></h2><p>'+escape(detail)+'</p>').join("") : "<h1>"+title+"</h1><p>"+description+"</p>";
  const featured = example ? [...audienceExtra[audienceKey].svc.map(slug=>"/"+slug), ...(audienceKey === "authors-publishers" ? [regionalGuide.to, trailerPath] : []), example[2], "/start-a-project"] : path === "/" || path === "/services"
    ? [trailerPath, "/book-author-services", "/book-author-services/book-marketing", "/website-development", "/crm-automation", "/growth-studio", "/branding-creative"]
    : path === "/about" ? [founderPath, "/book-author-services/book-marketing", trailerPath, "/website-development", "/crm-automation"]
    : path === trailerPath ? [regionalGuide.path, regionalGuide.to, founderPath, "/resources/how-to-script-a-30-second-book-trailer", "/resources/how-to-compare-ai-book-trailer-production-quotes", "/resources/who-approves-the-face-in-an-ai-book-trailer", "/start-a-project"]
    : path === "/book-author-services/book-marketing" ? ["/tools/book-launch-checklist", trailerPath, founderPath]
    : edition ? [regionalGuide.to, trailerPath, "/tools/book-launch-checklist"]
    : article ? [article.to]
    : path === founderPath ? ["/book-author-services/book-marketing", "/branding-creative", "/growth-studio", "/website-development", "/crm-automation"]
    : department ? [...(path === "/website-development" ? ["/resources/should-a-service-business-build-a-mobile-app-or-a-booking-website"] : []), ...(path === "/book-author-services" ? [trailerPath, "/resources/how-to-compare-ai-book-trailer-production-quotes"] : []), ...(path === "/crm-automation" ? ["/resources/how-to-stop-duplicate-sms-messages-in-gohighlevel"] : []), ...(path === "/book-author-services" ? [regionalGuide.to, authorLaunch.path] : []), ...department.related.map(key => "/" + key)]
    : [];
  const links = featured.length ? '<nav'+(fr ? ' lang="en"' : '')+' aria-label="Explore Klexford"><ul>' + featured.map(key =>
    '<li><a href="'+escape(key)+'">'+escape(pages[key][0].split(" | ")[0])+'</a></li>').join("") + '</ul></nav>' : "";
  const related = article && "links" in article ? guideLinks(article.links) : "";
  const guides = fr || related ? [] : path === "/resources"
    ? Object.keys(pages).filter(key => key.startsWith("/resources/"))
    : path === "/" || path === founderPath || path === "/book-author-services/book-marketing" || article
      ? insights.map(item => item.path).filter(key => key !== path)
      : [];
  const reading = related || (guides.length ? '<nav aria-label="Further reading"><h2>Further reading</h2><ul>' +
    guides.map(key => '<li><a href="'+escape(key)+'">'+escape(pages[key][0].replace(/ \| Klexford$/, ""))+'</a></li>').join("") + '</ul></nav>' : "");
  const visibilityLink = '<a href="'+visibility.path+'">'+escape(visibility.label)+'</a>';
  const tools = path === "/" ? '<section id="visibility"><h2>Free AI visibility check</h2><p>'+escape(visibility.offer)+'</p>'+visibilityLink+'</section>'
    : path === visibility.caseStudy || path === "/growth-studio" || path === regionalGuide.to ? '<p>'+visibilityLink+'</p>'
    : path === "/about" ? '<h2>Free planning tools</h2><ul>' +
    regionalTools.map(([href,label]) => '<li><a href="'+escape(href)+'">'+escape(label)+'</a></li>').join("") + '</ul>' : "";
  const footerProfiles = path === "/about" ? companyProfiles : {
    Instagram: companyProfiles.Instagram, LinkedIn: companyProfiles.LinkedIn
  };
  const profiles = '<nav'+(fr ? ' lang="en"' : '')+' aria-label="Company profiles"><ul>' +
    Object.entries(footerProfiles).map(([label,href]) => '<li><a href="'+escape(href)+'">Klexford on '+escape(label)+'</a></li>').join("") + '</ul></nav>';
  return html.replace('<html lang="en">', fr ? '<html lang="fr-CA">' : '<html lang="en">')
    .replace(/<title>.*?<\/title>/, "<title>"+title+"</title>")
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="'+description+'">')
    .replace("</head>", `<link rel="canonical" href="${url}">${alternateLinks}${feedLink}
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${url}"><meta property="og:type" content="${socialPageType(path)}">
<meta name="twitter:card" content="summary">
<script id="brand-schema" type="application/ld+json">${JSON.stringify(graph(origin,path))}</script></head>`)
    .replace('<div id="root"></div>', '<div id="root">'+body+frenchShortcut+follow+tools+links+reading+profiles+'<a href="/">Klexford</a> · <a href="/ayodele-ezekiel">Ayodele Ezekiel</a> · <a href="/services">Services</a> · <a href="/resources">'+(fr ? "Ressources" : "Resources")+'</a></div>');
}
