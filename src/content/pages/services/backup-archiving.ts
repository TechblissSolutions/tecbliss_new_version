/**
 * Service hub content for /backup-archiving
 * Source: techbliss_v1/assets/data/services/backup-archiving.json
 * Legacy canonical: https://techbliss.in/backup-archiving.html
 * New canonical:    https://techbliss.in/backup-archiving
 */
import type { LandingPageData } from "@/types/landing";

export const backupArchivingData: LandingPageData = {
    meta: {
      title: "Backup &amp; Archiving Services | TechBliss",
      description: "Protect business-critical data with TechBliss's automated cloud backup, secure archiving, and disaster recovery for Google Workspace and Microsoft 365.",
      canonical: "https://techbliss.in/backup-archiving",
      keywords: "data backup, data archiving, cloud backup, disaster recovery, secure storage, Google Workspace backup, Microsoft 365 archiving, Zoho data protection, TechBliss backup services",
      ogImage: "assets/img/products/backup-archiving.jpeg",
      ogTitle: "Backup & Archiving Services | TechBliss Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Backup & Archiving Services | TechBliss Solution",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
          description: "Protect business-critical data with TechBliss's automated cloud backup, secure archiving, and disaster recovery for Google Workspace and Microsoft 365.",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Backup & Archiving Services | TechBliss Solution",
          url: "https://techbliss.in/backup-archiving",
          description: "Protect business-critical data with TechBliss's automated cloud backup, secure archiving, and disaster recovery for Google Workspace and Microsoft 365.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Why is Backup & Archiving important for businesses?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Cloud platforms like Google Workspace and Microsoft 365 don't guarantee indefinite recovery of deleted items on their own — a proper backup covers the gap between what the platform retains by default and what a business actually needs to recover.",
              },
            },
            {
              "@type": "Question",
              name: "Can you back up emails and files from Google Workspace and Microsoft 365?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — we set up automated backup for both platforms (and Zoho), and periodically verify that a restore actually works rather than only checking that the backup job ran.",
              },
            },
            {
              "@type": "Question",
              name: "Do you offer disaster recovery solutions?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, disaster recovery planning is scoped around how much downtime a given business can actually tolerate, since that answer is different for a two-person team than for a company running its own order system.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Backup Archiving",
        href: "/backup-archiving",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Backup &amp; Archiving Services | TechBliss",
      body: "M o s",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Backup Archiving Services",
      items: [
        {
          icon: "cog",
          title: "Automated Backup for Google Workspace, Microsoft 365 & Zoho",
          body: "Automated Backup for Google Workspace, Microsoft 365 & Zoho",
        },
        {
          icon: "cog",
          title: "Secure Cloud & On-Premise Archiving",
          body: "Secure Cloud & On-Premise Archiving",
        },
        {
          icon: "cog",
          title: "Data Encryption & Ransomware Protection",
          body: "Data Encryption & Ransomware Protection",
        },
        {
          icon: "cog",
          title: "Disaster Recovery & Business Continuity Planning",
          body: "Disaster Recovery & Business Continuity Planning",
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
      title: "Why Choose TechBliss for Backup Archiving?",
      items: [
        {
          icon: "check",
          title: "Automated Cloud Backup",
          body: "Automated Cloud Backup – Ensure real-time, scheduled, and encrypted backups",
        },
        {
          icon: "check",
          title: "Secure Data Archiving",
          body: "Secure Data Archiving – Long-term storage solutions with easy retrieval options",
        },
        {
          icon: "check",
          title: "Disaster Recovery Planning",
          body: "Disaster Recovery Planning – Minimize downtime with quick data restoration",
        },
        {
          icon: "check",
          title: "Regulatory Compliance",
          body: "Regulatory Compliance – Meet industry standards for data retention & security",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "Why is Backup & Archiving important for businesses?",
          answer: "Cloud platforms like Google Workspace and Microsoft 365 don't guarantee indefinite recovery of deleted items on their own — a proper backup covers the gap between what the platform retains by default and what a business actually needs to recover.",
        },
        {
          question: "Can you back up emails and files from Google Workspace and Microsoft 365?",
          answer: "Yes — we set up automated backup for both platforms (and Zoho), and periodically verify that a restore actually works rather than only checking that the backup job ran.",
        },
        {
          question: "Do you offer disaster recovery solutions?",
          answer: "Yes, disaster recovery planning is scoped around how much downtime a given business can actually tolerate, since that answer is different for a two-person team than for a company running its own order system.",
        },
      ],
    },
  };
