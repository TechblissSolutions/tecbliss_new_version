// All homepage copy lives here so it can be ported to the static HTML site.
export const featuredBlogPosts = [
  {
    slug: "supercharge-your-business-with-google-workspace-a-smart-guide-by-techbliss",
    title: "Supercharge Your Business with Google Workspace: A Smart Guide by TechBliss",
  },
  {
    slug: "how-techbliss-elevates-your-microsoft-365-experience",
    title: "How TechBliss Elevates Your Microsoft 365 Experience",
  },
  {
    slug: "smart-lead-generation-by-techbliss-turn-clicks-into-clients",
    title: "Smart Lead Generation by TechBliss: Turn Clicks Into Clients",
  },
] as const;

export const homepageBrandVideo = {
  id: "kmAK12t2CgI",
  poster: "/videos/brand-home.webp",
  title: "Your Gateway to AI, Cloud & Security",
};

export const PHONE = "+91 9716813099";
export const PHONE_HREF = "tel:+919716813099";
export const WHATSAPP_HREF = "https://wa.me/919716813099";
export const EMAIL = "info@techbliss.in"; // [VERIFY]
export const GROWTH_URL = "https://growth.6oam.com/?utm_source=techbliss&utm_medium=home&utm_campaign=hero";

export const hero = {
  eyebrow: "Google Workspace & Microsoft 365 Partner",
  h1Amber: "Google Workspace & Microsoft 365",
  h1Rest: "Reseller, Support & Growth Partner in Delhi NCR",
  sub: "Buy in INR, migrate with zero downtime, get 24/7 human support, then grow with ads, CRM and AI calling from one team.",
  cta: "Get Today's Best Quote",
  chips: ["Google Workspace & Microsoft 365", "24/7 Support", "Growth + AI"],
  trust: "Trusted by growing businesses across Delhi NCR and India",
};

export const partners = ["Google Workspace", "Microsoft 365", "Zoho"];

export const whatWeDo = {
  h2: "One partner. Three things done right.",
  intro:
    "TechBliss Solutions is an East Delhi IT company. We resell, set up and support Google Workspace and Microsoft 365 for businesses across Delhi NCR and India, with zero-downtime migration, 60+ training modules and 24/7 human help. Then we grow you with Google Ads, Meta Ads, SEO, CRM and AI calling through our 6OAM platform.",
};

export const steps = [
  {
    n: "01", title: "Get the right workspace", line: "Plan-fit advice for your team size, budget and the tools you already love.", cta: "Get a quote",
    video: { id: "IP_ctmxjfyU", poster: "/videos/cloud-home.webp", title: "Cloud Migration for Business: Google Cloud, Azure & AWS" },
  },
  {
    n: "02", title: "Move without downtime", line: "Mail, drive and calendars travel overnight. Your team logs in Monday to their usual inbox.", cta: "Book assessment",
    video: { id: "NpZsnKMonPo", poster: "/videos/migration-home.webp", title: "Business Email Migration Made Easy" },
  },
  {
    n: "03", title: "Keep it running", line: "24/7 human support, security hardening and 60+ training modules.", cta: "Talk to support",
    video: { id: "xBkxfc1UK8o", poster: "/videos/support-home.webp", title: "Technical Support for Your Business | Fast, Reliable IT Help" },
  },
  {
    n: "04", title: "Grow with it", line: "Ads, CRM and AI calling turn your new workspace into a lead engine.", cta: "Start my growth plan",
    video: { id: "D1G9h9XGYNQ", poster: "/videos/growth-home.webp", title: "How CRM, ERP & AI Help Your Business Grow" },
  },
];

export const suites = [
  {
    name: "Google Workspace",
    key: "gws",
    benefits: ["Gmail, Meet & Drive in one login", "Real-time docs collaboration", "Best for browser-first teams", "Simple, fast admin"],
    links: [["Overview", "google-workspace.html"], ["Compare plans", "google-workspace-comparison.html"], ["Pricing", "google-workspace-pricing.html"]],
  },
  {
    name: "Microsoft 365",
    key: "m365",
    benefits: ["Outlook, Teams & Office desktop apps", "Excel power for finance teams", "Best for Windows-first offices", "Enterprise-grade compliance"],
    links: [["Overview", "microsoft-365.html"], ["Compare plans", "m365-comparison.html"]],
  },
];

export const growthNodes = [
  { name: "Google Ads", d: "High-intent search campaigns that reach people ready to buy." },
  { name: "Meta Ads", d: "Facebook and Instagram creatives tuned for leads." },
  { name: "SEO", d: "Rank for the searches your customers actually make." },
  { name: "Social Media", d: "Consistent, on-brand content that builds trust." },
  { name: "Lead Generation", d: "Landing pages and forms that convert visitors." },
  { name: "Lead Nurture", d: "WhatsApp, email and AI calls follow up instantly." },
  { name: "Sales Pipeline", d: "Every lead tracked in your CRM, stage by stage." },
  { name: "Sales-Qualified Leads", d: "Hand-off only the leads ready to buy." },
];

export const stats = [
  { v: 13, s: "+", label: "Years of experience [VERIFY]" },
  { v: 500, s: "+", label: "Businesses served [X]" },
  { v: 10000, s: "+", label: "Users managed [X]" },
  { v: 24, s: "/7", label: "Human support" },
];

export const faqs = [
  { q: "How much does Google Workspace or Microsoft 365 cost in India?", a: "It depends on plan, user count and term. Tell us your team size and we'll send today's best INR quote, usually the same day." },
  { q: "Google Workspace or Microsoft 365: which should I choose?", a: "Browser-first teams that live in Gmail and Meet usually prefer Google. Teams that rely on Outlook, Excel and Teams desktop apps usually prefer Microsoft. We support both and give honest advice." },
  { q: "Do you provide GST invoices and handle renewals?", a: "Yes, we bill in INR and manage renewals so nothing lapses. [VERIFY]" },
  { q: "Is migration really zero-downtime?", a: "Yes. We migrate mail, contacts, calendars and files in the background, then switch over outside working hours." },
  { q: "What is 6OAM and AI calling?", a: "6OAM is our growth platform: CRM, AI calling and automations that follow up every lead instantly. It is included in our growth packages." },
  { q: "Do you serve businesses outside Delhi NCR?", a: "Yes. We're based in East Delhi and work with businesses across India, remotely and on-site where needed." },
  { q: "How fast is support?", a: "A real person picks up 24/7. Most issues are resolved within the first call. [VERIFY]" },
];

export const footerCols = [
  { h: "Google Workspace", l: [["Overview", "/google-workspace"], ["Plans & Pricing", "/google-workspace/google-workspace-pricing"], ["Migration", "/data-migration-solution"], ["Reseller in Delhi", "/google-workspace/google-workspace-reseller-delhi"]] },
  { h: "Microsoft 365", l: [["Overview", "/microsoft-365"], ["Compare plans", "/microsoft-365/comparison"], ["Migration", "/data-migration-solution"], ["Teams setup", "/setup-implementation-solution"]] },
  { h: "Services", l: [["Google Ads", "/outreach-campaign"], ["Meta Ads", "/outreach-campaign"], ["SEO", "/seo-solution"], ["AI Calling & CRM", "/crm"]] },
  { h: "Company", l: [["About", "/about"], ["Blog", "/blog"], ["Careers", "/careers"], ["Contact", "/contact"], ["Terms and Conditions", "/terms-and-conditions"]] },
] as const;

/** Single enquiry entry point. Replace with the real lead modal on the static site. */
export function openLead(key: string) {
  if (typeof window === "undefined") return;
  (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "lead_open", { key });
  window.dispatchEvent(new CustomEvent("open-lead", { detail: key }));
}

// Hero switcher: set to false to hide the slider dots.
export const SHOW_HERO_SWITCHER = true;
export const heroNames = ["Floating Glass Tiles", "Quote Calculator", "AI Call Demo", "Google vs Microsoft", "Inbox to Growth"] as const;

export const hero2 = {
  eyebrow: "Google Workspace | Microsoft 365 | Zoho Mail",
  h1Amber: "Human Support.",
  h1Before: "Authorised Reseller Pricing.",
  h1After: "Zero Migration Headaches.",
  sub: "Switch from any email provider in days, with GST invoices, renewals handled and a real person on the phone [VERIFY GST claim].",
  plans: { gws: ["Business Starter", "Business Standard", "Business Plus"], m365: ["Business Basic", "Business Standard", "Business Premium"] }, // [VERIFY plan names]
  addons: ["Migration", "Training", "24/7 Support"],
  footnote: "Quote prepared by a human within [X] minutes [VERIFY]",
};

export const hero3 = {
  eyebrow: "AI Automation for Business",
  h1Before: "Never Miss a Lead Again.",
  h1Amber: "AI Calling, WhatsApp & CRM",
  h1After: "Running Overnight.",
  sub: "Instant follow-up, smart qualification and automated nurture, powered by our growth platform 6OAM.",
};

export const hero4 = {
  eyebrow: "Not Sure Which Suite?",
  h1Before: "Google Workspace or Microsoft 365?",
  h1Amber: "We'll Help You Pick, Buy and Run It.",
  h1After: "",
  sub: "Honest advice from a Delhi NCR reseller that supports both, with zero-downtime migration and 24/7 help.",
  panels: [
    { key: "gws", name: "Google Workspace", tiles: ["gmail", "drive", "meet", "calendar"], bullets: ["Browser-first teams", "Real-time collaboration", "Simple admin"] },
    { key: "m365", name: "Microsoft 365", tiles: ["outlook", "teams", "excel", "word"], bullets: ["Windows-first offices", "Desktop Office apps", "Enterprise compliance"] },
  ],
};

export const hero5 = {
  eyebrow: "Workspace, Support & Growth",
  h1Before: "Your Workspace, Support &",
  h1Amber: "Growth",
  h1After: "With One Team.",
  sub: "One accountable team in Delhi NCR for your workspace, your support and your growth.",
  scenes: ["Your inbox, set up right", "Moved without downtime", "Supported 24/7", "Grown with ads, CRM and AI"],
};
