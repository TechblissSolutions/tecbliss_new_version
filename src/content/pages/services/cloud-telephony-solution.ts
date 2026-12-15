/**
 * Service hub content for /cloud-telephony-solution
 * Source: techbliss_v1/assets/data/services/cloud-telephony-solution.json
 * Legacy canonical: https://techbliss.in/cloud-telephony-solution.html
 * New canonical:    https://techbliss.in/cloud-telephony-solution
 */
import type { LandingPageData } from "@/types/landing";

export const cloudTelephonySolutionData: LandingPageData = {
    meta: {
      title: "Cloud Telephony Solution | TechBliss",
      canonical: "https://techbliss.in/cloud-telephony-solution",
      ogImage: "assets/img/products/cloud-telephony.jpeg",
      ogTitle: "Cloud Telephony Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Cloud Telephony Solution",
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
          name: "Cloud Telephony Solution",
          url: "https://techbliss.in/cloud-telephony-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What is Cloud Telephony, and how does it work?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It's a phone system that runs over the internet instead of physical phone lines — calls are routed, recorded, and managed through software rather than hardware sitting in your office.",
              },
            },
            {
              "@type": "Question",
              name: "Can I integrate cloud telephony with my CRM?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — Zoho, Salesforce, and similar CRMs connect directly, so incoming calls surface the caller's existing record automatically.",
              },
            },
            {
              "@type": "Question",
              name: "Is Cloud Telephony suitable for remote teams?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, that's actually one of the strongest use cases — calls work identically whether an employee is in the office or working from home, on any device with an internet connection.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Cloud Telephony Solution",
        href: "/cloud-telephony-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Cloud Telephony Solution | TechBliss",
      body: "A   p",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Cloud Telephony Solution Services",
      items: [
        {
          icon: "cog",
          title: "Virtual Number & IVR Solutions",
          body: "Virtual Number & IVR Solutions",
        },
        {
          icon: "cog",
          title: "VoIP & SIP Trunking for Business Calls",
          body: "VoIP & SIP Trunking for Business Calls",
        },
        {
          icon: "cog",
          title: "Call Forwarding, Recording & Analytics",
          body: "Call Forwarding, Recording & Analytics",
        },
        {
          icon: "cog",
          title: "AI-Powered Call Insights & Monitoring",
          body: "AI-Powered Call Insights & Monitoring",
        },
        {
          icon: "cog",
          title: "CRM & Helpdesk Integration",
          body: "CRM & Helpdesk Integration",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Cloud Telephony Solution?",
      items: [
        {
          icon: "check",
          title: "Cost-Effective",
          body: "Cost-Effective – Reduce infrastructure costs with cloud-based communication.",
        },
        {
          icon: "check",
          title: "Scalability",
          body: "Scalability – Easily scale up or down based on business needs.",
        },
        {
          icon: "check",
          title: "AI-Powered Call Analytics",
          body: "AI-Powered Call Analytics – Gain insights for improved call performance.",
        },
        {
          icon: "check",
          title: "Seamless CRM Integration",
          body: "Seamless CRM Integration – Connect with CRM for enhanced customer interactions.",
        },
        {
          icon: "check",
          title: "Anywhere Access",
          body: "Anywhere Access – Make and receive calls from any location via the cloud.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What is Cloud Telephony, and how does it work?",
          answer: "It's a phone system that runs over the internet instead of physical phone lines — calls are routed, recorded, and managed through software rather than hardware sitting in your office.",
        },
        {
          question: "Can I integrate cloud telephony with my CRM?",
          answer: "Yes — Zoho, Salesforce, and similar CRMs connect directly, so incoming calls surface the caller's existing record automatically.",
        },
        {
          question: "Is Cloud Telephony suitable for remote teams?",
          answer: "Yes, that's actually one of the strongest use cases — calls work identically whether an employee is in the office or working from home, on any device with an internet connection.",
        },
      ],
    },
  };
