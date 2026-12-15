/**
 * Service hub content for /graphics-solution
 * Source: techbliss_v1/assets/data/services/graphics-solution.json
 * Legacy canonical: https://techbliss.in/graphics-solution.html
 * New canonical:    https://techbliss.in/graphics-solution
 */
import type { LandingPageData } from "@/types/landing";

export const graphicsSolutionData: LandingPageData = {
    meta: {
      title: "Graphics Solution | TechBliss",
      canonical: "https://techbliss.in/graphics-solution",
      ogImage: "assets/img/products/graphics-solution.jpeg",
      ogTitle: "Graphics Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Graphics Solution",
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
          name: "Graphics Solution",
          url: "https://techbliss.in/graphics-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What types of graphic design services do you offer?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Logo and brand identity, social media graphics, UI/UX design, and print or presentation materials — all built from the same underlying brand system so nothing looks disconnected from the rest.",
              },
            },
            {
              "@type": "Question",
              name: "Can you create graphics tailored to our brand guidelines?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — if brand guidelines already exist we work within them; if they don't, we help establish them as part of the project so future materials have something consistent to follow.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide unlimited revisions on designs?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "We include multiple rounds of revisions to get the direction right, since the goal is a design the business is actually confident using everywhere, not just one that technically meets the brief.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Graphics Solution",
        href: "/graphics-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Graphics Solution | TechBliss",
      body: "A   b",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Graphics Solution Services",
      items: [
        {
          icon: "cog",
          title: "Logo & Brand Identity Design",
          body: "Logo & Brand Identity Design",
        },
        {
          icon: "cog",
          title: "Social Media & Marketing Graphics",
          body: "Social Media & Marketing Graphics",
        },
        {
          icon: "cog",
          title: "UI/UX Design for Websites & Apps",
          body: "UI/UX Design for Websites & Apps",
        },
        {
          icon: "cog",
          title: "Corporate Presentations & Infographics",
          body: "Corporate Presentations & Infographics",
        },
        {
          icon: "cog",
          title: "24/7 Graphic Design Support & Revisions",
          body: "24/7 Graphic Design Support & Revisions",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Graphics Solution?",
      items: [
        {
          icon: "check",
          title: "Brand Identity",
          body: "Brand Identity – Create a unique and recognizable brand presence",
        },
        {
          icon: "check",
          title: "Engaging Visuals",
          body: "Engaging Visuals – High-quality graphics that capture audience attention",
        },
        {
          icon: "check",
          title: "Marketing Impact",
          body: "Marketing Impact – Enhance social media, ads, and print materials",
        },
        {
          icon: "check",
          title: "Custom Designs",
          body: "Custom Designs – Tailored graphics that fit your business needs",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What types of graphic design services do you offer?",
          answer: "Logo and brand identity, social media graphics, UI/UX design, and print or presentation materials — all built from the same underlying brand system so nothing looks disconnected from the rest.",
        },
        {
          question: "Can you create graphics tailored to our brand guidelines?",
          answer: "Yes — if brand guidelines already exist we work within them; if they don't, we help establish them as part of the project so future materials have something consistent to follow.",
        },
        {
          question: "Do you provide unlimited revisions on designs?",
          answer: "We include multiple rounds of revisions to get the direction right, since the goal is a design the business is actually confident using everywhere, not just one that technically meets the brief.",
        },
      ],
    },
  };
