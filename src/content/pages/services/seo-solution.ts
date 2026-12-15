/**
 * Service hub content for /seo-solution
 * Source: techbliss_v1/assets/data/services/seo-solution.json
 * Legacy canonical: https://techbliss.in/seo-solution.html
 * New canonical:    https://techbliss.in/seo-solution
 */
import type { LandingPageData } from "@/types/landing";

export const seoSolutionData: LandingPageData = {
    meta: {
      title: "Seo Solution | TechBliss",
      canonical: "https://techbliss.in/seo-solution",
      ogImage: "assets/img/products/seo-solution.jpeg",
      ogTitle: "Seo Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Seo Solution",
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
          name: "Seo Solution",
          url: "https://techbliss.in/seo-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How long does it take to see SEO results?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Meaningful movement typically takes a few months rather than weeks, since search engines need to recrawl and re-evaluate a site before rankings shift — how competitive your industry is affects the timeline more than anything we control directly.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide local SEO services?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — Google Business Profile optimization and local citation consistency matter most for businesses that depend on nearby customers finding them, which local SEO specifically targets.",
              },
            },
            {
              "@type": "Question",
              name: "Can you help with e-Commerce SEO?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, including product page structure and structured data, since product pages have different SEO requirements than a typical content page.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Seo Solution",
        href: "/seo-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Seo Solution | TechBliss",
      body: "S E O",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Seo Solution Services",
      items: [
        {
          icon: "cog",
          title: "Keyword Research & Competitor Analysis",
          body: "Keyword Research & Competitor Analysis",
        },
        {
          icon: "cog",
          title: "On-Page & Off-Page SEO Optimization",
          body: "On-Page & Off-Page SEO Optimization",
        },
        {
          icon: "cog",
          title: "Technical SEO & Website Speed Optimization",
          body: "Technical SEO & Website Speed Optimization",
        },
        {
          icon: "cog",
          title: "Local SEO & Google My Business Management",
          body: "Local SEO & Google My Business Management",
        },
        {
          icon: "cog",
          title: "24/7 SEO Performance Tracking & Support",
          body: "24/7 SEO Performance Tracking & Support",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Seo Solution?",
      items: [
        {
          icon: "check",
          title: "Higher Search Rankings",
          body: "Higher Search Rankings – Improve visibility on Google, Bing, and other search engines",
        },
        {
          icon: "check",
          title: "Increased Organic Traffic",
          body: "Increased Organic Traffic – Drive targeted visitors to your website",
        },
        {
          icon: "check",
          title: "Better User Experience",
          body: "Better User Experience – Optimize website performance and usability",
        },
        {
          icon: "check",
          title: "Sustainable Growth",
          body: "Sustainable Growth – Long-term digital success with white-hat SEO strategies",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How long does it take to see SEO results?",
          answer: "Meaningful movement typically takes a few months rather than weeks, since search engines need to recrawl and re-evaluate a site before rankings shift — how competitive your industry is affects the timeline more than anything we control directly.",
        },
        {
          question: "Do you provide local SEO services?",
          answer: "Yes — Google Business Profile optimization and local citation consistency matter most for businesses that depend on nearby customers finding them, which local SEO specifically targets.",
        },
        {
          question: "Can you help with e-Commerce SEO?",
          answer: "Yes, including product page structure and structured data, since product pages have different SEO requirements than a typical content page.",
        },
      ],
    },
  };
