/**
 * Service hub content for /hybrid-cloud
 * Source: techbliss_v1/assets/data/services/hybrid-cloud.json
 * Legacy canonical: https://techbliss.in/hybrid-cloud.html
 * New canonical:    https://techbliss.in/hybrid-cloud
 */
import type { LandingPageData } from "@/types/landing";

export const hybridCloudData: LandingPageData = {
    meta: {
      title: "Hybrid Cloud Solutions | TechBliss",
      description: "Maximize flexibility with Hybrid Cloud solutions from TechBliss — cloud integration, workload management, and secure synchronization.",
      canonical: "https://techbliss.in/hybrid-cloud",
      keywords: "Hybrid Cloud, hybrid cloud solutions, cloud integration, workload management, hybrid cloud security, on-premises and cloud, TechBliss hybrid services, hybrid IT infrastructure",
      ogImage: "assets/img/products/hybrid-cloud.jpeg",
      ogTitle: "Hybrid Cloud Solutions | TechBliss",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Hybrid Cloud Solutions | TechBliss",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
          description: "Maximize flexibility with Hybrid Cloud solutions from TechBliss — cloud integration, workload management, and secure synchronization.",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Hybrid Cloud Solutions | TechBliss",
          url: "https://techbliss.in/hybrid-cloud",
          description: "Maximize flexibility with Hybrid Cloud solutions from TechBliss — cloud integration, workload management, and secure synchronization.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What is Hybrid Cloud, and how does it benefit businesses?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It means keeping certain workloads on private infrastructure — for compliance, cost, or technical reasons — while running others in the public cloud, so a business isn't forced into an all-or-nothing migration.",
              },
            },
            {
              "@type": "Question",
              name: "Can you integrate our existing infrastructure into a Hybrid Cloud model?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — we assess which of your current workloads should move to public cloud versus stay on-premise, then build the connection and data synchronization between the two.",
              },
            },
            {
              "@type": "Question",
              name: "Do you offer ongoing support for Hybrid Cloud solutions?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, with particular attention to security consistency across both environments, since a hybrid setup is only as secure as its weaker half.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Hybrid Cloud",
        href: "/hybrid-cloud",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Hybrid Cloud Solutions | TechBliss",
      body: "N o t",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Hybrid Cloud Services",
      items: [
        {
          icon: "cog",
          title: "Hybrid Cloud Infrastructure Setup & Integration",
          body: "Hybrid Cloud Infrastructure Setup & Integration",
        },
        {
          icon: "cog",
          title: "Workload Management & Cloud Optimization",
          body: "Workload Management & Cloud Optimization",
        },
        {
          icon: "cog",
          title: "Secure Data Synchronization & Compliance",
          body: "Secure Data Synchronization & Compliance",
        },
        {
          icon: "cog",
          title: "Multi-Cloud Strategy & Vendor Management",
          body: "Multi-Cloud Strategy & Vendor Management",
        },
        {
          icon: "cog",
          title: "24/7 Monitoring & Cloud Support",
          body: "24/7 Monitoring & Cloud Support",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Hybrid Cloud?",
      items: [
        {
          icon: "check",
          title: "Scalability & Flexibility",
          body: "Scalability & Flexibility – Balance workloads between public and private clouds",
        },
        {
          icon: "check",
          title: "Enhanced Security",
          body: "Enhanced Security – Keep sensitive data in private clouds while leveraging public cloud capabilities",
        },
        {
          icon: "check",
          title: "Cost Optimization",
          body: "Cost Optimization – Optimize infrastructure costs with a tailored hybrid strategy",
        },
        {
          icon: "check",
          title: "Seamless Integration",
          body: "Seamless Integration – Connect on-premise systems with cloud environments",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What is Hybrid Cloud, and how does it benefit businesses?",
          answer: "It means keeping certain workloads on private infrastructure — for compliance, cost, or technical reasons — while running others in the public cloud, so a business isn't forced into an all-or-nothing migration.",
        },
        {
          question: "Can you integrate our existing infrastructure into a Hybrid Cloud model?",
          answer: "Yes — we assess which of your current workloads should move to public cloud versus stay on-premise, then build the connection and data synchronization between the two.",
        },
        {
          question: "Do you offer ongoing support for Hybrid Cloud solutions?",
          answer: "Yes, with particular attention to security consistency across both environments, since a hybrid setup is only as secure as its weaker half.",
        },
      ],
    },
  };
