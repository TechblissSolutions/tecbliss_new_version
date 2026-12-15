/**
 * Service hub content for /performance-marketing-solution
 * Source: techbliss_v1/assets/data/services/performance-marketing-solution.json
 * Legacy canonical: https://techbliss.in/performance-marketing-solution.html
 * New canonical:    https://techbliss.in/performance-marketing-solution
 */
import type { LandingPageData } from "@/types/landing";

export const performanceMarketingSolutionData: LandingPageData = {
    meta: {
      title: "Performance Marketing Solution | TechBliss",
      canonical: "https://techbliss.in/performance-marketing-solution",
      ogImage: "assets/img/products/performance-marketing.jpeg",
      ogTitle: "Performance Marketing Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Performance Marketing Solution",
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
          name: "Performance Marketing Solution",
          url: "https://techbliss.in/performance-marketing-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What is performance marketing?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It's paid advertising measured strictly against outcomes — cost per lead or return on ad spend — rather than reach or impressions, which look impressive but don't necessarily mean anything sold.",
              },
            },
            {
              "@type": "Question",
              name: "Which platforms do you run ads on?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Google Ads, Meta (Facebook/Instagram), and LinkedIn are the main three — which combination makes sense depends on whether you're targeting consumers or other businesses.",
              },
            },
            {
              "@type": "Question",
              name: "How do you track campaign success?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Cost per lead, return on ad spend, and conversion rate are the core numbers we optimize toward, reviewed and adjusted on an ongoing basis rather than checked once a month after budget's already spent.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Performance Marketing Solution",
        href: "/performance-marketing-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Performance Marketing Solution | TechBliss",
      body: "P e r",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Performance Marketing Solution Services",
      items: [
        {
          icon: "cog",
          title: "Pay-Per-Click (PPC) Advertising",
          body: "Pay-Per-Click (PPC) Advertising",
        },
        {
          icon: "cog",
          title: "Google Ads & Social Media Ad Campaigns",
          body: "Google Ads & Social Media Ad Campaigns",
        },
        {
          icon: "cog",
          title: "Conversion Rate Optimization (CRO)",
          body: "Conversion Rate Optimization (CRO)",
        },
        {
          icon: "cog",
          title: "Remarketing & Retargeting Strategies",
          body: "Remarketing & Retargeting Strategies",
        },
        {
          icon: "cog",
          title: "24/7 Campaign Monitoring & Optimization",
          body: "24/7 Campaign Monitoring & Optimization",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Performance Marketing Solution?",
      items: [
        {
          icon: "check",
          title: "Data-Driven Approach",
          body: "Data-Driven Approach – Optimize campaigns based on real-time insights",
        },
        {
          icon: "check",
          title: "Higher ROI",
          body: "Higher ROI – Maximize returns with conversion-focused strategies",
        },
        {
          icon: "check",
          title: "Targeted Advertising",
          body: "Targeted Advertising – Reach the right audience at the right time",
        },
        {
          icon: "check",
          title: "Scalable Growth",
          body: "Scalable Growth – Adjust budgets and strategies based on performance",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What is performance marketing?",
          answer: "It's paid advertising measured strictly against outcomes — cost per lead or return on ad spend — rather than reach or impressions, which look impressive but don't necessarily mean anything sold.",
        },
        {
          question: "Which platforms do you run ads on?",
          answer: "Google Ads, Meta (Facebook/Instagram), and LinkedIn are the main three — which combination makes sense depends on whether you're targeting consumers or other businesses.",
        },
        {
          question: "How do you track campaign success?",
          answer: "Cost per lead, return on ad spend, and conversion rate are the core numbers we optimize toward, reviewed and adjusted on an ongoing basis rather than checked once a month after budget's already spent.",
        },
      ],
    },
  };
