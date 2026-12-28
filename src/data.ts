import { visibility } from "./visibilityCheck";
import { englishGuides } from "./guideFeed";
import {
  BookOpen, Code2, Workflow, TrendingUp, Palette,
  PenTool, Users, Building2, Home, CalendarCheck, Store,
  type LucideIcon,
} from "lucide-react";

export interface Service { slug: string; title: string; route: string; desc: string; items: string[]; icon: LucideIcon; image: string; }
export interface Audience { slug: string; title: string; route: string; desc: string; icon: LucideIcon; image: string; }

export const IMG = {
  hero: "/images/hero.jpg",
  about1: "/images/about1.jpg", about2: "/images/about2.jpg", about3: "/images/about3.jpg",
  book_author_services: "/images/book_author_services.jpg",
  website_development: "/images/website_development.jpg",
  crm_automation: "/images/crm_automation.jpg",
  growth_studio: "/images/growth_studio.jpg",
  branding_creative: "/images/branding_creative.jpg",
  authors_publishers: "/images/authors_publishers.jpg",
  creators: "/images/creators.jpg",
  agencies: "/images/agencies.jpg",
  home_services: "/images/home_services.jpg",
  appointments: "/images/appointments.jpg",
  local_businesses: "/images/local_businesses.jpg",
  bookLaunch: "/images/bookLaunch.jpg",
  writing: "/images/writing.jpg",
  office: "/images/office.jpg",
  p1: "/images/p1.jpg", p2: "/images/p2.jpg",
  p3: "/images/p3.jpg", p4: "/images/p4.jpg",
  p5: "/images/p5.jpg", p6: "/images/p6.jpg",
};

export const services: Service[] = [
  { title: "Book & Author Services", route: "/book-author-services", slug: "book-author-services", image: IMG.book_author_services, icon: BookOpen,
    desc: "Book marketing first, plus everything an author needs to prepare, design and publish.",
    items: ["Book marketing", "Editing & proofreading", "Cover design", "Interior formatting", "EPUB conversion", "Publishing support"] },
  { title: "Website Design & Development", route: "/website-development", slug: "website-development", image: IMG.website_development, icon: Code2,
    desc: "Author and business websites built to explain clearly and convert visitors.",
    items: ["Author websites", "Business websites", "E-commerce", "Landing pages", "Sales funnels"] },
  { title: "CRM & Business Automation", route: "/crm-automation", slug: "crm-automation", image: IMG.crm_automation, icon: Workflow,
    desc: "Inquiries, bookings and follow-ups moved into one managed workflow.",
    items: ["GoHighLevel", "Pipelines", "Booking systems", "Integrations", "Follow-up workflows"] },
  { title: "The Growth Studio", route: "/growth-studio", slug: "growth-studio", image: IMG.growth_studio, icon: TrendingUp,
    desc: "Reach the right people and measure what works across every channel.",
    items: ["SEO", "Paid advertising", "Social media", "Email marketing", "SMS marketing", "Reporting"] },
  { title: "Branding & Creative Content", route: "/branding-creative", slug: "branding-creative", image: IMG.branding_creative, icon: Palette,
    desc: "Identity and content that make your work recognisable and memorable.",
    items: ["Brand identity", "Logos", "Campaign graphics", "Promotional video", "Social content"] },
];

export const audiences: Audience[] = [
  { title: "Authors & Publishers", route: "/who-we-help/authors-publishers", slug: "authors-publishers", image: IMG.authors_publishers, icon: PenTool,
    desc: "Book marketing, preparation, publishing support and author websites." },
  { title: "Creators & Personal Brands", route: "/who-we-help/creators", slug: "creators", image: IMG.creators, icon: Users,
    desc: "Portfolio websites, brand identity, content and inquiry management." },
  { title: "Agencies", route: "/who-we-help/agencies", slug: "agencies", image: IMG.agencies, icon: Building2,
    desc: "Scoped delivery support for websites, creative work and automation." },
  { title: "Home-Service Businesses", route: "/who-we-help/home-services", slug: "home-services", image: IMG.home_services, icon: Home,
    desc: "Websites, estimate inquiries, follow-up and campaigns — cleaning businesses included." },
  { title: "Appointment-Based Businesses", route: "/who-we-help/appointments", slug: "appointments", image: IMG.appointments, icon: CalendarCheck,
    desc: "Booking, CRM, reminders, websites and customer communication." },
  { title: "Local Businesses", route: "/who-we-help/local-businesses", slug: "local-businesses", image: IMG.local_businesses, icon: Store,
    desc: "Business websites, visibility, branding and organised customer inquiries." },
];

export const workDisciplines = ["Book Marketing", "Website", "Automation", "Book Design", "Growth Studio", "Branding"];

export const steps = [
  { n: "01", title: "Understand", desc: "We learn your goals, audience, timeline and what already exists." },
  { n: "02", title: "Agree scope", desc: "Deliverables, dates, responsibilities and costs are confirmed in writing." },
  { n: "03", title: "Deliver & review", desc: "The owning team member delivers, then quality-reviews before handover." },
  { n: "04", title: "Hand over or support", desc: "You receive everything you need — or we continue with ongoing support." },
];

export const plans = [
  { title: "Scoped Project", desc: "One clearly defined service with fixed deliverables and dates.",
    points: ["Single service owner", "Written scope", "Quality review", "Full handover"] },
  { title: "Launch Campaign", desc: "Connected services coordinated around a launch or release.", featured: true,
    points: ["Multi-service team", "Campaign plan", "Shared timeline", "Post-launch review"] },
  { title: "Monthly Support", desc: "Ongoing growth, content or automation support each month.",
    points: ["Dedicated contact", "Monthly priorities", "Reporting", "Flexible scope"] },
];

export const team = [
  { name: "Team Member", role: "Book Marketing Lead", initials: "BM", image: IMG.p1 },
  { name: "Team Member", role: "Web Development Lead", initials: "WD", image: IMG.p2 },
  { name: "Team Member", role: "CRM & Automation Lead", initials: "CA", image: IMG.p3 },
  { name: "Team Member", role: "Creative Director", initials: "CD", image: IMG.p4 },
  { name: "Team Member", role: "Editing & Proofreading Lead", initials: "EP", image: IMG.p5 },
  { name: "Team Member", role: "Growth Studio Lead", initials: "GS", image: IMG.p6 },
];

export const testimonials = [
  { quote: "Approved testimonial goes here — tied to the specific project it describes.", name: "Client Name", project: "Author · Book Marketing", image: IMG.p5 },
  { quote: "A second approved testimonial about a website or automation project.", name: "Client Name", project: "Cleaning business · CRM", image: IMG.p6 },
  { quote: "A third approved testimonial about branding or creative work.", name: "Client Name", project: "Coach · Brand identity", image: IMG.p3 },
];

export const faqs = [
  { q: "Can I commission just one service?", a: "Yes. Every service can be booked on its own, or combined into a coordinated package." },
  { q: "Who owns my project?", a: "Each offer has one identified team member responsible for scope, quality review and delivery." },
  { q: "Do you guarantee sales or rankings?", a: "No. We agree clear deliverables and report honestly on results — we never promise sales, reviews or bestseller status." },
  { q: "How is pricing set?", a: "Prices are confirmed after we agree scope. You receive an invoice with a secure payment link." },
];

export const resources = englishGuides.map(article => ({
  ...article,
  image: IMG[article.image],
  notes: article.sections.map(section => section[0] as string)
}));

export const tools = [
  { title: "Free AI visibility check", desc: visibility.offer, route: visibility.path },
  { title: "Book Launch Readiness Checklist", desc: "Confirm your manuscript, assets and platform are launch-ready.", route: "/tools/book-launch-checklist" },
  { title: "Website Inquiry Audit", desc: "Check whether your site turns visitors into qualified inquiries.", route: "/tools/website-inquiry-checklist" },
];
