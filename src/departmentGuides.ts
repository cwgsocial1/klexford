export const bookGroups = [
  ["Book Marketing & Promotion", "Audience and positioning review, launch planning, author email strategy, promotional assets and agreed campaign management."],
  ["Editing & Proofreading", "Developmental editing, line or copyediting and proofreading, matched to manuscript needs."],
  ["Book Design & Formatting", "Cover design, paperback or hardback interiors, EPUB conversion and promotional design."],
  ["Publishing Support", "File preparation, upload assistance, metadata research and platform setup within the agreed scope."],
  ["Author Presence", "Author websites, book landing pages, newsletter setup and reader signup journeys."],
];

type DepartmentGuide = {
  headline: string;
  brief: string;
  scope: string[][];
  agreement: string;
  examples: string[];
  related: string[];
  question: string;
  answer: string;
};

export const departmentGuides: Record<string, DepartmentGuide> = {
  "book-author-services": {
    headline: "Develop your book. Prepare its launch.", brief: "Commission editing, design or marketing separately, or plan the whole route from manuscript to release.",
    scope: bookGroups, agreement: "Agree the editorial level, manuscript version, print specifications, digital formats, revision rounds and release schedule before production.",
    examples: ["Book Marketing", "Book Design"], related: ["website-development", "branding-creative"],
    question: "Can marketing begin before the final manuscript is ready?", answer: "Reader research, positioning and launch planning can begin early. Finalise the cover, description and retailer links before the public campaign starts."
  },
  "website-development": {
    headline: "A website built around your next business goal.", brief: "Give visitors a clear path to buy a book, request a quote, make a booking or place an order.",
    scope: [
      ["Author and business sites", "Map the pages around readers or customers, then integrate the approved copy, imagery and contact forms."],
      ["E-commerce", "Plan the catalogue, product details, checkout and order confirmations. Agree on the payment provider, shipping needs and test orders."],
      ["Landing pages and sales funnels", "Pair one offer with a focused page and follow-up journey. Test mobile layouts, form delivery and the handoff to your team."]
    ], agreement: "The proposal defines page count, copy and image ownership, revisions, integrations and handover. Hosting, maintenance and ongoing changes are scoped separately.",
    examples: ["Website"], related: ["book-author-services", "crm-automation"],
    question: "Can my website connect to the CRM I already use?", answer: "List the platform and the destination for each form in the inquiry. We check available integrations and agree how to test a complete submission before launch."
  },
  "crm-automation": {
    headline: "GoHighLevel CRM setup and booking automation.", brief: "Klexford helps small businesses connect website inquiries, lead follow-up and appointment reminders in GoHighLevel. We can review an existing workflow or build a new one.",
    scope: [
      ["Intake and pipeline setup", "For a cleaning company, a quote form might collect the service area, property size and preferred date. We map those fields to the contact record and assign the inquiry to a team member."],
      ["Booking and follow-up", "When the customer books, stop the invitation sequence and send one confirmation. If the customer reschedules, cancel the old reminders and use the new appointment time."],
      ["Integrations and handover", "Test a repeated form submission, a reply, a cancellation and an opt-out. The handover identifies the trigger, the person responsible and the expected message count for each test."]
    ], agreement: "Specify the platforms, migration volume, workflows, training and support period. Recurring subscriptions, messaging usage and ongoing administration are quoted separately.",
    examples: ["Automation"], related: ["website-development", "growth-studio"],
    question: "What happens when a customer replies to a reminder?", answer: "We agree a stop condition for that sequence and the person responsible for the reply. Test records check the handoff before customer contacts enter the workflow."
  },
  "growth-studio": {
    headline: "Digital marketing with a clear plan.", brief: "Choose channels around your audience and budget, then review traffic, inquiries and engagement against the campaign goal.",
    scope: [
      ["Search and visibility", "Review priority pages, search intent and local information. Agree on content changes and a way to measure qualified visits."],
      ["Paid campaigns", "Plan the channel, budget cap, creative variations and conversion event before launching and reviewing spend."],
      ["Social media", "Define the content calendar, production responsibilities, publishing cadence and approval process."],
      ["Email and SMS", "Segment opted-in audiences, write the campaign sequence and test preference changes, replies and reporting."]
    ], agreement: "Agree on the reporting period, channels and approval owner. Campaign fees are distinct from ad spend, software subscriptions and messaging charges.",
    examples: ["Growth Studio", "Book Marketing"], related: ["book-author-services", "branding-creative"],
    question: "How will we judge a campaign’s performance?", answer: "Choose a goal such as qualified inquiries or engaged readers, establish a baseline and specify the data source. Reports distinguish measured results from estimates."
  },
  "branding-creative": {
    headline: "A clear identity people recognise.", brief: "Carry your visual identity across the places your audience encounters it, from the first book cover to the next campaign.",
    scope: [
      ["Brand identity", "Agree on the audience and design direction, then develop the logo, colour palette, typography and practical usage guidance."],
      ["Campaign graphics and social content", "Choose the channels and dimensions, design a small set of approved layouts and prepare reusable assets."],
      ["Promotional video", "Define the message, length, footage source, edit rounds and delivery formats before production."]
    ], agreement: "The scope records creative directions, revision rounds, file formats, source files and usage rights. Third-party assets and licences are agreed before purchase.",
    examples: ["Branding", "Book Design"], related: ["book-author-services", "website-development"],
    question: "Which files will I receive?", answer: "We agree on a delivery list before design begins. Depending on the brief, it can include vector logos, print-ready files, web exports, source files and templates."
  },
};

