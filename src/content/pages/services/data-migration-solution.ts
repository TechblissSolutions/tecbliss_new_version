/**
 * Service hub content for /data-migration-solution
 * Source: techbliss_v1/assets/data/services/data-migration-solution.json
 * Legacy canonical: https://techbliss.in/data-migration-solution.html
 * New canonical:    https://techbliss.in/data-migration-solution
 */
import type { LandingPageData } from "@/types/landing";

export const dataMigrationSolutionData: LandingPageData = {
    meta: {
      title: "Data Migration Solution | TechBliss",
      canonical: "https://techbliss.in/data-migration-solution",
      ogImage: "assets/img/products/data-migration.jpeg",
      ogTitle: "Data Migration Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Data Migration Solution",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Data Migration Solution",
          url: "https://techbliss.in/data-migration-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What types of data can you migrate?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Email, cloud storage, databases, and applications — the validation approach differs by data type, since a database migration needs different integrity checks than a file transfer.",
              },
            },
            {
              "@type": "Question",
              name: "How long does data migration take?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It scales with volume and complexity rather than a fixed timeline — a few mailboxes moves much faster than a full database with years of records and dependent applications.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide data security during migration?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — data stays encrypted in transit, and we verify data integrity after the transfer completes rather than assuming a successful job log means nothing was lost.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Data Migration Solution",
        href: "/data-migration-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Data Migration Solution | TechBliss",
      body: "T h e",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Data Migration Solution Services",
      items: [
        {
          icon: "cog",
          title: "Cloud & On-Premise Data Migration",
          body: "Cloud & On-Premise Data Migration",
        },
        {
          icon: "cog",
          title: "Email Migration (Google Workspace, Microsoft 365, Zoho Mail, etc.)",
          body: "Email Migration (Google Workspace, Microsoft 365, Zoho Mail, etc.)",
        },
        {
          icon: "cog",
          title: "Database & Server Migration",
          body: "Database & Server Migration",
        },
        {
          icon: "cog",
          title: "Data Integrity & Security Assurance",
          body: "Data Integrity & Security Assurance",
        },
        {
          icon: "cog",
          title: "24/7 Monitoring & Support",
          body: "24/7 Monitoring & Support",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Data Migration Solution?",
      items: [
        {
          icon: "check",
          title: "Seamless & Secure Transfer",
          body: "Seamless & Secure Transfer – Migrate data with minimal risk and zero data loss",
        },
        {
          icon: "check",
          title: "Minimal Downtime",
          body: "Minimal Downtime – Ensure business continuity during migration",
        },
        {
          icon: "check",
          title: "Cross-Platform Compatibility",
          body: "Cross-Platform Compatibility – Move data across various cloud and on-premise systems",
        },
        {
          icon: "check",
          title: "Post-Migration Support",
          body: "Post-Migration Support – 24/7 assistance for smooth transitions",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What types of data can you migrate?",
          answer: "Email, cloud storage, databases, and applications — the validation approach differs by data type, since a database migration needs different integrity checks than a file transfer.",
        },
        {
          question: "How long does data migration take?",
          answer: "It scales with volume and complexity rather than a fixed timeline — a few mailboxes moves much faster than a full database with years of records and dependent applications.",
        },
        {
          question: "Do you provide data security during migration?",
          answer: "Yes — data stays encrypted in transit, and we verify data integrity after the transfer completes rather than assuming a successful job log means nothing was lost.",
        },
      ],
    },
  };
