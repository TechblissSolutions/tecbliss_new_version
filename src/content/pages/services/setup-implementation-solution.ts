/**
 * Service hub content for /setup-implementation-solution
 * Source: techbliss_v1/assets/data/services/setup-implementation-solution.json
 * Legacy canonical: https://techbliss.in/setup-implementation-solution.html
 * New canonical:    https://techbliss.in/setup-implementation-solution
 */
import type { LandingPageData } from "@/types/landing";

export const setupImplementationSolutionData: LandingPageData = {
    meta: {
      title: "Setup Implementation Solution | TechBliss",
      canonical: "https://techbliss.in/setup-implementation-solution",
      ogImage: "assets/img/products/setup-implementation.jpeg",
      ogTitle: "Setup Implementation Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Setup Implementation Solution",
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
          name: "Setup Implementation Solution",
          url: "https://techbliss.in/setup-implementation-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What types of IT setups do you handle?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Cloud platforms, business software, and infrastructure deployments across businesses of different sizes — the approach scales with complexity rather than following one fixed process regardless of scope.",
              },
            },
            {
              "@type": "Question",
              name: "Can you migrate our existing data and systems?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Data migration specifically is handled as its own dedicated service — see Data Migration — since it has different planning requirements than a general software rollout.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide post-implementation support?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, support continues past go-live for the adjustment period when staff are still learning the new system and issues that only surface under real use come up.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Setup Implementation Solution",
        href: "/setup-implementation-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Setup Implementation Solution | TechBliss",
      body: "R o l",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Setup Implementation Solution Services",
      items: [
        {
          icon: "cog",
          title: "Cloud & Software Setup (Google Workspace, Microsoft 365, Zoho, etc.)",
          body: "Cloud & Software Setup (Google Workspace, Microsoft 365, Zoho, etc.)",
        },
        {
          icon: "cog",
          title: "Enterprise IT Infrastructure Deployment",
          body: "Enterprise IT Infrastructure Deployment",
        },
        {
          icon: "cog",
          title: "System Integration & Custom Configuration",
          body: "System Integration & Custom Configuration",
        },
        {
          icon: "cog",
          title: "Security & Compliance Implementation",
          body: "Security & Compliance Implementation",
        },
        {
          icon: "cog",
          title: "24/7 Support & Troubleshooting",
          body: "24/7 Support & Troubleshooting",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Setup Implementation Solution?",
      items: [
        {
          icon: "check",
          title: "Seamless Deployment",
          body: "Seamless Deployment – Quick and efficient setup with minimal downtime",
        },
        {
          icon: "check",
          title: "Optimized Performance",
          body: "Optimized Performance – Configured for maximum efficiency and security",
        },
        {
          icon: "check",
          title: "Expert Guidance",
          body: "Expert Guidance – Dedicated professionals for smooth implementation",
        },
        {
          icon: "check",
          title: "Scalability",
          body: "Scalability – Future-proof solutions tailored to business growth",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What types of IT setups do you handle?",
          answer: "Cloud platforms, business software, and infrastructure deployments across businesses of different sizes — the approach scales with complexity rather than following one fixed process regardless of scope.",
        },
        {
          question: "Can you migrate our existing data and systems?",
          answer: "Data migration specifically is handled as its own dedicated service — see Data Migration — since it has different planning requirements than a general software rollout.",
        },
        {
          question: "Do you provide post-implementation support?",
          answer: "Yes, support continues past go-live for the adjustment period when staff are still learning the new system and issues that only surface under real use come up.",
        },
      ],
    },
  };
