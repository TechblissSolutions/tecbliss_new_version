/**
 * Service hub content for /saas-solution
 * Source: techbliss_v1/assets/data/services/saas-solution.json
 * Legacy canonical: https://techbliss.in/saas-solution.html
 * New canonical:    https://techbliss.in/saas-solution
 */
import type { LandingPageData } from "@/types/landing";

export const saasSolutionData: LandingPageData = {
    meta: {
      title: "SaaS Solutions | Software as a Service by TechBliss",
      description: "Enhance business efficiency with SaaS solutions from TechBliss — cloud-based CRM, ERP and collaboration apps with secure deployment and 24/7 support.",
      canonical: "https://techbliss.in/saas-solution",
      keywords: "SaaS, Software as a Service, cloud solutions, SaaS deployment, cloud applications, CRM SaaS, ERP SaaS, SaaS integration, SaaS security, TechBliss SaaS services",
      ogImage: "assets/img/products/saas-solution.jpeg",
      ogTitle: "SaaS Solutions | Software as a Service by TechBliss",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "SaaS Solutions | Software as a Service by TechBliss",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
          description: "Enhance business efficiency with SaaS solutions from TechBliss — cloud-based CRM, ERP and collaboration apps with secure deployment and 24/7 support.",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "SaaS Solutions | Software as a Service by TechBliss",
          url: "https://techbliss.in/saas-solution",
          description: "Enhance business efficiency with SaaS solutions from TechBliss — cloud-based CRM, ERP and collaboration apps with secure deployment and 24/7 support.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How can SaaS benefit my business?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Beyond avoiding upfront infrastructure costs, the real benefit is consolidation — fewer disconnected tools means less time spent re-entering the same data across systems that don't talk to each other.",
              },
            },
            {
              "@type": "Question",
              name: "Can you integrate SaaS solutions with our existing systems?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — new SaaS tools get connected to your existing identity provider (Google Workspace or Microsoft 365) so access is managed in one place rather than each app having its own separate account list.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide security management for SaaS applications?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, including periodic access reviews to catch accounts that should have been deactivated when someone left the business — that's the most common SaaS security gap, not a technical vulnerability.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Saas Solution",
        href: "/saas-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "SaaS Solutions | Software as a Service by TechBliss",
      body: "M o s",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Saas Solution Services",
      items: [
        {
          icon: "cog",
          title: "SaaS Application Deployment & Integration",
          body: "SaaS Application Deployment & Integration",
        },
        {
          icon: "cog",
          title: "Cloud Security & Compliance Management",
          body: "Cloud Security & Compliance Management",
        },
        {
          icon: "cog",
          title: "Custom SaaS Solutions & API Integrations",
          body: "Custom SaaS Solutions & API Integrations",
        },
        {
          icon: "cog",
          title: "User Access Management & Role-Based Permissions",
          body: "User Access Management & Role-Based Permissions",
        },
        {
          icon: "cog",
          title: "24/7 SaaS Support & Maintenance",
          body: "24/7 SaaS Support & Maintenance",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Saas Solution?",
      items: [
        {
          icon: "check",
          title: "Cost-Efficiency",
          body: "Cost-Efficiency – No hardware costs, pay-as-you-go pricing models",
        },
        {
          icon: "check",
          title: "Scalability",
          body: "Scalability – Easily scale software usage based on business needs",
        },
        {
          icon: "check",
          title: "Automatic Updates",
          body: "Automatic Updates – Stay updated with the latest features and security patches",
        },
        {
          icon: "check",
          title: "Anywhere Access",
          body: "Anywhere Access – Work from any device with an internet connection",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How can SaaS benefit my business?",
          answer: "Beyond avoiding upfront infrastructure costs, the real benefit is consolidation — fewer disconnected tools means less time spent re-entering the same data across systems that don't talk to each other.",
        },
        {
          question: "Can you integrate SaaS solutions with our existing systems?",
          answer: "Yes — new SaaS tools get connected to your existing identity provider (Google Workspace or Microsoft 365) so access is managed in one place rather than each app having its own separate account list.",
        },
        {
          question: "Do you provide security management for SaaS applications?",
          answer: "Yes, including periodic access reviews to catch accounts that should have been deactivated when someone left the business — that's the most common SaaS security gap, not a technical vulnerability.",
        },
      ],
    },
  };
