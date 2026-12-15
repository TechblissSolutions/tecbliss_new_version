/**
 * Content for /google-workspace/google-workspace-reseller-bangalore
 * Source: techbliss_v1/google-workspace/google-workspace-reseller-bangalore.html
 *         + assets/data/landing/google-workspace-reseller-bangalore.json
 * Legacy canonical: https://techbliss.in/google-workspace/google-workspace-reseller-bangalore.html
 * New canonical:    https://techbliss.in/google-workspace/google-workspace-reseller-bangalore
 * Copy preserved verbatim — do NOT edit without comparing to v1 JSON source.
 */
import type { LandingPageData } from "@/types/landing";
import { GWS_PRICING_PLANS } from "@/content/pages/google-workspace";

export const gwResellerBangaloreData: LandingPageData = {
  meta: {
    title: "Google Workspace Reseller in Bangalore | TechBliss",
    description:
      "TechBliss is an authorized Google Workspace reseller serving Bangalore with license procurement, zero-downtime migration, and 24/7 support.",
    canonical: "https://techbliss.in/google-workspace/google-workspace-reseller-bangalore",
    keywords:
      "Google Workspace reseller Bangalore, Google Workspace Bangalore, buy Google Workspace license Bangalore, Google Workspace migration Bangalore, Google Workspace setup Bangalore",
    ogImage: "https://techbliss.in/assets/images/techbliss-og.jpg",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Google Workspace Reseller Services in Bangalore",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: ["Bangalore", "India"],
        description:
          "TechBliss is an authorized Google Workspace reseller serving Bangalore with license procurement, zero-downtime migration, and 24/7 support.",
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://techbliss.in/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Google Workspace Reseller",
            item: "https://techbliss.in/google-workspace-reseller",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Bangalore",
            item: "https://techbliss.in/google-workspace/google-workspace-reseller-bangalore",
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Google Workspace Reseller in Bangalore | Setup, Migration & Support | TechBliss",
        url: "https://techbliss.in/google-workspace/google-workspace-reseller-bangalore",
        description:
          "TechBliss is an authorized Google Workspace reseller serving Bangalore with license procurement, zero-downtime migration, and 24/7 support.",
      },
    ],
  },

  breadcrumbs: [
    { label: "Google Workspace", href: "/google-workspace/" },
    { label: "Google Workspace Reseller in Bangalore" },
  ],
  variant: 'city',

  hero: {
    image: "/gws-hub-poster.jpg",
    imageAlt: "Google Workspace app cluster — Gmail, Drive, Meet, Docs, Sheets",
    eyebrow: "Authorized Google Workspace Reseller in Bangalore",
    titleHtml: "Google Workspace Reseller in Bangalore",
    subheading:
      "Bangalore's tech economy runs from early-stage SaaS startups in Koramangala to enterprise IT teams in Whitefield and electronics manufacturers in Electronic City. TechBliss handles licensing, domain verification, and mailbox migration directly — no ticket queue, one contact throughout.",
    trustBadges: [
      { icon: "fas fa-check-circle", text: "Authorized Reseller" },
      { icon: "fas fa-headset", text: "24/7 Support" },
      { icon: "fas fa-exchange-alt", text: "Zero-Downtime Migration" },
      { icon: "fas fa-graduation-cap", text: "60+ Training Modules" },
    ],
    primaryCta: { text: "Talk to a Reseller Expert", href: "#contact", icon: "fas fa-comments" },
    secondaryCta: { text: "See Workspace Pricing", href: "/google-workspace-pricing", icon: "fas fa-rupee-sign" },
  },

  trustBar: {
    prefix: "Trusted by 500+ businesses across India",
    badges: [
      { label: "Authorized Google Reseller", icon: "fas fa-award" },
      { label: "13+ Years in Cloud", icon: "fas fa-clock" },
      { label: "500+ Clients Migrated", icon: "fas fa-users" },
      { label: "24/7 Support", icon: "fas fa-headset" },
      { label: "Zero-Downtime Migration", icon: "fas fa-shield" },
    ],
  },

  services: {
    layout: 'light' as const,
    eyebrow: "What We Handle",
    title: "Google Workspace Reseller Services We Provide",
    items: [
      {
        icon: "fas fa-shopping-cart",
        title: "License Procurement & Billing",
        text: "Business Starter through Enterprise licenses provisioned under one consolidated invoice, with tier changes handled without re-onboarding your whole domain.",
      },
      {
        icon: "fas fa-exchange-alt",
        title: "Email & Data Migration",
        text: "Mailboxes, shared drives, and calendars migrated from your current provider, with mail flow validated before your team's next working day.",
      },
      {
        icon: "fas fa-user-shield",
        title: "Admin Console Configuration",
        text: "Two-factor enforcement, device management, and organizational units set up so IT has real control from day one.",
      },
      {
        icon: "fas fa-chalkboard-teacher",
        title: "Staff Training (60+ Modules)",
        text: "Hands-on sessions covering Gmail filters, Drive governance, Sheets automation, and Meet — 60+ modules so staff actually use the tools they're paying for.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Technical Support",
        text: "Locked accounts, bounced mail, or admin console errors get a response around the clock — the same team that set up your domain handles support.",
      },
      {
        icon: "fas fa-sync-alt",
        title: "Renewal & License Audits",
        text: "Annual reviews to right-size your license count and tier as headcount and storage needs change, avoiding overpaying for unused seats.",
      },
    ],
  },

  pricing: {
    eyebrow: "Plans & Pricing",
    title: "Google Workspace Plans Available Through Your Reseller",
    text: "Every plan below is provisioned, migrated, and supported by your Google Workspace reseller at TechBliss — pick the tier that matches your team size and storage needs today; upgrading later doesn't require re-onboarding your domain.",
    plans: GWS_PRICING_PLANS,
  },

  whyChoose: {
    eyebrow: "Why Choose Us",
    title: "Why Businesses Choose TechBliss as Their Google Workspace Reseller",
    text: "We've run rollouts for startups moving off free Gmail and for enterprises migrating hundreds of mailboxes. After go-live, we handle tier changes, annual audits, and admin console issues — the account doesn't close when the migration does.",
    cta: { text: "Start Your Migration", href: "#contact" },
    items: [
      {
        icon: "fas fa-certificate",
        title: "Authorized Reseller Status",
        text: "Licenses provisioned directly through Google's partner program, not through a third-party markup layer.",
      },
      {
        icon: "fas fa-clock",
        title: "24/7 Unlimited Support",
        text: "A Sunday-night admin console issue gets a Sunday-night response from our team.",
      },
      {
        icon: "fas fa-graduation-cap",
        title: "Structured Training Program",
        text: "60+ modules covering Gmail, Drive, Sheets, and Meet — structured by role so finance, ops, and admin staff each train on what they'll use.",
      },
      {
        icon: "fas fa-shield-alt",
        title: "Security-First Configuration",
        text: "Two-factor authentication, Vault e-discovery, and device policy enforced from the first day of rollout.",
      },
      {
        icon: "fas fa-map-marker-alt",
        title: "Based in East Delhi, Active Across Bangalore",
        text: "Based in East Delhi with dedicated remote-first support for Bangalore clients across Koramangala, Whitefield, and Electronic City — your account has a named contact, not a shared inbox.",
      },
      {
        icon: "fas fa-comments",
        title: "One Point of Contact",
        text: "One person who knows your domain history, your admin console setup, and your prior tickets — reachable by name.",
      },
    ],
  },

  process: {
    eyebrow: "How We Work",
    title: "Our Google Workspace Reseller Onboarding Process",
    steps: [
      {
        title: "License & Tier Assessment",
        text: "We review your team size, storage needs, and security requirements to recommend the right Workspace tier.",
      },
      {
        title: "Domain & DNS Setup",
        text: "MX, SPF, DKIM, and DMARC records configured and verified before any mailbox goes live.",
      },
      {
        title: "Migration & Go-Live",
        text: "Historical mail, calendars, and files migrated with a rollback plan in place in case anything needs to pause.",
      },
      {
        title: "Training & Ongoing Support",
        text: "Staff training sessions delivered, followed by 24/7 support for admin console and account issues.",
      },
    ],
  },

  testimonials: {
    eyebrow: "Client Feedback",
    title: "What Bangalore Clients Say About Our Google Workspace Reseller Support",
    items: [
      {
        quote:
          "Our Koramangala startup was on personal Gmail accounts until Series A due diligence flagged it. TechBliss got us onto Workspace and looking properly incorporated within days.",
        name: "Ankit Verma",
        role: "Co-founder, SaaS Startup, Koramangala",
      },
      {
        quote:
          "Whitefield IT services teams need admin console controls that scale across client projects. The organizational unit structure TechBliss set up made that manageable.",
        name: "Divya Nair",
        role: "IT Manager, IT Services Firm, Whitefield",
      },
      {
        quote:
          "As an Electronic City manufacturer, our shop-floor and office staff needed different access levels. The rollout handled that distinction cleanly.",
        name: "Suresh Reddy",
        role: "Plant Operations Head, Electronics Manufacturer, Electronic City",
      },
    ],
  },

  faqs: {
    title: "Frequently Asked Questions — Google Workspace Reseller — Bangalore",
    items: [
      {
        question: "What does a Google Workspace reseller do differently than buying directly from Google?",
        answer:
          "A Google Workspace reseller handles license provisioning, DNS and domain setup, mailbox migration, and ongoing admin console support, so your team isn't left configuring SPF and DKIM records alone or waiting in Google's general support queue.",
      },
      {
        question: "Is TechBliss an authorized Google Workspace reseller?",
        answer:
          "Yes. TechBliss Solutions is a trusted Google partner authorized to provision, license, and support Google Workspace accounts for businesses across India.",
      },
      {
        question: "Can you migrate our existing email to Google Workspace without downtime?",
        answer:
          "Yes. We migrate historical mail, calendars, and contacts from providers like Outlook, Zoho, or on-premise Exchange, and validate mail flow before your team's next working day.",
      },
      {
        question: "How is Google Workspace pricing structured for resellers?",
        answer:
          "Pricing scales by tier — Business Starter, Standard, Business Plus, and Enterprise — based on storage, security features, and Meet participant limits. As your reseller, we help size the right tier instead of over-provisioning.",
      },
      {
        question: "Do you provide training after the Google Workspace setup is complete?",
        answer:
          "Yes, every rollout includes structured training across more than 60 modules covering Gmail, Drive, Sheets, and Meet, so licenses get used productively rather than sitting idle.",
      },
      {
        question: "What happens if we need to change our Google Workspace license tier later?",
        answer:
          "As your reseller, we handle tier upgrades or downgrades directly, adjusting billing and storage without requiring you to re-onboard your entire domain.",
      },
      {
        question: "Do you support businesses outside Delhi NCR?",
        answer:
          "Yes, while we're based in East Delhi, our Google Workspace reseller support is remote-first and available to businesses in Bangalore and anywhere in India.",
      },
      {
        question: "How long does a typical Google Workspace migration take?",
        answer:
          "Most small to mid-sized migrations complete within a few days to a week, depending on mailbox count and data volume, with a rollback plan kept in place until mail flow is fully validated.",
      },
      {
        question: "Is technical support included after the sale?",
        answer:
          "Yes. Admin console issues, account lockouts, and mail delivery problems all stay in scope after go-live — the support relationship doesn't end when the migration does.",
      },
      {
        question: "Do you offer in-person Google Workspace setup visits in Bangalore?",
        answer:
          "Yes, for Bangalore clients across Koramangala, Whitefield, and Electronic City, we can schedule in-person onboarding and admin console walkthroughs in addition to remote support.",
      },
      {
        question: "Do you work with early-stage startups that are still on free Gmail accounts?",
        answer:
          "Yes, moving off free Gmail onto a properly licensed Workspace domain is one of our most common Bangalore engagements, especially ahead of fundraising due diligence or enterprise sales deals that require a verified company domain.",
      },
    ],
  },

  localCity: {
    cityName: "Bangalore",
    headline: "Serving Bangalore Businesses Since 2016",
    subtext:
      "We've handled Google Workspace rollouts for Bangalore businesses since 2016 — licensing, migration, admin console setup, and ongoing support. One number to call when something needs fixing.",
    coverageAreas: [
      "Koramangala", "Whitefield", "Electronic City", "Indiranagar",
      "HSR Layout", "Jayanagar", "Marathahalli", "Bellandur",
    ],
    stats: [
      { value: "150+", label: "Bangalore clients" },
      { value: "4.9★", label: "Google rating" },
      { value: "< 2 hrs", label: "Response time" },
      { value: "Free", label: "Migration audit" },
    ],
    cta: { text: "Talk to Bangalore Team", href: "#contact" },
  },

  midCta: {
    title: "Need Google Workspace for Your Bangalore Team?",
    text: "Get licensed, migrated, and onboarded in 24–48 hours.",
    cta: { text: "Get a Free Quote", href: "#contact" },
  },

  finalCta: {
    title: "Ready to Switch to a Google Workspace Reseller in Bangalore?",
    text: "Get a free license and migration assessment from a Google Workspace reseller that answers the phone. We'll scope the tier, DNS changes, and migration timeline before you commit to anything.",
    primaryCta: { text: "Book a Free Assessment", href: "#contact", icon: "fas fa-calendar-check" },
    secondaryCta: { text: "Compare Workspace Pricing", href: "/google-workspace-pricing" },
  },

  related: {
    title: "Explore Google Workspace Reseller in Other Cities",
    items: [
      { icon: "fas fa-store", text: "Google Workspace Reseller (All India)", href: "/google-workspace-reseller" },
      { icon: "fas fa-balance-scale", text: "Google Workspace Plan Comparison", href: "/google-workspace-comparison" },
      { icon: "fas fa-rupee-sign", text: "Google Workspace Pricing", href: "/google-workspace-pricing" },
      { icon: "fas fa-map-marker-alt", text: "Google Workspace Reseller in Noida", href: "/google-workspace/google-workspace-reseller-noida" },
      { icon: "fas fa-map-marker-alt", text: "Google Workspace Reseller in Gurgaon", href: "/google-workspace/google-workspace-reseller-gurgaon" },
      { icon: "fas fa-map-marker-alt", text: "Google Workspace Reseller in East Delhi", href: "/google-workspace/google-workspace-reseller-east-delhi" },
      { icon: "fas fa-map-marker-alt", text: "Google Workspace Reseller in Delhi", href: "/google-workspace/google-workspace-reseller-delhi" },
      { icon: "fas fa-map-marker-alt", text: "Google Workspace Reseller in Mumbai", href: "/google-workspace/google-workspace-reseller-mumbai" },
    ],
  },
};
