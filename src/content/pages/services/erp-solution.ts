/**
 * Service hub content for /erp-solution
 * Source: techbliss_v1/assets/data/services/erp-solution.json
 * Legacy canonical: https://techbliss.in/erp-solution.html
 * New canonical:    https://techbliss.in/erp-solution
 */
import type { LandingPageData } from "@/types/landing";

export const erpSolutionData: LandingPageData = {
    meta: {
      title: "ERP Solutions | Enterprise Resource Planning by TechBliss",
      description: "Streamline your business with ERP solutions from TechBliss — implementation, customization, and integration for finance and HR.",
      canonical: "https://techbliss.in/erp-solution",
      keywords: "ERP, Enterprise Resource Planning, ERP solutions, business automation, ERP implementation, ERP customization, data migration, ERP integration, TechBliss ERP services",
      ogImage: "assets/img/products/erp-solution.jpeg",
      ogTitle: "ERP Solutions | Enterprise Resource Planning by TechBliss",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "ERP Solutions | Enterprise Resource Planning by TechBliss",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
          description: "Streamline your business with ERP solutions from TechBliss — implementation, customization, and integration for finance and HR.",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "ERP Solutions | Enterprise Resource Planning by TechBliss",
          url: "https://techbliss.in/erp-solution",
          description: "Streamline your business with ERP solutions from TechBliss — implementation, customization, and integration for finance and HR.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How can an ERP solution benefit my business?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The clearest sign it's working is when finance, inventory, and operations stop needing separate reconciliation meetings because everyone's already looking at the same numbers.",
              },
            },
            {
              "@type": "Question",
              name: "Can you customize an ERP system to fit our business needs?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — modules get scoped to which departments actually need them; a service business and a business holding physical inventory need very different configurations.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide ongoing ERP support and training?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, including support through the adjustment period as staff move from separate spreadsheets to a single shared system, which is usually the harder part of the transition.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Erp Solution",
        href: "/erp-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "ERP Solutions | Enterprise Resource Planning by TechBliss",
      body: "T h e",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Erp Solution Services",
      items: [
        {
          icon: "cog",
          title: "ERP Implementation & Customization",
          body: "ERP Implementation & Customization",
        },
        {
          icon: "cog",
          title: "Finance & Accounting Management",
          body: "Finance & Accounting Management",
        },
        {
          icon: "cog",
          title: "Inventory & Supply Chain Management",
          body: "Inventory & Supply Chain Management",
        },
        {
          icon: "cog",
          title: "HR & Payroll Automation",
          body: "HR & Payroll Automation",
        },
        {
          icon: "cog",
          title: "24/7 ERP Support & Maintenance",
          body: "24/7 ERP Support & Maintenance",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Erp Solution?",
      items: [
        {
          icon: "check",
          title: "Centralized Business Management",
          body: "Centralized Business Management – Integrate all key operations into a single platform",
        },
        {
          icon: "check",
          title: "Improved Efficiency",
          body: "Improved Efficiency – Automate workflows and reduce manual errors",
        },
        {
          icon: "check",
          title: "Scalability",
          body: "Scalability – Easily expand and adapt ERP solutions as your business grows",
        },
        {
          icon: "check",
          title: "Data-Driven Decision Making",
          body: "Data-Driven Decision Making – Real-time analytics for strategic planning",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How can an ERP solution benefit my business?",
          answer: "The clearest sign it's working is when finance, inventory, and operations stop needing separate reconciliation meetings because everyone's already looking at the same numbers.",
        },
        {
          question: "Can you customize an ERP system to fit our business needs?",
          answer: "Yes — modules get scoped to which departments actually need them; a service business and a business holding physical inventory need very different configurations.",
        },
        {
          question: "Do you provide ongoing ERP support and training?",
          answer: "Yes, including support through the adjustment period as staff move from separate spreadsheets to a single shared system, which is usually the harder part of the transition.",
        },
      ],
    },
  };
