/**
 * Service hub content for /microsoft-azure
 * Source: techbliss_v1/assets/data/services/microsoft-azure.json
 * Legacy canonical: https://techbliss.in/microsoft-azure.html
 * New canonical:    https://techbliss.in/microsoft-azure
 */
import type { LandingPageData } from "@/types/landing";

export const microsoftAzureData: LandingPageData = {
    meta: {
      title: "Microsoft Azure Cloud Services | TechBliss",
      description: "Leverage Microsoft Azure with TechBliss — expert cloud migration, AI deployment, infrastructure setup, and security optimization.",
      canonical: "https://techbliss.in/microsoft-azure",
      keywords: "Microsoft Azure, Azure services, cloud migration, Azure infrastructure, AI on Azure, cloud security, Azure optimization, Azure partner, TechBliss cloud services",
      ogImage: "assets/img/products/microsoft-azure.jpeg",
      ogTitle: "Microsoft Azure Cloud Services | TechBliss",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Microsoft Azure Cloud Services | TechBliss",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
          description: "Leverage Microsoft Azure with TechBliss — expert cloud migration, AI deployment, infrastructure setup, and security optimization.",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Microsoft Azure Cloud Services | TechBliss",
          url: "https://techbliss.in/microsoft-azure",
          description: "Leverage Microsoft Azure with TechBliss — expert cloud migration, AI deployment, infrastructure setup, and security optimization.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How can Microsoft Azure benefit my business?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The main advantage is continuity with Microsoft 365 — the same identity and access management (Entra ID) can govern both your productivity apps and your cloud infrastructure, instead of managing two separate systems.",
              },
            },
            {
              "@type": "Question",
              name: "Can you migrate our existing infrastructure to Microsoft Azure?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — we map application dependencies and licensing considerations before migrating, since moving a server without understanding what else depends on it is how migrations go wrong.",
              },
            },
            {
              "@type": "Question",
              name: "Do you offer ongoing support for Azure services?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, including access policy management through Entra ID and cost monitoring across your Azure resources.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Microsoft Azure",
        href: "/microsoft-azure",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Microsoft Azure Cloud Services | TechBliss",
      body: "F o r",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Microsoft Azure Services",
      items: [
        {
          icon: "cog",
          title: "Azure Cloud Migration & Infrastructure Setup",
          body: "Azure Cloud Migration & Infrastructure Setup",
        },
        {
          icon: "cog",
          title: "Virtual Machines (VMs) & Kubernetes (AKS) Deployment",
          body: "Virtual Machines (VMs) & Kubernetes (AKS) Deployment",
        },
        {
          icon: "cog",
          title: "Azure Storage & Database Management (SQL, CosmosDB, Blob Storage)",
          body: "Azure Storage & Database Management (SQL, CosmosDB, Blob Storage)",
        },
        {
          icon: "cog",
          title: "Security & Compliance Management",
          body: "Security & Compliance Management",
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
      title: "Why Choose TechBliss for Microsoft Azure?",
      items: [
        {
          icon: "check",
          title: "Scalability & Flexibility",
          body: "Scalability & Flexibility – Easily scale computing resources based on business needs",
        },
        {
          icon: "check",
          title: "Advanced Security",
          body: "Advanced Security – Built-in security features, encryption, and compliance solutions",
        },
        {
          icon: "check",
          title: "AI & Data Analytics",
          body: "AI & Data Analytics – Leverage Azure AI, Machine Learning, and Power BI for insights",
        },
        {
          icon: "check",
          title: "Cost Optimization",
          body: "Cost Optimization – Manage cloud costs efficiently with Azure cost-saving tools",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How can Microsoft Azure benefit my business?",
          answer: "The main advantage is continuity with Microsoft 365 — the same identity and access management (Entra ID) can govern both your productivity apps and your cloud infrastructure, instead of managing two separate systems.",
        },
        {
          question: "Can you migrate our existing infrastructure to Microsoft Azure?",
          answer: "Yes — we map application dependencies and licensing considerations before migrating, since moving a server without understanding what else depends on it is how migrations go wrong.",
        },
        {
          question: "Do you offer ongoing support for Azure services?",
          answer: "Yes, including access policy management through Entra ID and cost monitoring across your Azure resources.",
        },
      ],
    },
  };
