/**
 * Service hub content for /hybrid-mail
 * Source: techbliss_v1/assets/data/services/hybrid-mail.json
 * Legacy canonical: https://techbliss.in/hybrid-mail.html
 * New canonical:    https://techbliss.in/hybrid-mail
 */
import type { LandingPageData } from "@/types/landing";

export const hybridMailData: LandingPageData = {
    meta: {
      title: "Hybrid Mail | TechBliss",
      canonical: "https://techbliss.in/hybrid-mail",
      ogImage: "assets/img/products/hybrid-mail.jpeg",
      ogTitle: "Hybrid Mail",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Hybrid Mail",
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
          name: "Hybrid Mail",
          url: "https://techbliss.in/hybrid-mail",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What is Hybrid Mail, and how does it work?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It splits mail hosting across two environments — certain mailboxes stay on an on-premise server for compliance or data-residency reasons, while the rest of the business runs on a cloud provider, with routing rules connecting the two.",
              },
            },
            {
              "@type": "Question",
              name: "Can you integrate Hybrid Mail with our existing email setup?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — we connect Hybrid Mail routing to Google Workspace, Microsoft 365, or Zoho Mail, whichever your business already runs, and confirm mail flows correctly in both directions before go-live.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide security configurations for Hybrid Mail?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, we apply consistent encryption and access-control standards across both the on-premise and cloud sides, since a hybrid setup is only as secure as its weaker half.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Hybrid Mail",
        href: "/hybrid-mail",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Hybrid Mail | TechBliss",
      body: "S o m",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Hybrid Mail Services",
      items: [
        {
          icon: "cog",
          title: "Hybrid Email Setup & Configuration",
          body: "Hybrid Email Setup & Configuration",
        },
        {
          icon: "cog",
          title: "Seamless Cloud & On-Premise Email Integration",
          body: "Seamless Cloud & On-Premise Email Integration",
        },
        {
          icon: "cog",
          title: "Advanced Security & Compliance Management",
          body: "Advanced Security & Compliance Management",
        },
        {
          icon: "cog",
          title: "Custom Email Routing & Load Balancing",
          body: "Custom Email Routing & Load Balancing",
        },
        {
          icon: "cog",
          title: "24/7 Support & Hybrid Mail Training",
          body: "24/7 Support & Hybrid Mail Training",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Hybrid Mail?",
      items: [
        {
          icon: "check",
          title: "Flexible Email Infrastructure",
          body: "Flexible Email Infrastructure – Combine on-premise and cloud email for optimized performance",
        },
        {
          icon: "check",
          title: "Enhanced Security",
          body: "Enhanced Security – Keep sensitive data on local servers while benefiting from cloud features",
        },
        {
          icon: "check",
          title: "Scalable & Cost-Effective",
          body: "Scalable & Cost-Effective – Adjust resources as per business needs",
        },
        {
          icon: "check",
          title: "Seamless Integration",
          body: "Seamless Integration – Connect with Google Workspace, Microsoft 365, or Zoho Mail",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What is Hybrid Mail, and how does it work?",
          answer: "It splits mail hosting across two environments — certain mailboxes stay on an on-premise server for compliance or data-residency reasons, while the rest of the business runs on a cloud provider, with routing rules connecting the two.",
        },
        {
          question: "Can you integrate Hybrid Mail with our existing email setup?",
          answer: "Yes — we connect Hybrid Mail routing to Google Workspace, Microsoft 365, or Zoho Mail, whichever your business already runs, and confirm mail flows correctly in both directions before go-live.",
        },
        {
          question: "Do you provide security configurations for Hybrid Mail?",
          answer: "Yes, we apply consistent encryption and access-control standards across both the on-premise and cloud sides, since a hybrid setup is only as secure as its weaker half.",
        },
      ],
    },
  };
