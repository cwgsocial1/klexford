import { insights } from "./insights";
import { revisedGuides } from "./fieldGuides";
import { frenchGuide } from "./launchEditions";

export const feedPath = "/guides.xml";
export const feedTitle = "Klexford guides";
export const englishGuides = [...insights, ...revisedGuides];
const articles = [frenchGuide, ...englishGuides];
export const findArticle = (path:string) => articles.find(item => item.path === path);
export const showsFeed = (path:string) => path === "/" || path === "/resources" || !!findArticle(path);

export function guideDate(path:string) {
  const article = findArticle(path);
  if (!article) return;
  const fr = article.path === frenchGuide.path;
  const changed = article.updated !== article.published;
  const label = fr ? (changed ? "Mis à jour le " : "Publié le ") : (changed ? "Updated " : "Published ");
  const value = new Intl.DateTimeFormat(fr ? "fr-CA" : "en-US", {
    timeZone:"UTC", day:"numeric", month:"long", year:"numeric"
  }).format(new Date(article.updated));
  return {stamp:article.updated, text:label+value};
}

function xml(text:string) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function sitemapLocation(origin:string, path:string) {
  const article = findArticle(path);
  const modified = article ? "<lastmod>" + article.updated + "</lastmod>" : "";
  return "  <url><loc>" + xml(new URL(path, origin).href) + "</loc>" + modified + "</url>";
}

// Only editorial summaries go into the feed. No project, account or inquiry data.
export function buildGuideFeed(origin:string) {
  const sorted = [...articles].sort((a,b) => Date.parse(b.updated) - Date.parse(a.updated));
  const feed = xml(origin + feedPath);
  const entries = sorted.map(article => {
    const lang = article.path === frenchGuide.path ? "fr-CA" : "en";
    const href = xml(origin + article.path);
    return [
      '  <entry xml:lang="' + lang + '">',
      '    <id>' + href + '</id>',
      '    <title>' + xml(article.title) + '</title>',
      '    <link rel="alternate" type="text/html" hreflang="' + lang + '" href="' + href + '"/>',
      ...(article.published ? ['    <published>' + article.published + '</published>'] : []),
      '    <updated>' + article.updated + '</updated>',
      '    <summary>' + xml(article.intro) + '</summary>',
      '  </entry>'
    ].join("\n");
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">',
    '  <id>' + feed + '</id>',
    '  <title>' + xml(feedTitle) + '</title>',
    '  <updated>' + sorted[0].updated + '</updated>',
    '  <author><name>Klexford</name><uri>' + xml(origin) + '/about</uri></author>',
    '  <link rel="self" type="application/atom+xml" href="' + feed + '"/>',
    '  <link rel="alternate" type="text/html" href="' + xml(origin) + '/resources"/>',
    ...entries, '</feed>', ''
  ].join("\n");
}
