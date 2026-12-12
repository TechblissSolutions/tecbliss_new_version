/**
 * Content for /google-workspace (hub page)
 * Source: techbliss_v1/google-workspace.html + assets/data/services/google-workspace.json
 * Legacy canonical: https://techbliss.in/google-workspace.html
 * New canonical:    https://techbliss.in/google-workspace
 * SEO baseline preserved verbatim — do NOT edit copy without comparing to v1.
 */
import type { LandingPageData } from "@/types/landing";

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

  serviceHub: {
    h1: "Google Workspace Services | Setup & Support | TechBliss",
    image: "/gws-hub-poster.jpg",
    imageAlt: "Google Workspace app cluster — Gmail, Drive, Meet, Docs, Sheets",
    overview:
      "Gmail, Docs, Sheets, and Meet are already how most teams work day to day — the hard part of Google Workspace isn't the tools, it's the switch. We handle the migration from your current provider, whether that's Outlook, Zoho, or an on-premise Exchange server: moving mailboxes and calendars, setting up the domain's MX, SPF, and DKIM records correctly the first time, and configuring the admin console so your IT contact isn't fielding password-reset tickets the week after go-live. Once the mail is flowing, we set up shared drives with proper storage governance so files stay with the team instead of disappearing when someone leaves.",
    additionalInfo:
      "Licenses are the easy part — getting a sales team to actually use a shared Drive folder instead of emailing attachments back and forth is the harder one. Every rollout we run includes hands-on training across more than 60 modules, from Gmail filters to approval workflows in Sheets, and support doesn't stop at go-live: if an admin console setting looks wrong late on a Friday, someone on our side is reachable to fix it. We're based in East Delhi and set up and support Google Workspace for businesses across Delhi NCR, Ghaziabad, and Noida.",
    lastUpdated: "16 July 2026",
    comparisonTable: {
      headers: ["Plan", "Storage per user", "Google Meet", "Best for"],
      rows: [
        ["Business Starter", "30 GB", "Up to 100 participants", "Solo founders and small teams just starting out"],
        ["Business Standard", "2 TB", "Up to 150 participants, recording included", "Growing teams that have outgrown basic storage"],
        ["Business Plus", "5 TB", "Up to 500 participants, recording and attendance tracking", "Teams that need enhanced security and eDiscovery"],
        ["Enterprise", "As much as needed", "Up to 1,000 participants, noise cancellation", "Larger organizations needing advanced security, DLP, and admin controls"],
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
    benefitsWithProduct: [
      {
        icon: "assets/img/icon/service_feature_1.svg",
        title: "Flexible Solutions",
        text: "From a five-person startup to a 500-seat enterprise, we scope the exact mix of storage, admin controls, and Meet licenses your team actually needs — nothing bundled in that you'll never use.",
      },
      {
        icon: "assets/img/icon/service_feature_2.svg",
        title: "24/7 Unlimited Support",
        text: "A locked admin console or a bounced client email doesn't wait for business hours. Our team is reachable around the clock, so a Sunday-night issue gets a Sunday-night fix.",
      },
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
