/**
 * Service hub content for /website-solution
 * Source: techbliss_v1/assets/data/services/website-solution.json
 * Legacy canonical: https://techbliss.in/website-solution.html
 * New canonical:    https://techbliss.in/website-solution
 */
import type { LandingPageData } from "@/types/landing";

export const websiteSolutionData: LandingPageData = {
    meta: {
      title: "Website Solution | TechBliss",
      canonical: "https://techbliss.in/website-solution",
      ogImage: "assets/img/products/website-solution.jpeg",
      ogTitle: "Website Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Website Solution",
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
          name: "Website Solution",
          url: "https://techbliss.in/website-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What types of websites do you develop?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Business and marketing sites, e-commerce stores, portfolios, and custom web applications — the technical approach differs depending on which of these you actually need.",
              },
            },
            {
              "@type": "Question",
              name: "Can you optimize our website for SEO?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — page speed, semantic HTML structure, and metadata are handled as part of the build itself, since SEO added on afterward to a poorly-structured site only goes so far.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide ongoing website maintenance?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, including security patches and updates — an unmaintained site is one of the more common ways small businesses end up compromised.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Website Solution",
        href: "/website-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Website Solution | TechBliss",
      body: "A   w",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Website Solution Services",
      items: [
        {
          icon: "cog",
          title: "Custom Website & E-Commerce Development",
          body: "Custom Website & E-Commerce Development",
        },
        {
          icon: "cog",
          title: "SEO & Digital Marketing Integration",
          body: "SEO & Digital Marketing Integration",
        },
        {
          icon: "cog",
          title: "Domain Registration & Hosting Services",
          body: "Domain Registration & Hosting Services",
        },
        {
          icon: "cog",
          title: "Website Security & SSL Implementation",
          body: "Website Security & SSL Implementation",
        },
        {
          icon: "cog",
          title: "24/7 Website Maintenance & Support",
          body: "24/7 Website Maintenance & Support",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Website Solution?",
      items: [
        {
          icon: "check",
          title: "Custom Website Design",
          body: "Custom Website Design – Tailored websites that reflect your brand identity",
        },
        {
          icon: "check",
          title: "SEO & Performance Optimization",
          body: "SEO & Performance Optimization – Enhanced visibility and faster loading times",
        },
        {
          icon: "check",
          title: "Mobile Responsiveness",
          body: "Mobile Responsiveness – Fully optimized for all devices",
        },
        {
          icon: "check",
          title: "E-Commerce Integration",
          body: "E-Commerce Integration – Secure online shopping solutions for businesses",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What types of websites do you develop?",
          answer: "Business and marketing sites, e-commerce stores, portfolios, and custom web applications — the technical approach differs depending on which of these you actually need.",
        },
        {
          question: "Can you optimize our website for SEO?",
          answer: "Yes — page speed, semantic HTML structure, and metadata are handled as part of the build itself, since SEO added on afterward to a poorly-structured site only goes so far.",
        },
        {
          question: "Do you provide ongoing website maintenance?",
          answer: "Yes, including security patches and updates — an unmaintained site is one of the more common ways small businesses end up compromised.",
        },
      ],
    },
  };
