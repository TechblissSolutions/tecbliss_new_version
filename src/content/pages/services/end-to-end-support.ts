/**
 * Service hub content for /end-to-end-support
 * Source: techbliss_v1/assets/data/services/end-to-end-support.json
 * Legacy canonical: https://techbliss.in/end-to-end-support.html
 * New canonical:    https://techbliss.in/end-to-end-support
 */
import type { LandingPageData } from "@/types/landing";

export const endToEndSupportData: LandingPageData = {
    meta: {
      title: "End To End Support | TechBliss",
      canonical: "https://techbliss.in/end-to-end-support",
      ogImage: "assets/img/products/end-to-end-support.jpeg",
      ogTitle: "End To End Support",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "End To End Support",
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
          name: "End To End Support",
          url: "https://techbliss.in/end-to-end-support",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What does End-to-End Support cover?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A specific project's full lifecycle — planning, implementation, and stabilization afterward — rather than ongoing day-to-day helpdesk support, which is covered separately under Managed Support.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide support for cloud-based services?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, project support extends across Google Cloud, Azure, and AWS environments as needed for whatever the specific project involves.",
              },
            },
            {
              "@type": "Question",
              name: "How can End-to-End Support improve business efficiency?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Having one team follow a project from start to finish avoids the context loss that happens when a project gets handed between different specialists at each stage.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "End To End Support",
        href: "/end-to-end-support",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "End To End Support | TechBliss",
      body: "T h i",
    },
    services: {
      eyebrow: "What We Offer",
      title: "End To End Support Services",
      items: [
        {
          icon: "cog",
          title: "IT Helpdesk & Remote Troubleshooting",
          body: "IT Helpdesk & Remote Troubleshooting",
        },
        {
          icon: "cog",
          title: "Cloud Infrastructure Support (Google Cloud, Azure, AWS)",
          body: "Cloud Infrastructure Support (Google Cloud, Azure, AWS)",
        },
        {
          icon: "cog",
          title: "Cybersecurity Monitoring & Threat Management",
          body: "Cybersecurity Monitoring & Threat Management",
        },
        {
          icon: "cog",
          title: "Software Installation & Maintenance",
          body: "Software Installation & Maintenance",
        },
        {
          icon: "cog",
          title: "Backup, Recovery & Disaster Management",
          body: "Backup, Recovery & Disaster Management",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for End To End Support?",
      items: [
        {
          icon: "check",
          title: "24/7 Dedicated Assistance",
          body: "24/7 Dedicated Assistance – Immediate resolution of technical issues anytime.",
        },
        {
          icon: "check",
          title: "Seamless IT Management",
          body: "Seamless IT Management – End-to-end support for hardware, software, and cloud solutions.",
        },
        {
          icon: "check",
          title: "Enhanced Security",
          body: "Enhanced Security – Proactive monitoring and threat prevention to safeguard data.",
        },
        {
          icon: "check",
          title: "Optimized Business Operations",
          body: "Optimized Business Operations – Ensuring minimal downtime and smooth workflows.",
        },
        {
          icon: "check",
          title: "Scalable Support",
          body: "Scalable Support – Flexible solutions to match your business growth and needs.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What does End-to-End Support cover?",
          answer: "A specific project's full lifecycle — planning, implementation, and stabilization afterward — rather than ongoing day-to-day helpdesk support, which is covered separately under Managed Support.",
        },
        {
          question: "Do you provide support for cloud-based services?",
          answer: "Yes, project support extends across Google Cloud, Azure, and AWS environments as needed for whatever the specific project involves.",
        },
        {
          question: "How can End-to-End Support improve business efficiency?",
          answer: "Having one team follow a project from start to finish avoids the context loss that happens when a project gets handed between different specialists at each stage.",
        },
      ],
    },
  };
