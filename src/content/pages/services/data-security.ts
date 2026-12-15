/**
 * Service hub content for /data-security
 * Source: techbliss_v1/assets/data/services/data-security.json
 * Legacy canonical: https://techbliss.in/data-security.html
 * New canonical:    https://techbliss.in/data-security
 */
import type { LandingPageData } from "@/types/landing";

export const dataSecurityData: LandingPageData = {
    meta: {
      title: "Data Security Solutions | TechBliss",
      description: "Protect your business from data breaches with TechBliss — encryption, access control, cloud security, and compliance management.",
      canonical: "https://techbliss.in/data-security",
      keywords: "Data Security, Business Data Protection, Cybersecurity, Cloud Security, Encryption, Compliance, Backup, TechBliss Solutions, Threat Prevention, Access Control",
      ogImage: "assets/img/products/data-security.jpeg",
      ogTitle: "Data Security Solutions | TechBliss Solutions",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Data Security Solutions | TechBliss Solutions",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
          description: "Protect your business from data breaches with TechBliss — encryption, access control, cloud security, and compliance management.",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Data Security Solutions | TechBliss Solutions",
          url: "https://techbliss.in/data-security",
          description: "Protect your business from data breaches with TechBliss — encryption, access control, cloud security, and compliance management.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Why is Data Security important for businesses?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Beyond the direct cost of a breach, most industries now carry compliance and contractual obligations around how customer and financial data is handled — access control and encryption aren't optional extras, they're what those obligations actually require.",
              },
            },
            {
              "@type": "Question",
              name: "Can you secure our cloud data in Google Workspace and Microsoft 365?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — role-based access, sharing restrictions, and data loss prevention rules are configured directly within whichever platform your business already runs.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide backup and disaster recovery solutions?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, see our dedicated Backup & Archiving service for the specifics — this Data Security service focuses on access control and encryption, while backup and recovery planning is handled as its own piece.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Data Security",
        href: "/data-security",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Data Security Solutions | TechBliss",
      body: "D a t",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Data Security Services",
      items: [
        {
          icon: "cog",
          title: "Data Encryption & Secure Storage",
          body: "Data Encryption & Secure Storage",
        },
        {
          icon: "cog",
          title: "Multi-Factor Authentication & Access Management",
          body: "Multi-Factor Authentication & Access Management",
        },
        {
          icon: "cog",
          title: "Cloud Security for Google Workspace, Microsoft 365 & Zoho",
          body: "Cloud Security for Google Workspace, Microsoft 365 & Zoho",
        },
        {
          icon: "cog",
          title: "Data Loss Prevention (DLP) & Compliance Management",
          body: "Data Loss Prevention (DLP) & Compliance Management",
        },
        {
          icon: "cog",
          title: "24/7 Monitoring & Incident Response",
          body: "24/7 Monitoring & Incident Response",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Data Security?",
      items: [
        {
          icon: "check",
          title: "End-to-End Encryption",
          body: "End-to-End Encryption – Secure sensitive business data with advanced encryption techniques",
        },
        {
          icon: "check",
          title: "Access Control & Identity Management",
          body: "Access Control & Identity Management – Implement role-based permissions and multi-factor authentication",
        },
        {
          icon: "check",
          title: "Cloud & Email Security",
          body: "Cloud & Email Security – Safeguard corporate data on Google Workspace, Microsoft 365, and Zoho",
        },
        {
          icon: "check",
          title: "Backup & Disaster Recovery",
          body: "Backup & Disaster Recovery – Ensure business continuity with secure data backup solutions",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "Why is Data Security important for businesses?",
          answer: "Beyond the direct cost of a breach, most industries now carry compliance and contractual obligations around how customer and financial data is handled — access control and encryption aren't optional extras, they're what those obligations actually require.",
        },
        {
          question: "Can you secure our cloud data in Google Workspace and Microsoft 365?",
          answer: "Yes — role-based access, sharing restrictions, and data loss prevention rules are configured directly within whichever platform your business already runs.",
        },
        {
          question: "Do you provide backup and disaster recovery solutions?",
          answer: "Yes, see our dedicated Backup & Archiving service for the specifics — this Data Security service focuses on access control and encryption, while backup and recovery planning is handled as its own piece.",
        },
      ],
    },
  };
