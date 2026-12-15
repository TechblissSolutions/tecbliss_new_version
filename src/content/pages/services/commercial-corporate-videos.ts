/**
 * Service hub content for /commercial-corporate-videos
 * Source: techbliss_v1/assets/data/services/commercial-corporate-videos.json
 * Legacy canonical: https://techbliss.in/commercial-corporate-videos.html
 * New canonical:    https://techbliss.in/commercial-corporate-videos
 */
import type { LandingPageData } from "@/types/landing";

export const commercialCorporateVideosData: LandingPageData = {
    meta: {
      title: "Commercial Corporate Videos | TechBliss",
      canonical: "https://techbliss.in/commercial-corporate-videos",
      ogImage: "assets/img/products/commercial-corporate-videos.jpeg",
      ogTitle: "Commercial Corporate Videos",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Commercial Corporate Videos",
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
          name: "Commercial Corporate Videos",
          url: "https://techbliss.in/commercial-corporate-videos",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What types of corporate videos do you produce?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Company profiles, training and onboarding videos, testimonials, and event coverage — the structure and tone are built around who's actually watching each one.",
              },
            },
            {
              "@type": "Question",
              name: "Can you help with video scriptwriting and concept development?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — script and structure come before filming, since a well-organized script does more for a corporate video's effectiveness than production polish alone.",
              },
            },
            {
              "@type": "Question",
              name: "How can commercial videos benefit my business?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A clear, well-produced video communicates faster than a written document for things like company profiles or training material, which is where this format earns its cost.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Commercial Corporate Videos",
        href: "/commercial-corporate-videos",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Commercial Corporate Videos | TechBliss",
      body: "N o t",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Commercial Corporate Videos Services",
      items: [
        {
          icon: "cog",
          title: "Corporate Branding & Promotional Videos",
          body: "Corporate Branding & Promotional Videos",
        },
        {
          icon: "cog",
          title: "Product Launch & Explainer Videos",
          body: "Product Launch & Explainer Videos",
        },
        {
          icon: "cog",
          title: "Training & Internal Communication Videos",
          body: "Training & Internal Communication Videos",
        },
        {
          icon: "cog",
          title: "Testimonial & Case Study Videos",
          body: "Testimonial & Case Study Videos",
        },
        {
          icon: "cog",
          title: "Cinematic Video Production & Editing",
          body: "Cinematic Video Production & Editing",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Commercial Corporate Videos?",
      items: [
        {
          icon: "check",
          title: "Professional Brand Image",
          body: "Professional Brand Image – Elevate your brand with high-quality corporate storytelling.",
        },
        {
          icon: "check",
          title: "Engaging & Impactful",
          body: "Engaging & Impactful – Capture audience attention with dynamic video content.",
        },
        {
          icon: "check",
          title: "Versatile Use",
          body: "Versatile Use – Perfect for marketing, training, recruitment, and corporate presentations.",
        },
        {
          icon: "check",
          title: "Multi-Platform Optimization",
          body: "Multi-Platform Optimization – Tailored videos for websites, social media, and business presentations.",
        },
        {
          icon: "check",
          title: "High Conversion Rates",
          body: "High Conversion Rates – Videos drive higher engagement and customer trust.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What types of corporate videos do you produce?",
          answer: "Company profiles, training and onboarding videos, testimonials, and event coverage — the structure and tone are built around who's actually watching each one.",
        },
        {
          question: "Can you help with video scriptwriting and concept development?",
          answer: "Yes — script and structure come before filming, since a well-organized script does more for a corporate video's effectiveness than production polish alone.",
        },
        {
          question: "How can commercial videos benefit my business?",
          answer: "A clear, well-produced video communicates faster than a written document for things like company profiles or training material, which is where this format earns its cost.",
        },
      ],
    },
  };
