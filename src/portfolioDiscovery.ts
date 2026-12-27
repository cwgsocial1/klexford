// Public editorial topics only. Never bake editable copy, client identities,
// private file paths or short-lived media URLs into the deployed HTML.
type Reference = [url: string, label: string, lang?: string];
type Topic = {
  name: string;
  summary: string;
  service: string;
  heading: string;
  check: string;
  links: Reference[];
  readingLists?: { heading:string; note:string; pages:[url:string, label:string][] };
};
const trailer = "/work/p-8811cba9-b78c-4a4d-8b43-b997f1de548b";
const lists = "/work/p-211dec2d-d640-4601-a27f-50915573408b";
const launch = "/resources/how-to-launch-a-book-in-canada-and-the-united-states";
const french = "/resources/lancer-un-livre-au-canada-et-aux-etats-unis";
const script = "/resources/how-to-script-a-30-second-book-trailer";
const measurement = "/resources/how-to-measure-a-book-launch-campaign";
const launchLink: Reference = [launch, "Check Canadian and US store links and prices"];
const frenchLink: Reference = [french, "Lancer un livre au Canada et aux États-Unis", "fr-CA"];
const topics = new Map<string, Topic>([
  [trailer, {
    name: "Vertical book trailer for a memoir",
    summary: "See how a memoir trailer uses records, a campaign poster and a final cover shot to tell a story on a phone screen.",
    service: "/book-author-services/ai-book-trailers",
    heading: "Can you read the cover before the video ends?",
    check: "Watch once on your phone with the sound off. When the cover disappears, write down the title and author. For a Canadian and US release, try the same test with a reader in each country. Ask where they would tap to find the book in their store.",
    links: [[script, "Write a short trailer script"], launchLink, frenchLink]
  }],
  [lists, {
    name: "Book marketing on Goodreads Listopia",
    summary: "Explore a Goodreads list campaign and learn how to check whether readers who follow a book link go on to open a sample.",
    service: "/book-author-services/book-marketing",
    readingLists: {
      heading: "Check the book on Goodreads",
      note: "Look for the title on these three reader lists. Positions can change as readers vote. Each list shows a placement. It cannot tell you where the book started, why it moved or how many copies sold.",
      pages: [
        ["https://www.goodreads.com/list/show/16244.Interracial_Relationships_in_Fiction", "Interracial Relationships in Fiction"],
        ["https://www.goodreads.com/list/show/16039.Civil_Rights_Reading_List?page=1", "Civil Rights Reading List"],
        ["https://www.goodreads.com/list/show/19616.Books_with_a_Non_Caucasian_person_as_the_one_of_the_lead_characters_?page=1", "Books with a lead character of color"]
      ]
    },
    heading: "What happened after readers found the book?",
    check: "A list position tells you where a title appeared. To measure interest, count visits from a link you control and how many visitors opened a chapter. Compare Canada and the US over the same dates. If you cannot identify a visitor’s country, leave it unknown.",
    links: [[measurement, "Calculate the share of visitors who opened a sample"], launchLink]
  }],
  ["/work/author-website-newsletter", {
    name: "Author website and newsletter",
    summary: "Follow a reader from a book page to a newsletter signup and the first email with a sample chapter.",
    service: "/website-development",
    heading: "Can readers find the chapter they requested?",
    check: "Ask a reader to request a sample on a phone. Check that the first email names the right book, opens the promised chapter and offers the correct store for the reader’s country.",
    links: [["/tools/website-inquiry-checklist", "Test the signup form"], launchLink]
  }],
  ["/work/cleaning-company-booking-crm", {
    name: "Cleaning company booking and CRM",
    summary: "Trace a cleaning request from a booking form to one CRM record, a scheduled visit and a confirmation.",
    service: "/crm-automation",
    heading: "Does the reminder match the customer’s booking?",
    check: "Use a test booking with a Toronto customer and an Albuquerque dispatcher. Compare the appointment time in each calendar, then check that the confirmation uses the customer’s local time and that only one reminder is scheduled for each interval.",
    links: [["/crm-automation#appointment-times", "Compare the two local reminder times"], ["/resources/how-to-stop-duplicate-sms-messages-in-gohighlevel", "Trace duplicate texts in GoHighLevel"]]
  }],
  ["/work/coach-brand-identity", {
    name: "Brand identity for a coach",
    summary: "See how a coach can use a consistent typeface, color palette and visual identity across a profile and booking page.",
    service: "/branding-creative",
    heading: "Can a visitor recognize the booking page?",
    check: "Open the profile and the booking page side by side on a phone. Check that the name, offer and visual cues still match after the profile image is cropped to a circle.",
    links: [["/resources/brand-identity-essentials-for-small-businesses", "Review the brand identity essentials"]]
  }],
  ["/work/debut-novel-launch-campaign", {
    name: "Debut novel launch campaign",
    summary: "Plan a debut novel launch that takes readers from one scene in a trailer to the first chapter and their preferred store.",
    service: "/book-author-services/book-marketing",
    heading: "What if only one store has the book on sale?",
    check: "Suppose the Canadian paperback is available today and the US edition opens for preorder. Write the two buttons as “Buy in Canada” and “Preorder in the US.” Open both listings and check the format and release date before sharing the page.",
    links: [launchLink, frenchLink, ["/tools/book-launch-checklist", "Plan the four weeks before publication"]]
  }],
  ["/work/local-clinic-seo-ads", {
    name: "Local clinic search and advertising",
    summary: "Follow a local search from a clinic advertisement to an appointment inquiry and a confirmation.",
    service: "/growth-studio",
    heading: "Does the inquiry reach the right location?",
    check: "Use a fictional test inquiry for one branch. Check the branch named in the ad, the page headline, the calendar and the routing destination. Use test details only.",
    links: [["/tools/website-inquiry-checklist", "Check the appointment inquiry path"]]
  }],
  ["/work/non-fiction-cover-interior", {
    name: "Nonfiction book cover and interior",
    summary: "Compare a nonfiction book’s cover, chapter openings and interior type before approving the print files.",
    service: "/book-author-services",
    heading: "Do the cover and interior identify the same edition?",
    check: "Compare the subtitle, author credit and edition on the cover, title page and store preview. If you are launching in Canada and the US, open both listings to check which format and language each preview shows.",
    links: [["/resources/manuscript-to-upload-publishing-checklist", "Review the publishing checklist"], launchLink]
  }]
]);

export function studyFor(path: string) {
  const topic = topics.get(path);
  if (!topic) return undefined;
  return {...topic, concept: path !== trailer && path !== lists};
}

export function guideExample(path: string) {
  if (path === french) return {path:trailer, label:"Voir la bande-annonce d’un récit autobiographique (en anglais)"};
  if (path === launch || path === script) return {path:trailer, label:"Watch the vertical memoir trailer"};
  if (path === measurement) return {path:lists, label:"Explore the Goodreads Listopia project"};
}

export function projectInfo(origin: string, path: string, fallback?: {name:string; summary:string; concept:boolean}) {
  const study = studyFor(path);
  const topic = study ?? fallback;
  if (!topic) return;
  const url = origin + path;
  const genre = topic.concept ? "Illustrative brief" : "Portfolio project";
  const title = topic.name + (topic.concept ? " | Klexford concept" : " | Klexford portfolio");
  const description = (topic.concept ? "Illustrative brief. " : "") + topic.summary;
  const publisher = {"@type":"Organization", "@id":origin+"/#organization", name:"Klexford", url:origin+"/"};
  const crumbs = [
    ["Klexford", origin+"/"], ["Our work", origin+"/work"], [topic.name, url]
  ];
  const schema = {
    "@context":"https://schema.org",
    "@graph":[
      {"@type":"WebPage", "@id":url+"#page", url, name:title, description, inLanguage:"en",
        publisher, mainEntity:{"@id":url+"#work"}, breadcrumb:{"@id":url+"#breadcrumb"}},
      {"@type":"CreativeWork", "@id":url+"#work", name:topic.name, description, genre, url,
        publisher:{"@id":publisher["@id"]}, mainEntityOfPage:{"@id":url+"#page"},
        ...(study?.readingLists ? {citation:study.readingLists.pages.map(([link]) => ({"@type":"WebPage",url:link}))} : {})},
      {"@type":"BreadcrumbList", "@id":url+"#breadcrumb", itemListElement:crumbs.map(([name,item], i) =>
        ({"@type":"ListItem",position:i+1,name,item}))}
    ]
  };
  return {url, title, description, genre, schema, social:{title,description:description.slice(0,160),url,type:"website"}};
}

function escape(text:string) {
  return text.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
}

export function projectHtml(html:string, origin:string, path:string) {
  const topic = studyFor(path);
  const info = projectInfo(origin, path);
  if (!topic || !info) return;
  const tags = Object.entries(info.social).map(([key,value]) =>
    '<meta property="og:' + key + '" content="' + escape(value) + '">').join("");
  const schema = JSON.stringify(info.schema).replace(/</g,"\\u003c");
  const references = topic.links.map(([href,label,lang]) =>
    '<li><a href="' + escape(href) + '"' + (lang ? ' lang="'+lang+'" hreflang="'+lang+'"' : "") + '>' + escape(label) + '</a></li>').join("");
  const lists = topic.readingLists;
  const sources = lists ? '<h2>'+escape(lists.heading)+'</h2><p>'+escape(lists.note)+'</p><ul>' +
    lists.pages.map(([url,label]) => '<li><a href="'+escape(url)+'">'+escape(label)+'</a></li>').join("") + '</ul>' : "";
  const content = [
    '<main><nav aria-label="Breadcrumb"><a href="/">Klexford</a> / <a href="/work">Our work</a></nav>',
    '<article><p>'+info.genre+'</p><h1>'+escape(topic.name)+'</h1><p>'+escape(topic.summary)+'</p>',
    sources,
    '<h2>'+escape(topic.heading)+'</h2><p>'+escape(topic.check)+'</p><ul>'+references+'</ul>',
    '<a href="'+topic.service+'">Explore this service</a></article></main>'
  ].join("");
  return html.replace(/<title>.*?<\/title>/, () => "<title>"+escape(info.title)+"</title>")
    .replace(/<meta name="description"[^>]*>/, () => '<meta name="description" content="'+escape(info.description)+'">')
    .replace("</head>", () => '<link rel="canonical" href="'+escape(info.url)+'">'+tags+
      '<script id="brand-schema" type="application/ld+json">'+schema+'</script></head>')
    .replace('<div id="root"></div>', () => '<div id="root">'+content+'</div>');
}
