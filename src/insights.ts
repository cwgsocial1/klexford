// Use actual first release and last editorial change, never a build timestamp.
export const regionalGuide = {
  "title": "How to launch a book in Canada and the United States",
  "image": "bookLaunch",
  "intro": "Check Canadian and US book links, prices and release dates before launch. Use the free online checklist or print a one-page worksheet to test both stores.",
  "sections": [
    [
      "Give readers a choice on the book page",
      "A reader in Ottawa taps your trailer and sees a US store that won’t ship the paperback to her address. Give her a way back. Put “Buy in Canada” and “Buy in the United States” beside the sample. Each button should open the correct edition at a retailer that serves that reader. Include a local bookstore option if you’ve confirmed it can supply the book."
    ],
    [
      "Check the edition and the price together",
      "Suppose a paperback is listed at CAD 22 in Canada and USD 16 in the US. A caption saying “Only $16” can confuse Canadian readers. Put both currencies beside the relevant links, or keep prices out of the trailer and show them on a page you can update. If you use Amazon KDP, check Amazon.ca and Amazon.com separately. For a Canadian hardcover listing, KDP also requires availability on Amazon.com."
    ],
    [
      "Do I need a second ISBN to sell the same book in the US?",
      "The same edition in the same format keeps its ISBN across borders. A translation or a different format, such as a hardcover instead of a paperback, needs its own identifier. Before printing a QR code, compare the ISBN on the book with both store listings. Eligible Canadian publishers can request free ISBNs through ISBN Canada. Canadian publishers that publish exclusively in French apply through Bibliothèque et Archives nationales du Québec (BAnQ). The US ISBN agency is Bowker."
    ],
    [
      "Write two endings for one trailer",
      "Imagine a picture book about a bear that can’t sleep through its first winter. End the teaser with the bear peeking out of its den. Keep the title, author and illustrator credits legible. If the Canadian edition is on sale and the US edition is still on preorder, use “Read the first pages and buy in Canada” for one version and “Preview the story and preorder in the US” for the other. For a shared post, use “Read the first pages” and let readers choose their store."
    ],
    [
      "Run a phone test before the announcement",
      "Send the trailer and email to one reader in each country. Ask each to find the correct language and format, tell you the price and show where they would tap next. They can stop before checkout. If a French edition is coming later, give it a separate date and label the language of the sample. Check that a QR code and a typed link both reach the same page."
    ],
    [
      "Compare the first week in each market",
      "For example, 12 sample opens from 80 Canadian visits is 15%. Eighteen opens from 180 US visits is 10%. The US brought more opens, while a larger share of Canadian visitors opened the sample. Count each visit once. Check the mix of traffic sources before changing the trailer, and use retailer reports to confirm any sales. For a third country, repeat the store, language, price and release checks before adding a new button."
    ]
  ],
  "published": "2026-12-27T10:47:47.123Z",
  "updated": "2026-12-28T13:04:19.452Z",
  "path": "/resources/how-to-launch-a-book-in-canada-and-the-united-states",
  "group": "Books & Authors",
  "to": "/book-author-services/book-marketing",
  "action": "Plan a book launch with Klexford",
  "type": "Guide"
} as const;

export const launchMarkets = [
  { name: "Canada", currency: "CAD" },
  { name: "United States", currency: "USD" }
] as const;

export function marketChecks(currency: string) {
  return [
    "The store opens the intended format and language.",
    "The displayed price matches the offer in " + currency + ".",
    "The release date and buy or preorder button agree.",
    "The sample opens on a phone from the email or trailer.",
    "The launch artwork or video credits the right creators."
  ];
}

export const marketSources = [
  ["KDP print distribution by country and format", "https://kdp.amazon.com/en_US/help/topic/G201834280"],
  ["KDP pricing by marketplace", "https://kdp.amazon.com/en_US/help/topic/G200641280"]
] as const;

export const insights = [
  regionalGuide,
  {
    "title": "How to script a 30-second book trailer",
    "image": "bookLaunch",
    "intro": "Give readers one reason to open the book. Here’s a timed script for a fictional mystery, with a test you can run before producing any video.",
    "sections": [
      [
        "0–5 seconds: Open with a contradiction",
        "A phone lights up beside a funeral program. The screen says “Dad.” The narrator says, “My father called me three days after his funeral.” A single detail gives the viewer a question to follow. Keep the first caption readable with the sound off."
      ],
      [
        "5–22 seconds: Give the character a choice",
        "Cut to a locker key and a crowded station. “He left me a key, a train ticket and one rule. Don’t tell my sister.” Show the sister waiting on the platform. Let the image complicate the decision. Save the explanation for the book."
      ],
      [
        "22–30 seconds: Make the next step easy",
        "Hold the cover long enough to read the title and author. End with “Read the first chapter” and link directly to the sample. Watch on a phone with a new reader. Ask what they remember, what they want to know and where they would tap. If they recall the station but miss the family secret, simplify the visuals."
      ],
      [
        "Before you generate video",
        "Use the same character reference and wardrobe description in each AI shot. Check faces, props and lighting across cuts. Add the exact cover and lettering in your editor. Confirm you have permission to use the music, voices and images before publishing."
      ]
    ],
    "published": "2026-12-14T19:44:12.896Z",
    "updated": "2026-12-21T15:53:46.318Z",
    "path": "/resources/how-to-script-a-30-second-book-trailer",
    "group": "Books & Authors",
    "to": "/book-author-services/ai-book-trailers",
    "action": "Explore AI book trailer production",
    "type": "Guide"
  },
  {
    "title": "How to measure a book launch campaign",
    "image": "authors_publishers",
    "intro": "Compare two channels with the free book launch calculator. Measure sample open rates and cost per open, then decide what to test next.",
    "sections": [
      [
        "Choose one action and one destination",
        "For a sample campaign, count readers who open the chapter. Give each channel its own tagged link to the same landing page. For example, use utm_source=newsletter, utm_medium=email and utm_campaign=chapter_one. Keep personal information out of the link."
      ],
      [
        "Separate reach from reader interest",
        "Suppose a trailer produces 200 landing page visits and 30 sample opens. The open rate is 15%. A newsletter brings 80 visits and 20 opens, or 25%. The trailer brought more readers in total. The newsletter converted a larger share. These figures illustrate the calculation and are not client results."
      ],
      [
        "Decide what to test next",
        "Check the page on a phone before buying more traffic. If the trailer promises an excerpt but the page opens on a long biography, move the sample button above the biography. Keep the source and offer consistent during the test. Compare equivalent periods and record both visits and opens. Track retailer clicks separately from confirmed sales."
      ]
    ],
    "published": "2026-12-14T19:44:12.896Z",
    "updated": "2026-12-27T10:47:47.123Z",
    "path": "/resources/how-to-measure-a-book-launch-campaign",
    "group": "Books & Authors",
    "to": "/book-author-services/book-marketing",
    "action": "Explore book marketing",
    "type": "Guide"
  },
  {
    "title": "How Klexford connected its founder profile to Google and Bing",
    "image": "website_development",
    "intro": "How Klexford connected Ayodele Ezekiel’s founder profile to its services, checked 50 public URLs and avoided repeat submissions after an unchanged deployment.",
    "sections": [
      [
        "The question behind the work",
        "Who founded Klexford? Ayodele Ezekiel is the founder and CEO. The agency needed a permanent page where readers could confirm that relationship, learn about his work and find the services he leads. We linked his profile from the About page and the site footer."
      ],
      [
        "What changed on the site",
        "We connected the Person and Organization records through the founder and worksFor properties. We added page titles, descriptions and canonical URLs to 34 public routes. An automated check tested those routes against the sitemap and checked their HTML for the expected canonical URL and structured data."
      ],
      [
        "What the numbers mean",
        "On December 14, 2026, Google Search Console reported a successful sitemap read with 41 discovered pages. Bing accepted the sitemap for processing. The 34 automated checks covered a subset of the sitemap. Discovery alone does not establish indexing, a search ranking or an AI citation."
      ],
      [
        "Five URLs, two different outcomes",
        "On December 15, 2026, we inspected five Klexford URLs in Bing Webmaster Tools. Bing had indexed our guides to measuring a book launch and scripting a 30-second book trailer. It had discovered the homepage, Ayodele Ezekiel’s profile and this case study but had yet to crawl them. We requested indexing for those three pages. Bing accepted all three requests for review."
      ],
      [
        "December 21, 2026 · What changed across 50 pages",
        "By December 21, our sitemap listed 50 public URLs. We checked that each page named its own address as the preferred URL. We also gave the memoir trailer a descriptive link on Ayodele Ezekiel’s profile and the book trailer service page. A reader can now follow either link to the same portfolio example."
      ],
      [
        "Two deployments, one submission",
        "On the first run, our workflow sent all 50 public URLs to IndexNow. The service returned HTTP 202, meaning it received the batch and still needed to validate the key. The next run checked the same 50 pages and found no changes, so it sent zero URLs. Search engines decide which of those pages to index."
      ],
      [
        "How to test discovery without supplying the answer",
        "First ask “Who founded Klexford?” Then start a fresh conversation and ask which agencies can make a short memoir trailer and build an author website. Leave both names out of the second question. Record who appears, which sources the answer cites and whether those sources show relevant work. A correct founder lookup and a buyer recommendation measure different things."
      ],
      [
        "How to compare Canada with the United States",
        "Imagine an author looking for someone to plan a book launch and produce a trailer. Ask which teams could do both for readers in Canada. In a fresh chat, change only the market to the United States. Record the names, open the sources and look for an example of the work. Save a search that specifies two office cities as a separate test. Those details can identify one company even when the broader question misses it."
      ],
      [
        "What an author can check before launch",
        "Inspect your author bio, book page and a sample chapter separately. A reader might find the sample before your homepage, just as Bing indexed our guides first. Give that reader a direct link from the sample to the book page. To test the route, open the sample on your phone and try to reach the book without using the main menu."
      ],
      [
        "How to evaluate the next stage",
        "Track the company name and founder name separately. For each query, record the page shown, impressions and clicks over comparable periods. For AI responses, save the cited URL and check whether the answer identifies the founder correctly. Keep these observations separate from search traffic."
      ]
    ],
    "published": "2026-12-14T19:44:12.896Z",
    "updated": "2026-12-28T18:14:01.458Z",
    "path": "/resources/how-klexford-connected-its-founder-profile-to-google-and-bing",
    "group": "Business & Digital",
    "to": "/ayodele-ezekiel",
    "action": "Meet Ayodele Ezekiel",
    "type": "Case study"
  },
  {
    "title": "Who approves the face in an AI book trailer",
    "image": "bookLaunch",
    "intro": "An author, a producer and an editor can each approve a different version of the same character. Use this sign-off sheet to decide what readers see before the trailer goes live.",
    "sections": [
      [
        "Start with the detail the story needs",
        "Imagine a mystery in which two sisters swap identities. A close-up of a scar reveals the twist. The author marks the scar as a spoiler, and the editor replaces the close-up with a hand turning a key. Write down what the shot must convey and what it must keep hidden."
      ],
      [
        "Separate character approval from permission to publish",
        "The author checks the character against the manuscript. The producer records the source of each face, voice and reference image, along with the permitted uses. If a real person is recognizable, confirm their permission covers the intended edit and distribution. Leave the shot out while permission is unresolved."
      ],
      [
        "Copy this approval record for each shot",
        "Shot ID and time range | File version | Story detail to preserve | Spoiler to avoid | Source and permission record | Approved channels | Reviewer and date | Decision. Keep private records with the production team."
      ],
      [
        "Example of a decision that changes the cut",
        "Shot 04, 00:08–00:11, version 3. The sisters must remain indistinguishable. Replace the portrait with the key shot. The author approves the story change. The producer clears the original key footage for the website. Paid ads remain on hold until the music license is checked."
      ],
      [
        "Review the exported file",
        "Watch the final cut muted, then listen without looking. Check the thumbnail, captions and voice separately. A thumbnail can reveal a face removed from the edit. Record the exact filename each reviewer approved and reopen the affected rows when a shot changes."
      ]
    ],
    "published": "2026-12-17T10:55:47.598Z",
    "updated": "2026-12-21T15:53:46.318Z",
    "path": "/resources/who-approves-the-face-in-an-ai-book-trailer",
    "group": "Books & Authors",
    "to": "/book-author-services/ai-book-trailers",
    "action": "Explore AI book trailer production",
    "type": "Guide"
  },
{
  "title": "How to stop duplicate SMS messages in GoHighLevel",
  "image": "crm_automation",
  "intro": "When one inquiry triggers two texts, trace both messages before switching off a workflow. The fix depends on whether the duplication starts at the form, the contact record or the send step.",
  "sections": [
    [
      "Start with one pair of messages",
      "Choose a recent example and record the recipient, sender, exact text, time zone and both timestamps. Use a private test log and mask the phone number. Compare the two messages with the conversation history and workflow execution logs. If you find only one send, check the provider’s message records before changing automation."
    ],
    [
      "Follow the inquiry through both workflows",
      "Consider a fictional gym. At 9:00 a prospect requests a trial. The form workflow sends a welcome text and adds a trial tag. At 9:01 a second workflow sees that tag and sends the same welcome text. Two different workflows each ran once. Restricting repeat entry to the first workflow would leave the second text in place."
    ],
    [
      "Give the welcome text one owner",
      "In the gym example, keep the greeting in the form workflow. Keep the tag for reporting and let the tag workflow assign the lead to a coach. Before removing its text step, check whether imported leads also rely on that step for their first contact. Give those leads a separate path if needed."
    ],
    [
      "What if the same workflow ran twice?",
      "Compare the entry events. Two form submissions suggest a repeat submission or an integration that forwarded the inquiry twice. Two contact IDs for one phone number call for a record review. Confirm the records belong to the same person before merging anything. A shared family number can belong to two genuine prospects."
    ],
    [
      "Run four tests before going live",
      "Use a test number you control. For the gym, submit once and expect one greeting. Submit again within the same trial and expect no second greeting. Book a slot and expect one confirmation with no further booking prompts. Test an opted-out contact and expect zero marketing texts. Check pending sends as well as messages that arrived."
    ],
    [
      "Measure the result",
      "Count distinct inquiries that received more than one welcome text and divide by all eligible inquiries in the same period. If 6 of 120 inquiries received duplicate greetings, the duplicate rate is 5%. Count each affected inquiry once, even if it received three texts. Track missing greetings separately so a broken workflow cannot look like a successful fix."
    ]
  ],
  "published": "2026-12-19T12:21:02.719Z",
  "updated": "2026-12-19T12:21:02.719Z",
  "path": "/resources/how-to-stop-duplicate-sms-messages-in-gohighlevel",
  "group": "Business & Digital",
  "to": "/crm-automation",
  "action": "Explore CRM automation",
  "type": "Guide"
},
{
  "title": "How to compare AI book trailer production quotes",
  "image": "bookLaunch",
  "intro": "Ask each producer to quote the same scene, formats and revision plan. A 30-second runtime alone tells you little about what you can publish or what a change will cost.",
  "sections": [
    [
      "Send the same scene to every producer",
      "Try this sample brief for a fictional mystery. A librarian opens a returned book and finds a photograph of herself taken that morning. Show the date on the photograph, keep the photographer out of frame and end on the book cover. Ask for a 30-second vertical trailer and a 15-second cut for ads."
    ],
    [
      "Compare the decisions you can still change",
      "Ask to see a storyboard and a still of the librarian before animation. If her appearance changes between shots, who pays for the correction? Separate fixes for an agreed detail from a new creative request, such as moving the scene from a library to a train."
    ],
    [
      "Price the same delivery package",
      "In this illustrative example, quote A is $350 plus $90 for the short cut and $60 for captions. Quote B is $475 with both included. The comparable totals are $500 and $475. These invented figures show the calculation, not market rates. Check the permitted uses before choosing."
    ],
    [
      "Check what you can publish",
      "Ask for written confirmation of where you may use the finished video, music and voice. Specify paid ads, organic posts, your website and any planned translations. Ask whether the quote includes a clean export without captions, a caption file and editable project files."
    ],
    [
      "Test the final cut on a phone",
      "Watch once without sound. Can a new viewer explain the mystery and read the title? Play it again with sound and check the pronunciation of the author’s name. Review the short cut separately. A crop can hide the date that makes this scene work."
    ]
  ],
  "group": "Books & Authors",
  "to": "/book-author-services/ai-book-trailers",
  "action": "Explore AI book trailer production",
  "type": "Guide",
  "published": "2026-12-20T17:22:36.423Z",
  "updated": "2026-12-21T15:53:46.318Z",
  "path": "/resources/how-to-compare-ai-book-trailer-production-quotes"
},
{
  "title": "Should a service business build a mobile app or a booking website",
  "image": "website_development",
  "intro": "Start with a mobile booking website for occasional appointments. Consider an app when customers return frequently and a specific phone feature makes their recurring task easier.",
  "sections": [
    [
      "Count repeat tasks",
      "List what customers did in the last 30 days. Separate first bookings from repeat bookings, route checks, photo uploads and schedule changes. Count distinct customers as well as tasks. One dispatcher checking 200 jobs tells you something different from 200 homeowners booking once."
    ],
    [
      "Compare a homeowner and a technician",
      "A homeowner searching for a plumber needs availability and a quick confirmation. A technician visiting six properties a day may need offline job notes and reliable photo uploads after reconnecting. A public booking site and a small field app can serve different users in the same company."
    ],
    [
      "Test the lowest-cost version",
      "Give five returning customers a mobile link that opens their next appointment after sign-in. Ask them to reschedule without help. Record where they hesitate, whether the CRM updates and whether the old reminder is cancelled. Fix those failures before funding another interface."
    ],
    [
      "Calculate the break-even point",
      "Suppose an app costs $600 more per month to operate and saves three minutes of staff time per completed task. At $24 per staff hour, each task saves $1.20. It takes 500 tasks per month to cover the extra operating cost. Add the upfront build cost divided by your target payback period before making the final comparison."
    ],
    [
      "Write a decision rule",
      "For example, approve a field app pilot if technicians repeatedly lose work in weak coverage and a prototype can save a job offline, reconnect and create exactly one CRM record. If most delays come from unavailable booking slots, improve the calendar first."
    ]
  ],
  "group": "Business & Digital",
  "to": "/website-development",
  "action": "Explore website development",
  "type": "Guide",
  "published": "2026-12-20T17:22:36.423Z",
  "updated": "2026-12-20T17:22:36.423Z",
  "path": "/resources/should-a-service-business-build-a-mobile-app-or-a-booking-website"
}
] as const;

export const discoverySources = [
  ["First public URL submission", "https://github.com/cwgsocial1/klexford/actions/runs/50788447980"],
  ["Follow-up check", "https://github.com/cwgsocial1/klexford/actions/runs/50788687049"],
  ["IndexNow response codes", "https://www.indexnow.org/documentation"],
  ["Klexford’s current sitemap", "/sitemap.xml"]
] as const;
