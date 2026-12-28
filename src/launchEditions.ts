import { launchMarkets, marketChecks, marketSources, regionalGuide } from "./insights";

export const frenchGuide = {
  published: "2026-12-27T20:13:15.011Z",
  updated: "2026-12-28T13:04:19.452Z",
  path: "/resources/lancer-un-livre-au-canada-et-aux-etats-unis",
  title: "Lancer un livre au Canada et aux États-Unis",
  intro: "Vérifiez les liens, les prix et les dates de parution au Canada et aux États-Unis. Utilisez la liste en ligne ou imprimez la fiche gratuite d’une page.",
  to: regionalGuide.to,
  sections: [
    [
      "Donner le choix aux lecteurs",
      "Une lectrice de Gatineau suit le lien de votre bande-annonce. Elle arrive sur le site d’un libraire américain qui ne livre pas chez elle. Sur la page du livre, placez les boutons « Acheter au Canada » et « Acheter aux États-Unis » près de l’extrait. Ajoutez un lien vers une librairie de quartier après avoir vérifié qu’elle peut commander la bonne édition."
    ],
    [
      "Afficher le prix et le format ensemble",
      "Imaginez que le livre broché coûte 22 $ CA au Canada et 16 $ US aux États-Unis. La mention « Seulement 16 $ » risque de porter à confusion. Précisez la devise à côté de chaque bouton ou réservez les prix à la page du livre pour pouvoir les modifier. Sur Amazon KDP, vérifiez les deux boutiques séparément. Pour offrir un livre relié sur Amazon.ca, il faut aussi le rendre disponible sur Amazon.com."
    ],
    [
      "Faut-il un autre ISBN pour vendre le même livre aux États-Unis?",
      "Une même édition dans un même format conserve son ISBN d’un pays à l’autre. Une traduction ou un changement de format, par exemple du livre broché au livre relié, nécessite un ISBN distinct. Avant d’imprimer un code QR, comparez l’ISBN du livre à celui de chaque fiche. Les maisons d’édition canadiennes admissibles peuvent obtenir des ISBN gratuits auprès d’ISBN Canada. Celles qui publient exclusivement en français s’adressent à Bibliothèque et Archives nationales du Québec (BAnQ). Aux États-Unis, Bowker est l’agence responsable des ISBN."
    ],
    [
      "Préparer deux fins pour une bande-annonce",
      "Dans un album jeunesse, un ourson n’arrive pas à dormir pendant son premier hiver. La dernière scène le montre au seuil de sa tanière. Gardez cette scène et les noms de l’auteur et de l’illustratrice dans les deux versions. Si le livre est déjà en vente au Canada, terminez par « Lire un extrait et acheter au Canada ». Si les précommandes sont ouvertes aux États-Unis, choisissez « Lire un extrait et précommander aux États-Unis ». Pour une publication commune, indiquez simplement « Lire un extrait »."
    ],
    [
      "Faire un essai sur téléphone",
      "Demandez à une personne dans chaque pays d’ouvrir le courriel et la bande-annonce. Peut-elle trouver le bon format, dire dans quelle langue est l’extrait et repérer le prix sans passer de commande? Si la traduction anglaise paraît plus tard, annoncez sa date séparément. Vérifiez aussi que le code QR et l’adresse saisie à la main mènent à la même page."
    ],
    [
      "Comparer la première semaine",
      "Sur 80 visites au Canada, 12 donnent lieu à une ouverture de l’extrait, soit 15 %. Aux États-Unis, 18 visites sur 180 mènent à l’extrait, soit 10 %. Dans cet exemple, les ouvertures sont plus nombreuses aux États-Unis, mais la proportion est plus élevée au Canada. Comptez chaque visite une seule fois et consultez les rapports des libraires pour confirmer les ventes. Avant d’ajouter un autre pays, vérifiez à nouveau la langue, le prix, la disponibilité et le lien."
    ]
  ]
} as const;

const english = {
  guide: regionalGuide,
  worksheet: {
    path: "/downloads/book-launch-link-test-canada-us.pdf",
    title: "Book launch link test",
    label: "Book launch link test (fillable PDF)",
    note: "Send this blank sheet to a reader in each country. Compare the edition, price and button they see on a phone, then record what needs fixing."
  },
  lang: "en", otherLang: "fr-CA", otherPath: frenchGuide.path, otherLabel: "Lire en français",
  eyebrow: "Books & Authors · Guide", back: "All resources", byline: "By Klexford",
  heading: "Check each market before launch",
  instructions: "Tick each item after you test it. Download your checklist before leaving the page to keep a copy.",
  markets: launchMarkets.map(({name, currency}) => ({name, currency, checks: marketChecks(currency)})),
  count: (done:number, total:number) => done + " of " + total,
  download: "Download checklist (.txt)", filename: "book-launch-canada-us.txt",
  references: "ISBN and retailer guidance",
  sources: [
    ["Library and Archives Canada · ISBNs and publisher eligibility", "https://www.canada.ca/en/library-archives/services/publishers/isbn/about.html"],
    ["Bowker · US ISBN Agency", "https://www.isbn.org/"],
    ...marketSources
  ],
  action: regionalGuide.action
} as const;

const french = {
  guide: frenchGuide,
  worksheet: {
    path: "/downloads/test-liens-livre-canada-etats-unis.pdf",
    title: "Test des liens du livre",
    label: "Test des liens du livre (PDF à remplir)",
    note: "Envoyez cette fiche vierge à une personne dans chaque pays. Comparez l’édition, le prix et le bouton qui s’affichent sur chaque téléphone, puis notez les corrections à faire."
  },
  lang: "fr-CA", otherLang: "en", otherPath: regionalGuide.path, otherLabel: "Read in English",
  eyebrow: "Livres et édition · Guide", back: "Ressources en anglais", byline: "Par Klexford",
  heading: "Vérifications avant le lancement",
  instructions: "Cochez chaque point après l’avoir vérifié. Téléchargez la liste avant de quitter la page pour garder une copie de vos réponses.",
  markets: launchMarkets.map(({currency}) => ({
    name: currency === "CAD" ? "Canada" : "États-Unis", currency, checks: [
      "La fiche du livre indique la bonne langue et le bon format.",
      "Le prix correspond à l’offre en dollars " + (currency === "CAD" ? "canadiens (CAD)." : "américains (USD)."),
      "Le bouton d’achat ou de précommande concorde avec la date de parution.",
      "L’extrait s’ouvre sur un téléphone à partir du courriel ou de la bande-annonce.",
      "Le visuel ou la vidéo présente correctement les noms des créateurs du livre."
    ]
  })),
  count: (done:number, total:number) => done + " sur " + total,
  download: "Télécharger la liste (.txt)", filename: "lancement-canada-etats-unis.txt",
  references: "ISBN et vente en ligne",
  sources: [
    ["Bibliothèque et Archives Canada · ISBN et admissibilité", "https://www.canada.ca/fr/bibliotheque-archives/services/editeurs/isbn/a-propos.html"],
    ["Bowker · Agence américaine de l’ISBN (en anglais)", "https://www.isbn.org/"],
    ["Amazon KDP · Distribution des livres brochés et reliés", "https://kdp.amazon.com/fr_FR/help/topic/G201834280"],
    ["Amazon KDP · Prix de vente par boutique", "https://kdp.amazon.com/fr_FR/help/topic/G200641280"]
  ],
  action: "Découvrir les services de Klexford (en anglais)"
} as const;

export const launchEditions = [english, french] as const;
export type LaunchEdition = typeof launchEditions[number];
export const launchEdition = (path:string) => launchEditions.find(item => item.guide.path === path);

export function launchChecklist(edition:LaunchEdition, checked:string[]) {
  const markets = edition.markets.map(({name,currency,checks}) => {
    const tasks = checks.map((task,index) => {
      const id = currency + "-" + index;
      return {id,task,done:checked.includes(id)};
    });
    return {name,tasks,progress:edition.count(tasks.filter(t=>t.done).length,tasks.length)};
  });
  const report = [edition.guide.title, ...markets.flatMap(({name,progress,tasks}) =>
    ["", name + " · " + progress, ...tasks.map(({done,task}) => (done ? "[x] " : "[ ] ") + task)]
  )].join("\n");
  return {markets,report};
}
