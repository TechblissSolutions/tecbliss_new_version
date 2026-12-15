/**
 * Service hub content for /lead-generation-solution
 * Source: techbliss_v1/assets/data/services/lead-generation-solution.json
 * Legacy canonical: https://techbliss.in/lead-generation-solution.html
 * New canonical:    https://techbliss.in/lead-generation-solution
 */
import type { LandingPageData } from "@/types/landing";

export const leadGenerationSolutionData: LandingPageData = {
    meta: {
      title: "Lead Generation Solution | TechBliss",
      canonical: "https://techbliss.in/lead-generation-solution",
      ogImage: "assets/img/products/lead-generation.jpeg",
      ogTitle: "Lead Generation Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Lead Generation Solution",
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
          name: "Lead Generation Solution",
          url: "https://techbliss.in/lead-generation-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How does TechBliss generate leads for businesses?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Through landing pages, targeted campaigns, and lead scoring that qualifies contacts as they come in — the emphasis is on lead quality reaching sales, not just raw volume hitting a spreadsheet.",
              },
            },
            {
              "@type": "Question",
              name: "Can you help with B2B and B2C lead generation?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, though the approach differs significantly — B2B lead generation is usually slower and more qualification-heavy, while B2C leans more on volume and speed to follow-up.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide CRM integration for lead management?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — leads flow directly into Zoho, HubSpot, Salesforce, or whichever CRM you already use, scored and routed so sales knows which contacts to prioritize first.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Lead Generation Solution",
        href: "/lead-generation-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Lead Generation Solution | TechBliss",
      body: "G e n",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Lead Generation Solution Services",
      items: [
        {
          icon: "cog",
          title: "AI-Powered Lead Scoring & Segmentation",
          body: "AI-Powered Lead Scoring & Segmentation",
        },
        {
          icon: "cog",
          title: "Google Ads & Social Media Lead Campaigns",
          body: "Google Ads & Social Media Lead Campaigns",
        },
        {
          icon: "cog",
          title: "Landing Page Optimization for Higher Conversions",
          body: "Landing Page Optimization for Higher Conversions",
        },
        {
          icon: "cog",
          title: "Email & WhatsApp Marketing for Personalized Outreach",
          body: "Email & WhatsApp Marketing for Personalized Outreach",
        },
        {
          icon: "cog",
          title: "CRM Integration & Automated Follow-Ups",
          body: "CRM Integration & Automated Follow-Ups",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Lead Generation Solution?",
      items: [
        {
          icon: "check",
          title: "AI-Driven Lead Targeting",
          body: "AI-Driven Lead Targeting – Identify and engage potential customers with precision.",
        },
        {
          icon: "check",
          title: "Multi-Channel Lead Generation",
          body: "Multi-Channel Lead Generation – Capture leads through SEO, PPC, social media, and email marketing.",
        },
        {
          icon: "check",
          title: "Automated Lead Nurturing",
          body: "Automated Lead Nurturing – Convert prospects into customers with AI-powered workflows.",
        },
        {
          icon: "check",
          title: "High-Quality Lead Acquisition",
          body: "High-Quality Lead Acquisition – Focus on highly engaged leads that boost conversion rates.",
        },
        {
          icon: "check",
          title: "Data-Backed Strategies",
          body: "Data-Backed Strategies – Optimize campaigns with real-time analytics and performance tracking.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How does TechBliss generate leads for businesses?",
          answer: "Through landing pages, targeted campaigns, and lead scoring that qualifies contacts as they come in — the emphasis is on lead quality reaching sales, not just raw volume hitting a spreadsheet.",
        },
        {
          question: "Can you help with B2B and B2C lead generation?",
          answer: "Yes, though the approach differs significantly — B2B lead generation is usually slower and more qualification-heavy, while B2C leans more on volume and speed to follow-up.",
        },
        {
          question: "Do you provide CRM integration for lead management?",
          answer: "Yes — leads flow directly into Zoho, HubSpot, Salesforce, or whichever CRM you already use, scored and routed so sales knows which contacts to prioritize first.",
        },
      ],
    },
  };
