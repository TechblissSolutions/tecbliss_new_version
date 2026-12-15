/**
 * Service hub content for /conversion-rate-optimization
 * Source: techbliss_v1/assets/data/services/conversion-rate-optimization.json
 * Legacy canonical: https://techbliss.in/conversion-rate-optimization.html
 * New canonical:    https://techbliss.in/conversion-rate-optimization
 */
import type { LandingPageData } from "@/types/landing";

export const conversionRateOptimizationData: LandingPageData = {
    meta: {
      title: "Conversion Rate Optimization | TechBliss",
      canonical: "https://techbliss.in/conversion-rate-optimization",
      ogImage: "assets/img/products/conversion-rate-optimization.jpeg",
      ogTitle: "Conversion Rate Optimization",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Conversion Rate Optimization",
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
          name: "Conversion Rate Optimization",
          url: "https://techbliss.in/conversion-rate-optimization",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What is Conversion Rate Optimization (CRO)?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It's the practice of improving what percentage of your existing visitors take a desired action — filling out a form, completing a purchase — based on observed behavior rather than guesswork about what might work better.",
              },
            },
            {
              "@type": "Question",
              name: "How does A/B testing improve conversions?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It replaces opinion with evidence — two versions of a page run simultaneously, and the one that actually performs better with real visitors wins, rather than whichever version looked better in a meeting.",
              },
            },
            {
              "@type": "Question",
              name: "Can CRO work for eCommerce and service-based businesses?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, though what counts as a 'conversion' differs — a completed purchase for e-commerce versus a booked consultation for a service business — so the specific pages and tests we prioritize depend on that distinction.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Conversion Rate Optimization",
        href: "/conversion-rate-optimization",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Conversion Rate Optimization | TechBliss",
      body: "E v e",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Conversion Rate Optimization Services",
      items: [
        {
          icon: "cog",
          title: "Landing Page Design & Optimization",
          body: "Landing Page Design & Optimization",
        },
        {
          icon: "cog",
          title: "A/B Testing & Split Testing Strategies",
          body: "A/B Testing & Split Testing Strategies",
        },
        {
          icon: "cog",
          title: "Heatmap Analysis & User Behavior Tracking",
          body: "Heatmap Analysis & User Behavior Tracking",
        },
        {
          icon: "cog",
          title: "Sales Funnel Optimization & Lead Flow Analysis",
          body: "Sales Funnel Optimization & Lead Flow Analysis",
        },
        {
          icon: "cog",
          title: "AI-Powered Analytics & Performance Monitoring",
          body: "AI-Powered Analytics & Performance Monitoring",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Conversion Rate Optimization?",
      items: [
        {
          icon: "check",
          title: "Higher Conversion Rates",
          body: "Higher Conversion Rates – Optimize user journeys for better engagement and conversions.",
        },
        {
          icon: "check",
          title: "A/B Testing & Experimentation",
          body: "A/B Testing & Experimentation – Test variations to improve performance and maximize ROI.",
        },
        {
          icon: "check",
          title: "Landing Page Optimization",
          body: "Landing Page Optimization – Improve design, content, and CTAs for better results.",
        },
        {
          icon: "check",
          title: "Data-Driven Decision Making",
          body: "Data-Driven Decision Making – Leverage analytics and AI-driven insights.",
        },
        {
          icon: "check",
          title: "Funnel Optimization",
          body: "Funnel Optimization – Refine each stage of the sales funnel for higher efficiency.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What is Conversion Rate Optimization (CRO)?",
          answer: "It's the practice of improving what percentage of your existing visitors take a desired action — filling out a form, completing a purchase — based on observed behavior rather than guesswork about what might work better.",
        },
        {
          question: "How does A/B testing improve conversions?",
          answer: "It replaces opinion with evidence — two versions of a page run simultaneously, and the one that actually performs better with real visitors wins, rather than whichever version looked better in a meeting.",
        },
        {
          question: "Can CRO work for eCommerce and service-based businesses?",
          answer: "Yes, though what counts as a 'conversion' differs — a completed purchase for e-commerce versus a booked consultation for a service business — so the specific pages and tests we prioritize depend on that distinction.",
        },
      ],
    },
  };
