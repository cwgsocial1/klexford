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
    headline: "Website design and mobile app consulting.", brief: "Klexford designs author and business websites and helps teams decide when a mobile app is worth building. Start with one task customers need to complete.",
    scope: [
      ["Mobile app consulting", "Compare a mobile website, a booking tool and an app against the same task. A homeowner who books once a year may prefer a link. A field technician who records jobs offline every day may need an app. Map the screens, integrations, maintenance costs and a small pilot before committing to a build."],
      ["Author and business sites", "Map the pages around readers or customers, then integrate the approved copy, imagery and contact forms."],
      ["E-commerce", "Plan the catalogue, product details, checkout and order confirmations. Agree on the payment provider, shipping needs and test orders."],
      ["Landing pages and sales funnels", "Pair one offer with a focused page and follow-up journey. Test mobile layouts, form delivery and the handoff to your team."]
    ], agreement: "The proposal defines page count, copy and image ownership, revisions, integrations and handover. Hosting, maintenance and ongoing changes are scoped separately.",
    examples: ["Website"], related: ["book-author-services", "crm-automation"],
    question: "Can my website connect to the CRM I already use?", answer: "List the platform and the destination for each form in the inquiry. We check available integrations and agree how to test a complete submission before launch."
  },
  "crm-automation": {
    headline: "GoHighLevel CRM setup and booking automation.", brief: "Klexford provides remote GoHighLevel setup for small businesses in Canada, the United States and Nigeria. We connect inquiry forms to your sales pipeline, set up appointment reminders and troubleshoot duplicate messages.",
    scope: [
      ["Intake and pipeline setup", "For a cleaning company, a quote form might collect the service area, property size and preferred date. We map those fields to the contact record and assign the inquiry to a team member."],
      ["Booking and follow-up", "When a Toronto customer books a call with an Albuquerque team, stop the invitations and send one confirmation in the customer’s local time. If the call moves, cancel the old reminders and use the new appointment time."],
      ["Integrations and handover", "Test a repeated form submission, a reply, a cancellation and an opt-out. The handover identifies the trigger, the person responsible and the expected message count for each test."]
    ], agreement: "Specify the platforms, migration volume, workflows, training and support period. Recurring subscriptions, messaging usage and ongoing administration are quoted separately.",
    examples: ["Automation"], related: ["website-development", "growth-studio"],
    question: "What happens when a customer replies to a reminder?", answer: "We agree a stop condition for that sequence and the person responsible for the reply. Test records check the handoff before customer contacts enter the workflow."
  },
  "growth-studio": {
    headline: "Digital advertising and social media marketing.", brief: "Klexford helps authors and small businesses plan social content, run paid campaigns and track what happens after a click, from a chapter request to a booked estimate.",
    scope: [
      ["Search and visibility", "Review priority pages, search intent and local information. Agree on content changes and a way to measure qualified visits."],
      ["Digital advertising", "For a cleaning company, test two ads with the same offer, service area and budget cap. Track which ad leads to an estimate request and how many requests become booked jobs."],
      ["Social media marketing", "For a book launch, turn one scene into a teaser, a still image and a short excerpt. Give each post its own tracking link to the same sample chapter."],
      ["Email and SMS", "Segment opted-in audiences, write the campaign sequence and test preference changes, replies and reporting."]
    ], agreement: "Agree on the reporting period, channels and approval owner. Campaign fees are distinct from ad spend, software subscriptions and messaging charges.",
    examples: ["Growth Studio", "Book Marketing"], related: ["book-author-services", "branding-creative"],
    question: "How will we judge a campaign’s performance?", answer: "Compare the cost of the action you want. For example, $120 spent on six booked estimates costs $20 per booking. A second ad that spends $90 for three bookings costs $30 per booking. Check cancellations and job value before moving the budget."
  },
  "branding-creative": {
    headline: "Creative strategy, brand design and video production.", brief: "Klexford develops visual identities, campaign graphics and short promotional videos for authors and businesses. Start with the audience, the idea they should remember and the action they can take.",
    scope: [
      ["Creative strategy", "For a memoir launch, choose one object that carries the story. Try it on the cover, in a short video and on the sample page. Ask a new reader what connects the three before approving the campaign."],
      ["Brand identity", "Agree on the audience and design direction, then develop the logo, colour palette, typography and practical usage guidance."],
      ["Campaign graphics and social content", "Choose the channels and dimensions, design a small set of approved layouts and prepare reusable assets."],
      ["AI video production", "Agree on the script, which shots use generated imagery and which require original assets. Review a sample frame before production and check captions, framing and the final invitation on a phone."]
    ], agreement: "The scope records creative directions, revision rounds, file formats, source files and usage rights. Third-party assets and licences are agreed before purchase.",
    examples: ["Branding", "Book Design"], related: ["book-author-services", "website-development"],
    question: "Which files will I receive?", answer: "We agree on a delivery list before design begins. Depending on the brief, it can include vector logos, print-ready files, web exports, source files and templates."
  },
};


export const bookingExample = {
  title: "How to test a GoHighLevel booking workflow",
  intro: "Suppose a Lagos salon offers consultations. A customer requests a slot online, books for Tuesday at 2 pm and later moves it to Thursday at 11 am. Use a test contact and check all times in West Africa Time (WAT).",
  checks: [
    ["Submit the form twice", "Use the same email and phone number. Look for one contact, one open inquiry and one invitation to book. Check who owns the inquiry."],
    ["Book the Tuesday slot", "Check that the customer gets one confirmation for 2 pm WAT. Wait until the next invitation was due and verify that it never arrives."],
    ["Move the appointment", "Check that the calendar shows Thursday at 11 am WAT. Review pending messages for any reminder that still mentions Tuesday."],
    ["Cancel the Thursday slot", "Confirm the slot opens up and no reminder remains scheduled. Record the actual message count alongside the expected count."]
  ],
  note: "For a workflow review, share the trigger, expected outcome and what happened instead. Remove names, phone numbers and email addresses from screenshots."
};

export const appointmentExamples = [
  {
    label: "Toronto to St. John’s, January 12",
    team: "America/Toronto", customer: "America/St_Johns", date: "2027-01-12", time: "09:00",
    result: "9 am in Toronto is 10:30 am in St. John’s, Newfoundland. The one-hour reminder is due at 9:30 am there."
  },
  {
    label: "Phoenix to New York, January 12",
    team: "America/Phoenix", customer: "America/New_York", date: "2027-01-12", time: "09:00",
    result: "9 am in Phoenix is 11 am in New York. The one-hour reminder is due at 10 am in New York."
  },
  {
    label: "Phoenix to New York, July 13",
    team: "America/Phoenix", customer: "America/New_York", date: "2027-07-13", time: "09:00",
    result: "9 am in Phoenix is noon in New York. The one-hour reminder is due at 11 am in New York."
  }
] as const;

export const bookingTimeGuide = {
  examples: "Try a 2027 appointment in Canada or the US",
  guide: "/resources/setting-up-follow-up-workflows-that-feel-personal",
  guideLabel: "Test what happens after a reply or reschedule",
  title: "Check appointment reminders across time zones",
  intro: "Enter the appointment as it appears on the team calendar. Compare the same booking and three reminders in your customer’s time zone. This free preview uses your browser’s time zone data. It sends no messages and makes no changes to your CRM.",
  example: "For example, a consultation at 9 am in Albuquerque on January 12, 2027 is at 11 am in Toronto. A reminder one hour before the appointment should go out at 8 am in Albuquerque and 10 am in Toronto.",
  tip: "If a reminder arrives at the wrong hour, check the workflow time zone and the contact record. HighLevel uses the account time zone when the workflow uses contact time and the contact has no time zone saved. Changing your calendar view alone only changes what you see.",
  check: "These times count back from the appointment. A 24-hour reminder can fall at a different local hour when clocks change. Compare the preview with a test booking and the workflow history, including any delivery windows.",
  sources: [
    ["HighLevel workflow time zones", "https://help.gohighlevel.com/support/solutions/articles/48001239875-workflow-settings-overview"],
    ["HighLevel calendar display settings", "https://help.gohighlevel.com/support/solutions/articles/155000001693-view-calendar-appointments-in-user-timezone"]
  ]
} as const;

export const rescheduleGuide = {
  title: "Test a rescheduled GoHighLevel appointment",
  link: "See which reminders change after a reschedule",
  intro: "Compare the original booking with its new time. This preview runs in your browser. It cannot read or change your CRM, cancel a reminder or send a message.",
  example: "At 8:30 am on January 12, 2027, an Albuquerque team moves a 9 am appointment to 11 am. The customer in Toronto will now attend at 1 pm. The original 24-hour and one-hour reminders may have gone out. Cancel the old 8:45 am reminder. Skip the new 24-hour reminder and keep the 10 am and 10:45 am reminders. In Toronto those are due at noon and 12:45 pm.",
  check: "Check the delivery history for reminders that may have gone out. Cancel any pending reminders for the old time. For the new booking, skip missed reminders and keep just one copy of each future reminder.",
  workflow: "In HighLevel, changing the appointment time ends the current workflow run. Check whether the new time meets the trigger conditions and what the Wait step does when a reminder is already past due.",
  sources: [
    ["HighLevel appointment triggers", "https://help.gohighlevel.com/support/solutions/articles/155000002619"],
    ["HighLevel Wait settings", "https://help.gohighlevel.com/support/solutions/articles/155000002470/"]
  ]
} as const;
