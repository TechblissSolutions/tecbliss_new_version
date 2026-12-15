/**
 * Service hub content for /managed-support
 * Source: techbliss_v1/assets/data/services/managed-support.json
 * Legacy canonical: https://techbliss.in/managed-support.html
 * New canonical:    https://techbliss.in/managed-support
 */
import type { LandingPageData } from "@/types/landing";

export const managedSupportData: LandingPageData = {
    meta: {
      title: "Managed IT Support | TechBliss",
      description: "TechBliss offers managed support with 24/7 monitoring, security, cloud services, and network support for your IT operations.",
      canonical: "https://techbliss.in/managed-support",
      keywords: "managed support, IT support services, 24/7 monitoring, IT infrastructure optimization, cloud services, cybersecurity, network support, helpdesk solutions, proactive IT management, TechBliss IT support",
      ogImage: "assets/img/products/managed-support.jpeg",
      ogTitle: "Managed Support | Seamless IT Operations with 24/7 Assistance",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Managed Support | Seamless IT Operations with 24/7 Assistance",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
          description: "TechBliss offers managed support with 24/7 monitoring, security, cloud services, and network support for your IT operations.",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Managed Support | Seamless IT Operations with 24/7 Assistance",
          url: "https://techbliss.in/managed-support",
          description: "TechBliss offers managed support with 24/7 monitoring, security, cloud services, and network support for your IT operations.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What does Managed Support include?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Day-to-day helpdesk support, system monitoring, and coordination with our specialized services (security, backup, cloud) when a specific issue calls for them — it's the ongoing relationship layer that ties everything else together.",
              },
            },
            {
              "@type": "Question",
              name: "Can you support hybrid cloud environments?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — on-premise, cloud, and hybrid setups are all within scope, since most businesses don't run purely one or the other.",
              },
            },
            {
              "@type": "Question",
              name: "How does Managed Support reduce IT costs?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It replaces the cost of hiring, training, and retaining a full in-house IT team with ongoing support scaled to what the business actually needs, which is usually far less than a full-time headcount for smaller organizations.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Managed Support",
        href: "/managed-support",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Managed IT Support | TechBliss",
      body: "M o s",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Managed Support Services",
      items: [
        {
          icon: "cog",
          title: "24/7 IT Helpdesk & Remote Support",
          body: "24/7 IT Helpdesk & Remote Support",
        },
        {
          icon: "cog",
          title: "Cloud Infrastructure Management (AWS, Azure, Google Cloud)",
          body: "Cloud Infrastructure Management (AWS, Azure, Google Cloud)",
        },
        {
          icon: "cog",
          title: "Cybersecurity Monitoring & Threat Prevention",
          body: "Cybersecurity Monitoring & Threat Prevention",
        },
        {
          icon: "cog",
          title: "Data Backup & Disaster Recovery",
          body: "Data Backup & Disaster Recovery",
        },
        {
          icon: "cog",
          title: "Software Updates & Patch Management",
          body: "Software Updates & Patch Management",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Managed Support?",
      items: [
        {
          icon: "check",
          title: "24/7 Proactive Monitoring",
          body: "24/7 Proactive Monitoring – Minimize downtime with real-time system tracking.",
        },
        {
          icon: "check",
          title: "Enhanced Security",
          body: "Enhanced Security – Advanced threat detection and risk mitigation strategies.",
        },
        {
          icon: "check",
          title: "Cost Efficiency",
          body: "Cost Efficiency – Reduce operational costs with outsourced IT support.",
        },
        {
          icon: "check",
          title: "Scalability",
          body: "Scalability – Flexible support solutions that grow with your business needs.",
        },
        {
          icon: "check",
          title: "Expert Assistance",
          body: "Expert Assistance – Access to certified IT professionals and consultants.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What does Managed Support include?",
          answer: "Day-to-day helpdesk support, system monitoring, and coordination with our specialized services (security, backup, cloud) when a specific issue calls for them — it's the ongoing relationship layer that ties everything else together.",
        },
        {
          question: "Can you support hybrid cloud environments?",
          answer: "Yes — on-premise, cloud, and hybrid setups are all within scope, since most businesses don't run purely one or the other.",
        },
        {
          question: "How does Managed Support reduce IT costs?",
          answer: "It replaces the cost of hiring, training, and retaining a full in-house IT team with ongoing support scaled to what the business actually needs, which is usually far less than a full-time headcount for smaller organizations.",
        },
      ],
    },
  };
