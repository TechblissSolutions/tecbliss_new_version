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
      ogImage: "assets/img/products/google-workspace.jpeg",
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
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Google Workspace Services | Setup & Support | TechBliss",
      body: "G m a",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Google Workspace Services",
      items: [
        {
          icon: "cog",
          title: "Domain Email Migration from Outlook, Zoho, or On-Premise Exchange",
          body: "Domain Email Migration from Outlook, Zoho, or On-Premise Exchange",
        },
        {
          icon: "cog",
          title: "Shared Drive Setup & Storage Governance",
          body: "Shared Drive Setup & Storage Governance",
        },
        {
          icon: "cog",
          title: "Admin Console Configuration & Two-Factor Enforcement",
          body: "Admin Console Configuration & Two-Factor Enforcement",
        },
        {
          icon: "cog",
          title: "60+ Module Google Workspace Training Program",
          body: "60+ Module Google Workspace Training Program",
        },
        {
          icon: "cog",
          title: "Post-Migration & Ongoing Support",
          body: "Post-Migration & Ongoing Support",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Google Workspace?",
      items: [
        {
          icon: "check",
          title: "Real-Time Collaboration",
          body: "Real-Time Collaboration – Multiple people editing the same Doc, Sheet, or Slide deck without version-conflict emails",
        },
        {
          icon: "check",
          title: "Shared Cloud Storage",
          body: "Shared Cloud Storage – Team-owned Drive folders that stay with the business, not with whoever created them",
        },
        {
          icon: "check",
          title: "Enterprise-Grade Security",
          body: "Enterprise-Grade Security – Two-factor authentication, Vault for e-discovery, and admin-level control over device access",
        },
        {
          icon: "check",
          title: "Work From Anywhere",
          body: "Work From Anywhere – Full functionality on desktop, mobile, and offline mode in Docs and Sheets",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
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
  };
