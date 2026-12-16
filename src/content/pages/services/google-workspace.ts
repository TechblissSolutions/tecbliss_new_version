/**
 * Service hub content for /google-workspace
 * Source: techbliss_v1/assets/data/services/google-workspace.json
 * Legacy canonical: https://techbliss.in/google-workspace.html
 * New canonical:    https://techbliss.in/google-workspace
 */
import type { LandingPageData } from "@/types/landing";

export const googleWorkspaceData: LandingPageData = {
  meta: {
    title: "Google Workspace Services | Setup & Support | TechBliss",
    description: "TechBliss offers Google Workspace setup, migration, training & support — Gmail, Drive, Meet, Calendar and 60+ training modules.",
    canonical: "https://techbliss.in/google-workspace",
    keywords: "Google Workspace, G Suite, Gmail for Business, Drive, Docs, Sheets, Google Workspace Setup, Google Workspace Training, TechBliss Solutions, Corporate Email, Cloud Collaboration",
    ogImage: "/assets/img/gallery/google-workspace-solutions.jpg",
    ogTitle: "Google Workspace Services | Setup & Support | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Google Workspace Services | Setup & Support | TechBliss",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "TechBliss offers Google Workspace setup, migration, training & support — Gmail, Drive, Meet, Calendar and 60+ training modules.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Google Workspace Services | Setup & Support | TechBliss",
        url: "https://techbliss.in/google-workspace",
        description: "TechBliss offers Google Workspace setup, migration, training & support — Gmail, Drive, Meet, Calendar and 60+ training modules.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How can Google Workspace benefit my business?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Google Workspace replaces the need for a separate email server, file-storage subscription, and video-conferencing tool with one platform — most businesses moving from a patchwork of separate services consolidate down to a single monthly subscription per user.",
            },
          },
          {
            "@type": "Question",
            name: "Can you migrate our existing emails to Google Workspace?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — we migrate historical email, calendar events, and contacts from your current provider, and validate mail flow before your team's next working day.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide technical support for Google Workspace?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, our team is reachable by phone and email for setup issues, admin console questions, and account problems after go-live.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Google Workspace",
      href: "/google-workspace",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "Gmail, Docs, Sheets, and Meet are already how most teams work day to day — the hard part of Google Workspace isn't the tools, it's the switch. We handle the migration from your current provider, whether that's Outlook, Zoho, or an on-premise Exchange server: moving mailboxes and calendars, setting up the domain's MX, SPF, and DKIM records correctly the first time, and configuring the admin console so your IT contact isn't fielding password-reset tickets the week after go-live. Once the mail is flowing, we set up shared drives with proper storage governance so files stay with the team instead of disappearing when someone leaves.",
    "additionalInfo": "Licenses are the easy part — getting a sales team to actually use a shared Drive folder instead of emailing attachments back and forth is the harder one. Every rollout we run includes hands-on training across more than 60 modules, from Gmail filters to approval workflows in Sheets, and support doesn't stop at go-live: if an admin console setting looks wrong late on a Friday, someone on our side is reachable to fix it. We're based in East Delhi and set up and support Google Workspace for businesses across Delhi NCR, Ghaziabad, and Noida.",
    "keyFeatures": [
      "Domain Email Migration from Outlook, Zoho, or On-Premise Exchange",
      "Shared Drive Setup & Storage Governance",
      "Admin Console Configuration & Two-Factor Enforcement",
      "60+ Module Google Workspace Training Program",
      "Post-Migration & Ongoing Support"
    ],
    "comparisonTable": {
      "headers": [
        "Plan",
        "Storage per user",
        "Google Meet",
        "Best for"
      ],
      "rows": [
        [
          "Business Starter",
          "30 GB",
          "Up to 100 participants",
          "Solo founders and small teams just starting out"
        ],
        [
          "Business Standard",
          "2 TB",
          "Up to 150 participants, recording included",
          "Growing teams that have outgrown basic storage"
        ],
        [
          "Business Plus",
          "5 TB",
          "Up to 500 participants, recording and attendance tracking",
          "Teams that need enhanced security and eDiscovery"
        ],
        [
          "Enterprise",
          "As much as needed",
          "Up to 1,000 participants, noise cancellation",
          "Larger organizations needing advanced security, DLP, and admin controls"
        ]
      ]
    }
  },
  hero: {
    image: "/assets/img/gallery/google-workspace-solutions.jpg",
    imageAlt: "Google Workspace - TechBliss",
    eyebrow: "Google Workspace by TechBliss",
    titleHtml: "Google Workspace",
    subheading: "TechBliss offers Google Workspace setup, migration, training & support — Gmail, Drive, Meet, Calendar and 60+ training modules.",
    trustBadges: [
      {
        icon: "fas fa-check-circle",
        text: "Certified Experts",
      },
      {
        icon: "fas fa-headset",
        text: "24/7 Support",
      },
      {
        icon: "fas fa-shield-alt",
        text: "Secure & Compliant",
      },
      {
        icon: "fas fa-bolt",
        text: "Fast Deployment",
      },
    ],
    primaryCta: {
      text: "Get a Free Consultation",
      href: "#contact",
      icon: "fas fa-comments",
    },
    secondaryCta: {
      text: "View All Services",
      href: "/services",
      icon: "fas fa-th",
    },
  },
  trustBar: {
    prefix: "Trusted by 500+ businesses across India",
    badges: [
      {
        label: "Certified Partner",
        icon: "fas fa-award",
      },
      {
        label: "13+ Years Experience",
        icon: "fas fa-clock",
      },
      {
        label: "500+ Clients Served",
        icon: "fas fa-users",
      },
      {
        label: "24/7 Support",
        icon: "fas fa-headset",
      },
      {
        label: "Pan-India Coverage",
        icon: "fas fa-map-marker-alt",
      },
    ],
  },
  services: {
    eyebrow: "What We Provide",
    title: "Google Workspace Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Flexible Solutions",
        text: "From a five-person startup to a 500-seat enterprise, we scope the exact mix of storage, admin controls, and Meet licenses your team actually needs — nothing bundled in that you'll never use.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Unlimited Support",
        text: "A locked admin console or a bounced client email doesn't wait for business hours. Our team is reachable around the clock, so a Sunday-night issue gets a Sunday-night fix.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Google Workspace?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Real-Time Collaboration",
        text: "Real-Time Collaboration – Multiple people editing the same Doc, Sheet, or Slide deck without version-conflict emails",
      },
      {
        icon: "fas fa-cloud",
        title: "Shared Cloud Storage",
        text: "Shared Cloud Storage – Team-owned Drive folders that stay with the business, not with whoever created them",
      },
      {
        icon: "fas fa-sync",
        title: "Enterprise-Grade Security",
        text: "Enterprise-Grade Security – Two-factor authentication, Vault for e-discovery, and admin-level control over device access",
      },
      {
        icon: "fas fa-users",
        title: "Work From Anywhere",
        text: "Work From Anywhere – Full functionality on desktop, mobile, and offline mode in Docs and Sheets",
      },
    ],
  },
  process: {
    eyebrow: "How It Works",
    title: "Our Proven Delivery Process",
    steps: [
      {
        number: "01",
        title: "Discovery & Assessment",
        text: "We evaluate your current setup, business goals, and technical requirements to design the right solution.",
      },
      {
        number: "02",
        title: "Solution Design",
        text: "Our architects create a tailored plan covering deployment, security, integrations, and training.",
      },
      {
        number: "03",
        title: "Implementation",
        text: "We deploy, configure, and test everything — with zero disruption to your ongoing operations.",
      },
      {
        number: "04",
        title: "Support & Optimization",
        text: "Post-launch, our team is available 24/7 to handle issues and continuously optimize your setup.",
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Google Workspace",
    items: [
      {
        question: "How can Google Workspace benefit my business?",
        answer: "Google Workspace replaces the need for a separate email server, file-storage subscription, and video-conferencing tool with one platform — most businesses moving from a patchwork of separate services consolidate down to a single monthly subscription per user.",
      },
      {
        question: "Can you migrate our existing emails to Google Workspace?",
        answer: "Yes — we migrate historical email, calendar events, and contacts from your current provider, and validate mail flow before your team's next working day.",
      },
      {
        question: "Do you provide technical support for Google Workspace?",
        answer: "Yes, our team is reachable by phone and email for setup issues, admin console questions, and account problems after go-live.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Google Workspace Journey Today",
    text: "Let our certified experts handle your Google Workspace implementation end-to-end.",
    primaryCta: {
      text: "Book a Free Consultation",
      href: "#contact",
      icon: "fas fa-calendar-check",
    },
    secondaryCta: {
      text: "Call Us Now",
      href: "tel:+919311002702",
      icon: "fas fa-phone",
    },
  },
  finalCta: {
    eyebrow: "Get in Touch",
    title: "Talk to a TechBliss Expert",
    text: "Our team is available Monday–Saturday, 9am–7pm IST. Reach us by phone, email, or the form below.",
    primaryCta: {
      text: "Contact Us Now",
      href: "#contact",
      icon: "fas fa-envelope",
    },
  },
  related: {
    title: "Related Services",
    items: [
      {
        text: "Microsoft 365",
        href: "/microsoft-365",
        icon: "fab fa-microsoft",
      },
      {
        text: "AWS Cloud",
        href: "/aws",
        icon: "fab fa-aws",
      },
      {
        text: "Managed Support",
        href: "/managed-support",
        icon: "fas fa-headset",
      },
    ],
  },
};
