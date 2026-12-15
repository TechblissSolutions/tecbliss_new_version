/**
 * Service hub content for /microsoft365
 * Source: techbliss_v1/assets/data/services/microsoft365.json
 * Legacy canonical: https://techbliss.in/microsoft365.html
 * New canonical:    https://techbliss.in/microsoft365
 */
import type { LandingPageData } from "@/types/landing";

export const microsoft365Data: LandingPageData = {
    meta: {
      title: "Microsoft365 | TechBliss",
      canonical: "https://techbliss.in/microsoft365",
      ogImage: "assets/img/products/microsoft-365.jpeg",
      ogTitle: "Microsoft365",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Microsoft365",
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
          name: "Microsoft365",
          url: "https://techbliss.in/microsoft365",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How can Microsoft 365 improve my business operations?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It replaces a patchwork of separate email hosting, file servers, and video-call tools with one connected platform — Teams for calls and chat, SharePoint and OneDrive for files, Exchange Online for mail — all under a single admin console instead of several unrelated logins.",
              },
            },
            {
              "@type": "Question",
              name: "Can you migrate our existing emails and data to Microsoft 365?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — we migrate mailboxes, calendars, and existing files from your current provider, and validate mail flow before your team's next working day.",
              },
            },
            {
              "@type": "Question",
              name: "Do you offer technical support for Microsoft 365?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, our team is reachable for troubleshooting, security configuration questions, and day-to-day Microsoft 365 administration after go-live.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Microsoft365",
        href: "/microsoft365",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Microsoft365 | TechBliss",
      body: "M o v",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Microsoft365 Services",
      items: [
        {
          icon: "cog",
          title: "Exchange Online Mailbox & Calendar Migration",
          body: "Exchange Online Mailbox & Calendar Migration",
        },
        {
          icon: "cog",
          title: "SharePoint Site Structure & Permission Design",
          body: "SharePoint Site Structure & Permission Design",
        },
        {
          icon: "cog",
          title: "Microsoft Teams Rollout by Department",
          body: "Microsoft Teams Rollout by Department",
        },
        {
          icon: "cog",
          title: "Intune Device Enrollment & Entra ID Security Configuration",
          body: "Intune Device Enrollment & Entra ID Security Configuration",
        },
        {
          icon: "cog",
          title: "Post-Migration Support & License Management",
          body: "Post-Migration Support & License Management",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Microsoft365?",
      items: [
        {
          icon: "check",
          title: "Real-Time Co-Authoring",
          body: "Real-Time Co-Authoring – Word, Excel, and PowerPoint files edited simultaneously without emailing versions back and forth",
        },
        {
          icon: "check",
          title: "Structured File Sharing",
          body: "Structured File Sharing – OneDrive for personal files, SharePoint sites scoped to the teams that need them",
        },
        {
          icon: "check",
          title: "Layered Security",
          body: "Layered Security – MFA, Intune device policies, and Entra ID conditional access configured from day one",
        },
        {
          icon: "check",
          title: "Right-Sized Licensing",
          body: "Right-Sized Licensing – Business Basic, Standard, or Premium assigned per role instead of one plan for everyone",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How can Microsoft 365 improve my business operations?",
          answer: "It replaces a patchwork of separate email hosting, file servers, and video-call tools with one connected platform — Teams for calls and chat, SharePoint and OneDrive for files, Exchange Online for mail — all under a single admin console instead of several unrelated logins.",
        },
        {
          question: "Can you migrate our existing emails and data to Microsoft 365?",
          answer: "Yes — we migrate mailboxes, calendars, and existing files from your current provider, and validate mail flow before your team's next working day.",
        },
        {
          question: "Do you offer technical support for Microsoft 365?",
          answer: "Yes, our team is reachable for troubleshooting, security configuration questions, and day-to-day Microsoft 365 administration after go-live.",
        },
      ],
    },
  };
