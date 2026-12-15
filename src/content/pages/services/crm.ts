/**
 * Service hub content for /crm
 * Source: techbliss_v1/assets/data/services/crm.json
 * Legacy canonical: https://techbliss.in/crm.html
 * New canonical:    https://techbliss.in/crm
 */
import type { LandingPageData } from "@/types/landing";

export const crmData: LandingPageData = {
    meta: {
      title: "CRM Solutions | TechBliss",
      description: "Streamline customer relationships and sales with CRM solutions from TechBliss — setup, automation, and integration with Google, Microsoft, and Zoho.",
      canonical: "https://techbliss.in/crm",
      keywords: "CRM, Customer Relationship Management, CRM solutions, CRM integration, sales automation, CRM setup, Zoho CRM, Microsoft CRM, Google CRM, TechBliss CRM services",
      ogImage: "assets/img/products/crm.jpeg",
      ogTitle: "CRM Solutions | TechBliss Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "CRM Solutions | TechBliss Solution",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
          description: "Streamline customer relationships and sales with CRM solutions from TechBliss — setup, automation, and integration with Google, Microsoft, and Zoho.",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "CRM Solutions | TechBliss Solution",
          url: "https://techbliss.in/crm",
          description: "Streamline customer relationships and sales with CRM solutions from TechBliss — setup, automation, and integration with Google, Microsoft, and Zoho.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How can a CRM benefit my business?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The real benefit shows up when a deal doesn't fall through the cracks because someone forgot to follow up — a properly configured CRM makes pipeline visibility something the whole team relies on, not just the sales manager.",
              },
            },
            {
              "@type": "Question",
              name: "Can you integrate CRM with Google Workspace or Microsoft 365?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — email and calendar sync with Google Workspace or Microsoft 365 so activity logs automatically without sales staff manually re-entering what's already in their inbox.",
              },
            },
            {
              "@type": "Question",
              name: "Do you offer CRM training and support?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, and we specifically focus training on making the CRM fast to use day-to-day, since a system that feels slow is the main reason teams stop using one within a few months.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Crm",
        href: "/crm",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "CRM Solutions | TechBliss",
      body: "M o s",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Crm Services",
      items: [
        {
          icon: "cog",
          title: "CRM Setup & Customization",
          body: "CRM Setup & Customization",
        },
        {
          icon: "cog",
          title: "Lead & Contact Management",
          body: "Lead & Contact Management",
        },
        {
          icon: "cog",
          title: "Sales Pipeline & Workflow Automation",
          body: "Sales Pipeline & Workflow Automation",
        },
        {
          icon: "cog",
          title: "Integration with Google Workspace & Microsoft 365",
          body: "Integration with Google Workspace & Microsoft 365",
        },
        {
          icon: "cog",
          title: "24/7 CRM Support & Training",
          body: "24/7 CRM Support & Training",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Crm?",
      items: [
        {
          icon: "check",
          title: "Streamlined Sales Process",
          body: "Streamlined Sales Process – Automate lead management and sales tracking",
        },
        {
          icon: "check",
          title: "Improved Customer Engagement",
          body: "Improved Customer Engagement – Centralized customer data for personalized interactions",
        },
        {
          icon: "check",
          title: "Enhanced Productivity",
          body: "Enhanced Productivity – Task automation and workflow optimization",
        },
        {
          icon: "check",
          title: "Data-Driven Insights",
          body: "Data-Driven Insights – Advanced analytics and reporting for better decision-making",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How can a CRM benefit my business?",
          answer: "The real benefit shows up when a deal doesn't fall through the cracks because someone forgot to follow up — a properly configured CRM makes pipeline visibility something the whole team relies on, not just the sales manager.",
        },
        {
          question: "Can you integrate CRM with Google Workspace or Microsoft 365?",
          answer: "Yes — email and calendar sync with Google Workspace or Microsoft 365 so activity logs automatically without sales staff manually re-entering what's already in their inbox.",
        },
        {
          question: "Do you offer CRM training and support?",
          answer: "Yes, and we specifically focus training on making the CRM fast to use day-to-day, since a system that feels slow is the main reason teams stop using one within a few months.",
        },
      ],
    },
  };
