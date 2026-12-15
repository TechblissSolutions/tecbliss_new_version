/**
 * Service hub content for /print-media-marketing
 * Source: techbliss_v1/assets/data/services/print-media-marketing.json
 * Legacy canonical: https://techbliss.in/print-media-marketing.html
 * New canonical:    https://techbliss.in/print-media-marketing
 */
import type { LandingPageData } from "@/types/landing";

export const printMediaMarketingData: LandingPageData = {
    meta: {
      title: "Print & Media Marketing Services | TechBliss",
      description: "Boost brand visibility with TechBliss's print media marketing — newspaper ads, brochures, flyers, and catalogs designed and distributed for impact.",
      canonical: "https://techbliss.in/print-media-marketing",
      keywords: "print media marketing, print advertising, brochures, flyers, catalogs, newspaper ads, magazine ads, direct mail, business collateral, TechBliss print services",
      ogImage: "assets/img/products/print-media-marketing.jpeg",
      ogTitle: "Print Media Marketing Services | TechBliss Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Print Media Marketing Services | TechBliss Solution",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
          description: "Boost brand visibility with TechBliss's print media marketing — newspaper ads, brochures, flyers, and catalogs designed and distributed for impact.",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Print Media Marketing Services | TechBliss Solution",
          url: "https://techbliss.in/print-media-marketing",
          description: "Boost brand visibility with TechBliss's print media marketing — newspaper ads, brochures, flyers, and catalogs designed and distributed for impact.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What industries benefit from Print Media Marketing?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Retail, real estate, healthcare, and hospitality tend to see the strongest returns, especially for local or older audiences that respond well to physical materials.",
              },
            },
            {
              "@type": "Question",
              name: "Can you handle both design and printing?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — design and print production are handled together, so the final printed piece matches the design intent rather than losing quality in production.",
              },
            },
            {
              "@type": "Question",
              name: "How does Print Media complement digital marketing?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A QR code or a specific landing page URL on a printed piece bridges the two, letting print reach a physical, local audience while still generating a measurable digital response.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Print Media Marketing",
        href: "/print-media-marketing",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Print & Media Marketing Services | TechBliss",
      body: "A   p",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Print Media Marketing Services",
      items: [
        {
          icon: "cog",
          title: "Newspaper & Magazine Advertisements",
          body: "Newspaper & Magazine Advertisements",
        },
        {
          icon: "cog",
          title: "Brochures, Flyers & Business Cards Design",
          body: "Brochures, Flyers & Business Cards Design",
        },
        {
          icon: "cog",
          title: "Product Catalogs & Corporate Branding Materials",
          body: "Product Catalogs & Corporate Branding Materials",
        },
        {
          icon: "cog",
          title: "Direct Mail Marketing & Bulk Printing",
          body: "Direct Mail Marketing & Bulk Printing",
        },
        {
          icon: "cog",
          title: "Billboards, Posters & Outdoor Advertising",
          body: "Billboards, Posters & Outdoor Advertising",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Print Media Marketing?",
      items: [
        {
          icon: "check",
          title: "High Brand Credibility",
          body: "High Brand Credibility – Print media builds trust and lasting brand recognition.",
        },
        {
          icon: "check",
          title: "Targeted Marketing",
          body: "Targeted Marketing – Reach specific demographics through strategic placements.",
        },
        {
          icon: "check",
          title: "Tangible & Engaging",
          body: "Tangible & Engaging – Physical marketing materials leave a stronger impression.",
        },
        {
          icon: "check",
          title: "Custom Designs",
          body: "Custom Designs – Professionally designed brochures, flyers, and catalogs.",
        },
        {
          icon: "check",
          title: "Seamless Integration",
          body: "Seamless Integration – Combine print campaigns with digital marketing for higher ROI.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What industries benefit from Print Media Marketing?",
          answer: "Retail, real estate, healthcare, and hospitality tend to see the strongest returns, especially for local or older audiences that respond well to physical materials.",
        },
        {
          question: "Can you handle both design and printing?",
          answer: "Yes — design and print production are handled together, so the final printed piece matches the design intent rather than losing quality in production.",
        },
        {
          question: "How does Print Media complement digital marketing?",
          answer: "A QR code or a specific landing page URL on a printed piece bridges the two, letting print reach a physical, local audience while still generating a measurable digital response.",
        },
      ],
    },
  };
