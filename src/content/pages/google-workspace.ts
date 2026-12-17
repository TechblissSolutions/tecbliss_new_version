/**
 * Content for /google-workspace (hub page)
 * Source: techbliss_v1/google-workspace.html + assets/data/services/google-workspace.json
 * Legacy canonical: https://techbliss.in/google-workspace.html
 * New canonical:    https://techbliss.in/google-workspace
 * SEO baseline preserved verbatim — do NOT edit copy without comparing to v1.
 */
import type { LandingPageData, LrPlan } from "@/types/landing";

export const workspaceOverviewVideo = {
  id: "tTZysx4kJJM",
  posterUrl: "/assets/img/gallery/gws-banner.png",
  caption: "See how TechBliss sets up and migrates Google Workspace for your team",
};

/** Canonical GWS pricing — single source of truth for hub + all city pages */
export const GWS_PRICING_PLANS: LrPlan[] = [
  {
    name: "Business Starter",
    price: "₹136",
    period: "/user/mo",
    desc: "30 GB pooled storage · 100-person Meet",
    features: [
      "Business email (Gmail)",
      "30 GB pooled cloud storage",
      "100-participant video meetings",
      "Google Docs, Sheets, Slides",
      "Security & admin controls",
    ],
    cta: { text: "Get Starter", href: "#contact" },
  },
  {
    name: "Business Standard",
    price: "₹736",
    period: "/user/mo",
    desc: "2 TB pooled storage · recording + noise cancellation",
    features: [
      "Everything in Starter",
      "2 TB pooled cloud storage",
      "150-participant Meet + recording",
      "Noise cancellation & attendance tracking",
      "eSignature with Docs",
    ],
    featured: true,
    featuredLabel: "Most Popular",
    cta: { text: "Get Standard", href: "#contact" },
  },
  {
    name: "Business Plus",
    price: "₹1,380",
    period: "/user/mo",
    desc: "5 TB pooled · 500-person Meet · eDiscovery & Vault",
    features: [
      "Everything in Standard",
      "5 TB pooled cloud storage",
      "500-participant Meet + attendance",
      "Vault for eDiscovery & archiving",
      "Advanced endpoint management",
    ],
    cta: { text: "Get Plus", href: "#contact" },
  },
];

export const googleWorkspaceHubData: LandingPageData = {
  meta: {
    title: "Google Workspace Services | Setup & Support | TechBliss",
    description:
      "TechBliss offers Google Workspace setup, migration, training & support — Gmail, Drive, Meet, Calendar and 60+ training modules.",
    canonical: "https://techbliss.in/google-workspace",
    keywords:
      "Google Workspace, G Suite, Gmail for Business, Drive, Docs, Sheets, Google Workspace Setup, Google Workspace Training, TechBliss Solutions, Corporate Email, Cloud Collaboration",
    ogImage: "https://techbliss.in/assets/images/techbliss-og.jpg",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Google Workspace Setup, Migration and Support",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: ["Delhi NCR", "India"],
        description:
          "TechBliss offers Google Workspace setup, migration, training & support — Gmail, Drive, Meet, Calendar and 60+ training modules.",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://techbliss.in/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Google Workspace",
            item: "https://techbliss.in/google-workspace",
          },
        ],
      },
    ],
  },

  breadcrumbs: [{ label: "Google Workspace" }],
  variant: 'hub',

  serviceHub: {
    h1: "Google Workspace Reseller in Delhi NCR",
    overviewShort:
      "Authorised Google Workspace reseller for Indian businesses: we handle migration from Outlook, Zoho, or on-premise Exchange, configure MX/SPF/DKIM the first time, and provide 24/7 post-go-live support.",
    image: "/gws-hub-poster.jpg",
    imageAlt: "Google Workspace app cluster — Gmail, Drive, Meet, Docs, Sheets",
    overview:
      "Gmail, Docs, Sheets, and Meet are already how most teams work day to day — the hard part of Google Workspace isn't the tools, it's the switch. We handle the migration from your current provider, whether that's Outlook, Zoho, or an on-premise Exchange server: moving mailboxes and calendars, setting up the domain's MX, SPF, and DKIM records correctly the first time, and configuring the admin console so your IT contact isn't fielding password-reset tickets the week after go-live. Once the mail is flowing, we set up shared drives with proper storage governance so files stay with the team instead of disappearing when someone leaves.",
    additionalInfo:
      "Licenses are the easy part — getting a sales team to actually use a shared Drive folder instead of emailing attachments back and forth is the harder one. Every rollout we run includes hands-on training across more than 60 modules, from Gmail filters to approval workflows in Sheets, and support doesn't stop at go-live: if an admin console setting looks wrong late on a Friday, someone on our side is reachable to fix it. We're based in East Delhi and set up and support Google Workspace for businesses across Delhi NCR, Ghaziabad, and Noida.",
    comparisonLastUpdated: "16 July 2026",
    comparisonTable: {
      headers: ["Plan", "Price (annual billing)", "Storage per user", "Google Meet", "Best for"],
      rows: [
        ["Business Starter", "₹136/user/mo", "30 GB pooled", "Up to 100 participants", "Solo founders and small teams just starting out"],
        ["Business Standard", "₹736/user/mo", "2 TB pooled", "Up to 150 participants, recording included", "Growing teams that have outgrown basic storage"],
        ["Business Plus", "₹1,380/user/mo", "5 TB pooled", "Up to 500 participants, recording and attendance tracking", "Teams that need enhanced security and eDiscovery"],
        ["Enterprise", "Contact us", "Pooled storage varies by edition", "Up to 1,000 participants on Enterprise Plus", "Larger organizations needing advanced security, DLP, and admin controls"],
      ],
    },
    keyBenefits: [
      "Real-Time Collaboration – Multiple people editing the same Doc, Sheet, or Slide deck without version-conflict emails",
      "Shared Cloud Storage – Team-owned Drive folders that stay with the business, not with whoever created them",
      "Enterprise-Grade Security – Two-factor authentication, Vault for e-discovery, and admin-level control over device access",
      "Work From Anywhere – Full functionality on desktop, mobile, and offline mode in Docs and Sheets",
    ],
    keyFeatures: [
      "Domain Email Migration from Outlook, Zoho, or On-Premise Exchange",
      "Shared Drive Setup & Storage Governance",
      "Admin Console Configuration & Two-Factor Enforcement",
      "60+ Module Google Workspace Training Program",
      "Post-Migration & Ongoing Support",
    ],
    faqs: [
      {
        question: "How can Google Workspace benefit my business?",
        answer:
          "Google Workspace replaces the need for a separate email server, file-storage subscription, and video-conferencing tool with one platform — most businesses moving from a patchwork of separate services consolidate down to a single monthly subscription per user.",
      },
      {
        question: "Can you migrate our existing emails to Google Workspace?",
        answer:
          "Yes — we migrate historical email, calendar events, and contacts from your current provider, and validate mail flow before your team's next working day.",
      },
      {
        question: "Do you provide technical support for Google Workspace?",
        answer:
          "Yes, our team is reachable by phone and email for setup issues, admin console questions, and account problems after go-live.",
      },
    ],
    trustStrip: {
      prefix: "Trusted across India",
      badges: [
        { label: "Google Authorised Reseller", icon: "award" },
        { label: "Setup in 24 hrs", icon: "clock" },
        { label: "24/7 Support", icon: "headphones" },
      ],
    },
    serviceVideo: workspaceOverviewVideo,
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "The Partner, Not Just the Reseller",
      text: "Thousands of resellers sell Google Workspace licenses. We set it up, migrate your data, train your team, and stay on call when something goes wrong.",
      items: [
        { icon: "award", title: "Flexible Solutions", text: "From a five-person startup to a 500-seat enterprise, we scope the exact mix of storage, admin controls, and Meet licenses your team actually needs — nothing bundled in that you'll never use." },
        { icon: "clock", title: "24/7 Support", text: "A locked admin console or a bounced client email doesn't wait for business hours. Our team is reachable around the clock for admin and email issues." },
      ],
    },
    process: {
      eyebrow: "How It Works",
      title: "From Quote to Go-Live",
      steps: [
        { title: "License & Tier Assessment", text: "We review your team size, storage needs, and security requirements to recommend the right Workspace tier." },
        { title: "Domain & DNS Setup", text: "MX, SPF, DKIM, and DMARC records configured and verified before any mailbox goes live." },
        { title: "Migration & Go-Live", text: "Historical mail, calendars, and files migrated with a rollback plan in place in case anything needs to pause." },
        { title: "Training & Ongoing Support", text: "Staff training sessions delivered, followed by 24/7 support for admin console and account issues." },
      ],
    },
    cityDirectory: {
      title: "Google Workspace Reseller in India",
      description: "We serve businesses across major Indian cities.",
      items: [
        { text: "Google Workspace Reseller in Bangalore", href: "/google-workspace/google-workspace-reseller-bangalore" },
        { text: "Google Workspace Reseller in Delhi",     href: "/google-workspace/google-workspace-reseller-delhi" },
        { text: "Google Workspace Reseller in Noida",     href: "/google-workspace/google-workspace-reseller-noida" },
        { text: "Google Workspace Reseller in Gurgaon",   href: "/google-workspace/google-workspace-reseller-gurgaon" },
        { text: "Google Workspace Reseller in Mumbai",    href: "/google-workspace/google-workspace-reseller-mumbai" },
      ],
    },
    proofLink: { text: "Read the customer stories", href: "/customers" },
  },

  finalCta: {
    title: "Ready to Switch to Google Workspace?",
    text: "Get a free setup consultation, honest pricing, and a migration plan — from a team that has done this for over 500 businesses.",
    primaryCta: { text: "Get My Free Quote", href: "#contact" },
  },

  related: {
    title: "Explore Google Workspace",
    items: [
      { icon: "fas fa-map-marker-alt", text: "Google Workspace Reseller in Bangalore", href: "/google-workspace/google-workspace-reseller-bangalore" },
      { icon: "fas fa-map-marker-alt", text: "Google Workspace Reseller in Delhi", href: "/google-workspace/google-workspace-reseller-delhi" },
      { icon: "fas fa-map-marker-alt", text: "Google Workspace Reseller in Noida", href: "/google-workspace/google-workspace-reseller-noida" },
      { icon: "fas fa-map-marker-alt", text: "Google Workspace Reseller in Gurgaon", href: "/google-workspace/google-workspace-reseller-gurgaon" },
      { icon: "fas fa-map-marker-alt", text: "Google Workspace Reseller in Mumbai", href: "/google-workspace/google-workspace-reseller-mumbai" },
      { icon: "fas fa-balance-scale", text: "Google Workspace Plan Comparison", href: "/google-workspace-comparison" },
      { icon: "fas fa-rupee-sign", text: "Google Workspace Pricing", href: "/google-workspace-pricing" },
    ],
  },
};
