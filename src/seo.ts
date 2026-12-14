export const founderPath = "/ayodele-ezekiel";
export const bioText = "Ayodele Ezekiel is the founder and CEO of Klexford. He helps authors promote their books and works with entrepreneurs and businesses on AI video production, digital advertising and social media marketing.";
export const expertise = "His work also covers project management, website design, mobile app consulting and CRM automation. For an author launching a book, that can mean planning a trailer, building a landing page and setting up email follow-ups for interested readers.";
export const pages: Record<string, [string,string]> = {
  "/": ["Klexford | Book Marketing, AI Video & Digital Growth", "Klexford helps authors and businesses with publishing, book marketing, AI video production, websites and CRM automation. Founded by Ayodele Ezekiel."],
  "/about": ["About Klexford | Agency and Founder Ayodele Ezekiel", "Meet Ayodele Ezekiel, founder and CEO of Klexford, and explore how the agency supports authors and businesses from publishing to digital marketing."],
  [founderPath]: ["Ayodele Ezekiel | Founder & CEO of Klexford", "Meet Ayodele Ezekiel, founder and CEO of Klexford, a book marketing consultant and creative strategist specializing in AI video and digital growth."],
  "/book-author-services/book-marketing": ["Book Marketing for Authors | Klexford", "Explore Klexford’s book marketing services for authors, from launch planning to reader outreach and book promotion."]
};
export function graph(origin:string, path:string) {
  const org = origin + "/#organization", person = origin + founderPath + "#person";
  return {"@context":"https://schema.org","@graph":[
    {"@type":"Organization","@id":org,name:"Klexford",url:origin+"/",founder:{"@id":person}},
    {"@type":"Person","@id":person,name:"Ayodele Ezekiel",jobTitle:"Founder and CEO",worksFor:{"@id":org},url:origin+founderPath,image:origin+"/images/ayodele-ezekiel.webp",knowsAbout:["Book marketing","AI video production","Digital advertising","CRM automation"]},
    {"@type":path===founderPath?"ProfilePage":path==="/about"?"AboutPage":"WebPage",url:origin+path,name:pages[path][0],mainEntity:{"@id":path===founderPath?person:org}}
  ]};
}

export function renderPage(html:string, origin:string, path:string) {
  const [title, description] = pages[path];
  const url = origin + path;
  const body = path === founderPath ? "<h1>Ayodele Ezekiel</h1><p>"+bioText+"</p><p>"+expertise+"</p>" : "<h1>"+title+"</h1><p>"+description+"</p>";
  return html.replace(/<title>.*?<\/title>/, "<title>"+title+"</title>")
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="'+description+'">')
    .replace("</head>", `<link rel="canonical" href="${url}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${url}"><meta property="og:type" content="${path===founderPath?'profile':'website'}">
<meta name="twitter:card" content="summary">
<script id="brand-schema" type="application/ld+json">${JSON.stringify(graph(origin,path))}</script></head>`)
    .replace('<div id="root"></div>', '<div id="root">'+body+'<a href="/">Klexford</a> · <a href="/ayodele-ezekiel">Ayodele Ezekiel</a> · <a href="/services">Services</a></div>');
}
