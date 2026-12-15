/**
 * Content for /google-workspace/google-workspace-reseller-muzaffarnagar
 * Source: techbliss_v1/google-workspace/google-workspace-reseller-muzaffarnagar.html
 * Legacy canonical: https://techbliss.in/google-workspace/google-workspace-reseller-muzaffarnagar.html
 * New canonical:    https://techbliss.in/google-workspace/google-workspace-reseller-muzaffarnagar
 * Copy preserved verbatim — do NOT edit without comparing to v1.
 */
import type { LandingPageData } from "@/types/landing";
import { GWS_PRICING_PLANS } from "@/content/pages/google-workspace";

export const googleWorkspaceResellerMuzaffarnagarData: LandingPageData = {
  meta: {
    title: "Google Workspace Reseller in Muzaffarnagar | TechBliss",
    description: "TechBliss is an authorized Google Workspace reseller serving Muzaffarnagar, Uttar Pradesh with license procurement, migration, and 24/7 support.",
    canonical: "https://techbliss.in/google-workspace/google-workspace-reseller-muzaffarnagar",
    keywords: "Google Workspace reseller Muzaffarnagar, Google Workspace Muzaffarnagar, buy Google Workspace license Muzaffarnagar, Google Workspace migration Muzaffarnagar",
    ogImage: "https://techbliss.in/assets/images/techbliss-og.jpg",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Google Workspace Reseller in Muzaffarnagar | Setup, Migration & Support | TechBliss",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "TechBliss is an authorized Google Workspace reseller serving Muzaffarnagar, Uttar Pradesh with license procurement, migration, and 24/7 support.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Google Workspace Reseller in Muzaffarnagar | Setup, Migration & Support | TechBliss",
        url: "https://techbliss.in/google-workspace/google-workspace-reseller-muzaffarnagar",
        description: "TechBliss is an authorized Google Workspace reseller serving Muzaffarnagar, Uttar Pradesh with license procurement, migration, and 24/7 support.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What does a Google Workspace reseller do differently than buying directly from Google?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A Google Workspace reseller handles license provisioning, DNS and domain setup, mailbox migration, and ongoing admin console support, so your team isn't left configuring SPF and DKIM records alone or waiting in Google's general support queue.",
            },
          },
          {
            "@type": "Question",
            name: "Is TechBliss an authorized Google Workspace reseller?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. TechBliss Solutions is a trusted Google partner authorized to provision, license, and support Google Workspace accounts for businesses across India.",
            },
          },
          {
            "@type": "Question",
            name: "Can you migrate our existing email to Google Workspace without downtime?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We migrate historical mail, calendars, and contacts from providers like Outlook, Zoho, or on-premise Exchange, and validate mail flow before your team's next working day, keeping downtime to a minimum.",
            },
          },
          {
            "@type": "Question",
            name: "How is Google Workspace pricing structured for resellers?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Pricing scales by tier — Business Starter, Standard, Business Plus, and Enterprise — based on storage, security features, and Meet participant limits. As your reseller, we help size the right tier instead of over-provisioning.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide training after the Google Workspace setup is complete?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, every rollout includes structured training across more than 60 modules covering Gmail, Drive, Sheets, and Meet, so licenses get used productively rather than sitting idle.",
            },
          },
          {
            "@type": "Question",
            name: "What happens if we need to change our Google Workspace license tier later?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "As your reseller, we handle tier upgrades or downgrades directly, adjusting billing and storage without requiring you to re-onboard your entire domain.",
            },
          },
          {
            "@type": "Question",
            name: "Do you support businesses in Muzaffarnagar if TechBliss is based in Delhi?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, our Google Workspace reseller support is remote-first and available to businesses in Muzaffarnagar and anywhere in Uttar Pradesh, with the same response times as our Delhi NCR clients get.",
            },
          },
          {
            "@type": "Question",
            name: "How long does a typical Google Workspace migration take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most small to mid-sized migrations complete within a few days to a week, depending on mailbox count and data volume, with a rollback plan kept in place until mail flow is fully validated.",
            },
          },
          {
            "@type": "Question",
            name: "Is technical support included after the sale?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, our Google Workspace reseller service includes 24/7 support for admin console issues, account lockouts, and mail delivery problems, not just support during the initial setup window.",
            },
          },
          {
            "@type": "Question",
            name: "Can you set up Google Workspace remotely for a business in Muzaffarnagar without an office visit?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, our full setup and migration process is designed to be handled remotely — domain verification, DNS configuration, migration, and training are all done over call and screen-share, with no on-site visit required.",
            },
          },
          {
            "@type": "Question",
            name: "Can you support small businesses that don’t have an in-house IT person?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, most of our clients in Uttar Pradesh don't have a dedicated IT team — we handle the technical setup end-to-end and train non-technical staff to use Gmail, Drive, and Meet confidently.",
            },
          },
        ],
      },
    ],
  },

  breadcrumbs: [
    {
      label: "Google Workspace Reseller",
      href: "/google-workspace-reseller",
    },
    {
      label: "Muzaffarnagar",
    },
  ],
  variant: 'city',

  pricing: {
    eyebrow: "Plans & Pricing",
    title: "Google Workspace Plans Available Through Your Reseller",
    plans: GWS_PRICING_PLANS,
  },

  hero: {
    bgImage: "/assets/img/gallery/gws-banner.png",
    badgeIcon: "fab fa-google",
    eyebrow: "Authorized Google Workspace Reseller in Muzaffarnagar",
    titleHtml: "Google Workspace <span class=\"landing-accent-text\">Reseller</span> in Muzaffarnagar",
    subheading: "Muzaffarnagar is a growing business hub in Uttar Pradesh, with a local economy shaped in part by sugar milling and trading alongside a wider mix of trading and service businesses. TechBliss Solutions works with Muzaffarnagar businesses to get Google Workspace licensing, domain verification, and mailbox migration handled remotely, without the back-and-forth of a generic reseller ticket queue.",
    trustBadges: [
      {
        icon: "fas fa-check-circle",
        text: "Authorized Reseller",
      },
      {
        icon: "fas fa-headset",
        text: "24/7 Support",
      },
      {
        icon: "fas fa-exchange-alt",
        text: "Zero-Downtime Migration",
      },
      {
        icon: "fas fa-graduation-cap",
        text: "60+ Training Modules",
      },
    ],
    primaryCta: {
      text: "Talk to a Reseller Expert",
      href: "#contact",
      icon: "fas fa-comments",
    },
    secondaryCta: {
      text: "See Workspace Pricing",
      href: "/google-workspace-pricing",
      icon: "fas fa-rupee-sign",
    },
    stats: [
      {
        value: "13+",
        label: "Years Supporting Cloud Migrations",
      },
      {
        value: "24/7",
        label: "Admin Console Support",
      },
      {
        value: "60+",
        label: "Training Modules Delivered",
      },
      {
        value: "Muzaffarnagar",
        label: "Muzaffarnagar Coverage",
      },
    ],
  },

  intro: {
    eyebrow: "Why Buy Through a Reseller",
    title: "What a Google Workspace Reseller Does for Muzaffarnagar Businesses",
    text: "Muzaffarnagar is a growing business hub in Uttar Pradesh, with a local economy shaped in part by sugar milling and trading alongside a wider mix of trading and service businesses. TechBliss Solutions works with Muzaffarnagar businesses to get Google Workspace licensing, domain verification, and mailbox migration handled remotely, without the back-and-forth of a generic reseller ticket queue. Working with a reseller who understands your state's business mix means license tiers, training, and support are matched to how your team actually operates, not a one-size-fits-all rollout.",
    cards: [
      {
        icon: "fas fa-cogs",
        title: "Correct Setup the First Time",
        text: "MX records, SPF, DKIM, and DMARC configured correctly before go-live, so mail actually lands in inboxes instead of spam folders from day one.",
      },
      {
        icon: "fas fa-layer-group",
        title: "The Right License Tier",
        text: "We size Business Starter, Standard, Business Plus, or Enterprise against your actual storage and security needs, not the tier Google's checkout page nudges you toward.",
      },
      {
        icon: "fas fa-life-ring",
        title: "A Human to Call",
        text: "When Google's own support queue feels endless, our team already knows your domain, your admin console history, and your prior tickets.",
      },
      {
        icon: "fas fa-route",
        title: "Migration Without the Chaos",
        text: "Historical mail, calendars, and contacts moved from Outlook, Zoho, or on-premise Exchange with a rollback plan in place before anything switches over.",
      },
    ],
  },

  services: {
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
        text: "Mailboxes, shared drives, and calendars migrated from your current provider with minimal disruption to daily operations.",
      },
      {
        icon: "fas fa-user-shield",
        title: "Admin Console Configuration",
        text: "Two-factor enforcement, device management, and organizational units set up so IT has real control from day one.",
      },
      {
        icon: "fas fa-chalkboard-teacher",
        title: "Staff Training (60+ Modules)",
        text: "Hands-on sessions covering Gmail filters, Drive governance, Sheets automation, and Meet, so licenses get used, not ignored.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Technical Support",
        text: "Locked accounts, bounced mail, or admin console errors get a response around the clock, not just during business hours.",
      },
      {
        icon: "fas fa-sync-alt",
        title: "Renewal & License Audits",
        text: "Annual reviews to right-size your license count and tier as headcount and storage needs change, avoiding overpaying for unused seats.",
      },
    ],
  },

  achievements: {
    eyebrow: "Track Record",
    title: "What Our Google Workspace Reseller Clients Have Achieved",
    items: [
      {
        value: "500+",
        label: "Mailboxes Migrated",
      },
      {
        value: "24hr",
        label: "Average Migration Turnaround",
      },
      {
        value: "40%",
        label: "Fewer Support Tickets Post-Onboarding",
      },
      {
        value: "100%",
        label: "Domains Kept Live During Cutover",
      },
    ],
  },

  tools: {
    eyebrow: "What's Included",
    title: "Google Workspace Apps You Get Through Your Reseller",
    items: [
      {
        icon: "fas fa-envelope",
        text: "Gmail",
      },
      {
        icon: "fas fa-hdd",
        text: "Drive",
      },
      {
        icon: "fas fa-file-alt",
        text: "Docs",
      },
      {
        icon: "fas fa-table",
        text: "Sheets",
      },
      {
        icon: "fas fa-video",
        text: "Meet",
      },
      {
        icon: "fas fa-calendar-alt",
        text: "Calendar",
      },
      {
        icon: "fas fa-shield-alt",
        text: "Vault",
      },
      {
        icon: "fas fa-users-cog",
        text: "Admin Console",
      },
    ],
  },

  whyChoose: {
    eyebrow: "Why Choose Us",
    title: "Why Businesses Choose TechBliss as Their Google Workspace Reseller",
    text: "As a Google Workspace reseller, we've supported rollouts for startups moving off free Gmail accounts and for established businesses migrating dozens of mailboxes at once. What stays consistent across both is that we treat licensing as an ongoing relationship, not a one-time sale.",
    cta: {
      text: "Start Your Migration",
      href: "#contact",
    },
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
        text: "Over 60 modules covering the tools your team actually uses daily, not a one-hour generic walkthrough.",
      },
      {
        icon: "fas fa-shield-alt",
        title: "Security-First Configuration",
        text: "Two-factor authentication, Vault e-discovery, and device policy enforced from the first day of rollout.",
      },
      {
        icon: "fas fa-map-marker-alt",
        title: "Remote-First Support Across Uttar Pradesh",
        text: "Based in East Delhi with dedicated remote-first support for Muzaffarnagar and businesses across Uttar Pradesh, not just an offshore ticket queue.",
      },
      {
        icon: "fas fa-comments",
        title: "One Point of Contact",
        text: "A dedicated account contact who already knows your domain history instead of a rotating support queue.",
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

  industries: {
    eyebrow: "Who We Serve",
    title: "Industries We Support as Your Muzaffarnagar Google Workspace Reseller",
    items: [
      {
        icon: "fas fa-warehouse",
        text: "Manufacturing Units",
      },
      {
        icon: "fas fa-industry",
        text: "Sugar milling & Trading Businesses",
      },
      {
        icon: "fas fa-store",
        text: "Trading & Distribution Firms",
      },
      {
        icon: "fas fa-briefcase",
        text: "Professional Services Firms",
      },
      {
        icon: "fas fa-graduation-cap",
        text: "Coaching & Ed-Tech Centers",
      },
      {
        icon: "fas fa-home",
        text: "Real Estate Agencies",
      },
      {
        icon: "fas fa-hospital",
        text: "Healthcare Clinics",
      },
      {
        icon: "fas fa-building",
        text: "Local Corporate Offices",
      },
    ],
  },

  testimonials: {
    eyebrow: "Client Feedback",
    title: "What Muzaffarnagar Clients Say About Our Google Workspace Reseller Support",
    items: [
      {
        quote: "Our office was still on personal Gmail accounts before we called TechBliss. They sized the right tier for our team and migrated us over a weekend.",
        name: "Vikram Saxena",
        role: "Owner, Trading Firm, Muzaffarnagar",
      },
      {
        quote: "Working in the local sugar milling trade in Muzaffarnagar, we needed simple, reliable email our staff could actually use without training headaches. Setup and training covered exactly that.",
        name: "Kavita Rastogi",
        role: "Manager, Local Business, Muzaffarnagar",
      },
      {
        quote: "TechBliss handled our domain setup and mailbox migration remotely without any disruption to our daily work.",
        name: "Manoj Dubey",
        role: "Director, Professional Services, Muzaffarnagar",
      },
    ],
  },

  faqs: {
    title: "Frequently Asked Questions — Google Workspace Reseller — Muzaffarnagar",
    items: [
      {
        question: "What does a Google Workspace reseller do differently than buying directly from Google?",
        answer: "A Google Workspace reseller handles license provisioning, DNS and domain setup, mailbox migration, and ongoing admin console support, so your team isn't left configuring SPF and DKIM records alone or waiting in Google's general support queue.",
      },
      {
        question: "Is TechBliss an authorized Google Workspace reseller?",
        answer: "Yes. TechBliss Solutions is a trusted Google partner authorized to provision, license, and support Google Workspace accounts for businesses across India.",
      },
      {
        question: "Can you migrate our existing email to Google Workspace without downtime?",
        answer: "Yes. We migrate historical mail, calendars, and contacts from providers like Outlook, Zoho, or on-premise Exchange, and validate mail flow before your team's next working day, keeping downtime to a minimum.",
      },
      {
        question: "How is Google Workspace pricing structured for resellers?",
        answer: "Pricing scales by tier — Business Starter, Standard, Business Plus, and Enterprise — based on storage, security features, and Meet participant limits. As your reseller, we help size the right tier instead of over-provisioning.",
      },
      {
        question: "Do you provide training after the Google Workspace setup is complete?",
        answer: "Yes, every rollout includes structured training across more than 60 modules covering Gmail, Drive, Sheets, and Meet, so licenses get used productively rather than sitting idle.",
      },
      {
        question: "What happens if we need to change our Google Workspace license tier later?",
        answer: "As your reseller, we handle tier upgrades or downgrades directly, adjusting billing and storage without requiring you to re-onboard your entire domain.",
      },
      {
        question: "Do you support businesses in Muzaffarnagar if TechBliss is based in Delhi?",
        answer: "Yes, our Google Workspace reseller support is remote-first and available to businesses in Muzaffarnagar and anywhere in Uttar Pradesh, with the same response times as our Delhi NCR clients get.",
      },
      {
        question: "How long does a typical Google Workspace migration take?",
        answer: "Most small to mid-sized migrations complete within a few days to a week, depending on mailbox count and data volume, with a rollback plan kept in place until mail flow is fully validated.",
      },
      {
        question: "Is technical support included after the sale?",
        answer: "Yes, our Google Workspace reseller service includes 24/7 support for admin console issues, account lockouts, and mail delivery problems, not just support during the initial setup window.",
      },
      {
        question: "Can you set up Google Workspace remotely for a business in Muzaffarnagar without an office visit?",
        answer: "Yes, our full setup and migration process is designed to be handled remotely — domain verification, DNS configuration, migration, and training are all done over call and screen-share, with no on-site visit required.",
      },
      {
        question: "Can you support small businesses that don’t have an in-house IT person?",
        answer: "Yes, most of our clients in Uttar Pradesh don't have a dedicated IT team — we handle the technical setup end-to-end and train non-technical staff to use Gmail, Drive, and Meet confidently.",
      },
    ],
  },

  related: {
    title: "Explore Google Workspace Reseller in Other Cities",
    items: [
      {
        icon: "fas fa-store",
        text: "Google Workspace Reseller (All India)",
        href: "/google-workspace-reseller",
      },
      {
        icon: "fas fa-balance-scale",
        text: "Google Workspace Plan Comparison",
        href: "/google-workspace-comparison",
      },
      {
        icon: "fas fa-rupee-sign",
        text: "Google Workspace Pricing",
        href: "/google-workspace-pricing",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Noida",
        href: "/google-workspace-reseller-noida",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Delhi",
        href: "/google-workspace-reseller-delhi",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Mumbai",
        href: "/google-workspace-reseller-mumbai",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Agra",
        href: "/google-workspace-reseller-agra",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Aligarh",
        href: "/google-workspace-reseller-aligarh",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Allahabad",
        href: "/google-workspace-reseller-allahabad",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Amroha",
        href: "/google-workspace-reseller-amroha",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Bareilly",
        href: "/google-workspace-reseller-bareilly",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Bulandshahr",
        href: "/google-workspace-reseller-bulandshahr",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Etawah",
        href: "/google-workspace-reseller-etawah",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Farrukhabad",
        href: "/google-workspace-reseller-farrukhabad",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Fatehpur",
        href: "/google-workspace-reseller-fatehpur",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Firozabad",
        href: "/google-workspace-reseller-firozabad",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Gorakhpur",
        href: "/google-workspace-reseller-gorakhpur",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Hapur",
        href: "/google-workspace-reseller-hapur",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Jaunpur",
        href: "/google-workspace-reseller-jaunpur",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Jhansi",
        href: "/google-workspace-reseller-jhansi",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Kanpur",
        href: "/google-workspace-reseller-kanpur",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Khora",
        href: "/google-workspace-reseller-khora",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Loni",
        href: "/google-workspace-reseller-loni",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Lucknow",
        href: "/google-workspace-reseller-lucknow",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Mau",
        href: "/google-workspace-reseller-mau",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Meerut",
        href: "/google-workspace-reseller-meerut",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Mirzapur",
        href: "/google-workspace-reseller-mirzapur",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Orai",
        href: "/google-workspace-reseller-orai",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Rae Bareli",
        href: "/google-workspace-reseller-rae-bareli",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Rampur",
        href: "/google-workspace-reseller-rampur",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Saharanpur",
        href: "/google-workspace-reseller-saharanpur",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Sambhal",
        href: "/google-workspace-reseller-sambhal",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Shahjahanpur",
        href: "/google-workspace-reseller-shahjahanpur",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Unnao",
        href: "/google-workspace-reseller-unnao",
      },
      {
        icon: "fas fa-map-marker-alt",
        text: "Google Workspace Reseller in Varanasi",
        href: "/google-workspace-reseller-varanasi",
      },
    ],
  },

  finalCta: {
    title: "Ready to Switch to a Google Workspace Reseller in Muzaffarnagar?",
    text: "Get a free license and migration assessment from a Google Workspace reseller that answers the phone — no obligation, just a clear plan.",
    primaryCta: {
      text: "Book a Free Assessment",
      href: "#contact",
      icon: "fas fa-calendar-check",
    },
  },
};
