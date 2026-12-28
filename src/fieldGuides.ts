import { resourcePath } from "./lib/publicPaths";
import { bookingTimeGuide } from "./departmentGuides";

// These six pages predate the feed. Record the editorial revision, without
// inferring their original publication times from an import or a build.
const revised = "2026-12-28T13:23:46.918Z";
const regionalLaunch = ["/resources/how-to-launch-a-book-in-canada-and-the-united-states", "Test your Canadian and US store links"] as const;
const preview = ["/crm-automation#appointment-times", "Try the appointment reminder time preview"] as const;
const duplicateCheck = ["/resources/how-to-stop-duplicate-sms-messages-in-gohighlevel", "Trace duplicate reminders in GoHighLevel"] as const;
const workflowHelp = bookingTimeGuide.sources.map(([label, href]) => [href, label] as const);

export const inquiryChecklist = {
  title: "Website Inquiry Checklist",
  description: "Follow a test inquiry from a phone to the right person in your inbox or CRM. Check the confirmation, owner and next message.",
  // Checkbox history on the device is keyed by these task labels.
  tasks: [
    "Read the homepage on a phone and identify the main offer.",
    "Find the contact action on a relevant service page.",
    "Check that required fields and error messages are easy to understand.",
    "Send an inquiry using test details and check the confirmation.",
    "Find the request in your inbox or CRM and confirm its owner.",
    "Verify that a reply or booking stops unnecessary reminders."
  ],
  to: "/website-development",
  action: "Explore website services",
  example: "Try a quote request for a Toronto branch and one for an Albuquerque branch using your own test addresses. Each request should reach its local owner once. Reply to one and book the other. Check for any invitation still waiting to go out.",
  exampleTitle: "Test two branches",
  links: [
    ["/resources/is-your-website-ready-to-take-inquiries", "Find the first point where an inquiry goes missing"],
    ["/resources/setting-up-follow-up-workflows-that-feel-personal", "Test what happens after a reply or booking"]
  ] as const
};

const fieldGuides = [
  {
    title: "Planning a book launch: the first 90 days",
    group: "Books & Authors", type: "Guide", image: "bookLaunch",
    intro: "Plan a 90-day book launch across Canada and the US. Set a date for each edition, test the reader’s first click and measure the opening week.",
    sections: [
      ["Days 1–30. Choose a reader and a release date",
       "Read a one-paragraph pitch aloud to someone who has never seen the manuscript. Ask who the story follows and what could go wrong. If the reader can describe the setting but misses the conflict, revise the pitch before recording a trailer. Keep the date provisional until the production files are ready."],
      ["Days 31–60. Build one page for both stores",
       "Gather the approved cover, author biography, sample chapter and store links. Give one person responsibility for updating the page when a date changes. In a launch email, link to that page and give readers a choice of stores beside the sample."],
      ["Days 61–83. Rehearse the announcement",
       "Suppose the paperback is on sale in Canada while the US store is taking preorders. Use “Buy in Canada” and “Preorder in the US” beside the relevant dates. End a shared trailer with “Read the first chapter.” Ask one reader in each country to find the sample and tell you the format, currency and next step."],
      ["Days 84–90. Compare the first seven days",
       "If release day is day 84, record visits and sample opens through day 90. In a worked example, 15 of 100 newsletter visits open the sample, compared with 20 of 200 trailer visits. The trailer brought more opens, while email had the higher rate at 15% versus 10%. Check retailer reports separately for sales."]
    ],
    to: "/tools/book-launch-checklist", action: "Open the launch checklist",
    links: [regionalLaunch, ["/resources/how-to-measure-a-book-launch-campaign", "Compare channels with the launch calculator"]]
  },
  {
    title: "Manuscript-to-upload publishing checklist",
    group: "Books & Authors", type: "Checklist", image: "writing",
    intro: "Check the final manuscript, print proof, ebook navigation and retailer previews before approving a book for sale in Canada or the US.",
    sections: [
      ["Identify the approved files",
       "Keep one release folder with the approved manuscript, print interior, ebook and matching covers. Write down the language, format, revision date and person who approved each file. Move earlier drafts elsewhere so they cannot be uploaded by mistake."],
      ["Check a change in three places",
       "Choose the last correction the editor made. Find it in the source manuscript, the print PDF and the ebook. A correction missing from one export tells you exactly which file to rebuild. Check the next page too, especially if a line moved near a chapter break."],
      ["Proof each format on its own terms",
       "In the printed proof, check the gutter, running heads and chapter openings. On a phone, enlarge the ebook text, open a chapter from the contents and follow a note back to the text. View the cover at the size a reader sees in a results list."],
      ["Compare the sample with each listing",
       "For example, a French paperback in Canada and an English ebook in the US can share cover artwork. Open both samples. Check the title page, author credit, language and format against the selected listing. Record the store and link beside any error, correct the source and reopen that exact page before announcing it."]
    ],
    to: "/book-author-services", action: "Explore author services",
    links: [regionalLaunch, ["/tools/book-launch-checklist", "Plan the four weeks before release"]]
  },
  {
    title: "Is your website ready to take inquiries?",
    group: "Business & Digital", type: "Assessment", image: "website_development",
    intro: "Follow a test submission from the contact page to a staff reply. Find out whether the form, the routing rule or the handoff loses the inquiry.",
    sections: [
      ["Can a first-time visitor find the right form?",
       "Open a service page on a phone. Ask a colleague to describe the offer, identify the area served and request an estimate without help. Watch the first place they hesitate. A clear homepage can still hide a contact button on the page an ad actually opens."],
      ["What happens when a field is wrong?",
       "Use your own test contact details. Leave out a required field, submit, and check that the error identifies what to fix. Correct it without retyping the whole form. Record the time and the confirmation shown after the successful submission."],
      ["Where did the message go?",
       "Imagine an inquiry for a Toronto office goes to an Albuquerque team. Search for the test address first in the form’s submission log, then in the CRM. If the form has the right location but the CRM has none, check the field mapping. If both say Toronto, inspect the assignment rule and notification recipient."],
      ["Can the visitor reply?",
       "Reply to the confirmation from your test inbox. Ask the assigned person to locate the original request and your reply together. Then book a test appointment and confirm that the invitation to book stops. Keep the test time, expected owner and actual owner beside the fix so another person can repeat it."]
    ],
    to: "/tools/website-inquiry-checklist", action: "Run the inquiry checklist",
    links: [["/resources/setting-up-follow-up-workflows-that-feel-personal", "Test follow-up after a customer replies"], duplicateCheck]
  },
  {
    title: "Setting up follow-up workflows that feel personal",
    group: "Business & Digital", type: "Guide", image: "crm_automation",
    intro: "Test a GoHighLevel follow-up from inquiry to booking. Check who sees a reply, when reminders arrive and what happens if the customer reschedules.",
    sections: [
      ["Start with the question the customer asked",
       "Someone asks whether a Saturday estimate is available. A useful first reply names the service and asks which Saturday works. Sending another generic invitation after the customer has answered makes the business look as if it missed the message."],
      ["Give the conversation an owner",
       "Send a reply from a test contact while the next invitation is still pending. In GoHighLevel, check Stop on Response for the workflow that sent the message. Look separately for other active workflows and calendar notices. Confirm that one person receives the reply, sees the requested date and knows what to do next."],
      ["Canada. Test Toronto and St. John’s together",
       "A 9 am Toronto appointment on January 12, 2027 appears at 10:30 am in St. John’s, Newfoundland. A reminder set for one hour before the booking is due at 8 am in Toronto and 9:30 am in St. John’s, before any delivery restrictions. Compare the workflow history with the contact’s time zone. Changing the calendar view alone changes how staff see the booking."],
      ["United States. Compare Phoenix with New York",
       "Keep the Phoenix appointment at 9 am. On January 12, 2027 the New York customer sees 11 am. On July 13 the same local Phoenix time is noon in New York. The one-hour reminders are due at 10 am and 11 am in New York respectively. Test both dates instead of adding a fixed offset."],
      ["Move the booking before the reminder is due",
       "Reschedule with a test contact. Check the old time, the new time and the pending sends. Expect one current confirmation, no reminder for the previous slot and no outstanding invitation to book. If a send time differs, check the workflow time zone and delivery window before changing a delay."]
    ],
    to: "/crm-automation", action: "Explore automation services",
    links: [preview, duplicateCheck, ...workflowHelp]
  },
  {
    title: "Brand identity essentials for small businesses",
    group: "Business & Digital", type: "Checklist", image: "branding_creative",
    intro: "Build a one-page brand reference by testing the same name, logo, colours and type on a phone, a proposal and a printed sign.",
    sections: [
      ["Start with three things customers actually see",
       "Place the profile picture, booking page and first page of an estimate next to each other. Cover the business name on each. Ask someone which pieces seem to come from the same company and what led them to that conclusion."],
      ["Give the logo a small-screen test",
       "Shrink the profile image to the size of a message icon and check the edges inside a circle. If the tagline disappears, choose a simpler approved mark. Keep a version for dark backgrounds and another for pale backgrounds. Print one estimate in grayscale to catch details that rely on colour alone."],
      ["Make room for two languages",
       "Try fitting “Get a quote” and “Demander un devis” into the same mobile layout. Check that the longer button label can wrap without hiding the next field. For a Canadian page with French copy, test accented characters in headings and in the PDF a customer downloads."],
      ["Keep one page of decisions",
       "Record the approved files, colour values, headline and body sizes, and one button in context. Show a working example with a real service name and a long line of text. Hand it to a colleague and see whether they can prepare a matching estimate without asking which logo to use."]
    ],
    to: "/branding-creative", action: "Explore brand identity",
    links: [["/resources/is-your-website-ready-to-take-inquiries", "Test the booking page on a phone"]]
  },
  {
    title: "Email vs SMS: choosing your customer channel",
    group: "Business & Digital", type: "Guide", image: "growth_studio",
    intro: "Choose email or SMS for an estimate, appointment reminder or schedule change. Use a test booking to catch duplicate notices and missed replies.",
    sections: [
      ["Choose the channel for this message",
       "A customer comparing two estimates needs the scope, exclusions and dates in one place. Email lets them return to those details. Someone who has asked for a short appointment reminder may prefer a text with the time, location and a way to reschedule."],
      ["Keep preferences with the contact",
       "Record which updates the person asked for and how they want to receive them. Keep promotional preferences separate from appointment updates. If someone opts out, stop the affected messages and check pending sends before the next campaign."],
      ["Write the reminder in the reader’s time",
       "For a Toronto business meeting a customer in Newfoundland, test the appointment in both time zones. For example, “Your estimate call is Tuesday, January 12 at 10:30 am Newfoundland time. Reply if you need a different time.” Use a reply address or number that someone monitors."],
      ["Find the second sender",
       "If the test contact receives two texts, note the exact time and sender for each one. Match them to the calendar notification and the workflow history. Assign one system to each reminder, then repeat the booking, reply and cancellation tests. Track missing messages separately from duplicates."]
    ],
    to: "/growth-studio", action: "Explore growth services",
    links: [preview, duplicateCheck]
  }
] as const;

export const revisedGuides = fieldGuides.map(guide => ({
  ...guide, path: resourcePath(guide.title), published: undefined, updated: revised
}));
