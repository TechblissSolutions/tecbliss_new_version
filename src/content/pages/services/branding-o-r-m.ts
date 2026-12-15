/**
 * Service hub content for /branding-o-r-m
 * Source: techbliss_v1/assets/data/services/branding-o-r-m.json
 * Legacy canonical: https://techbliss.in/branding-o-r-m.html
 * New canonical:    https://techbliss.in/branding-o-r-m
 */
import type { LandingPageData } from "@/types/landing";

export const brandingORMData: LandingPageData = {
    meta: {
      title: "Branding O R M | TechBliss",
      canonical: "https://techbliss.in/branding-o-r-m",
      ogImage: "assets/img/products/branding-orm.jpeg",
      ogTitle: "Branding O R M",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Branding O R M",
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
          name: "Branding O R M",
          url: "https://techbliss.in/branding-o-r-m",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Why is Online Reputation Management (ORM) important?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Most customers check reviews before making a decision — an unaddressed negative review sitting at the top of search results costs more business than the original complaint did.",
              },
            },
            {
              "@type": "Question",
              name: "How can branding improve my business growth?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A consistent, well-defined brand identity makes a business more memorable and trustworthy at first glance, which matters most when a prospective customer is comparing you against competitors.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide crisis management for negative reviews?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, including monitoring for new negative mentions and drafting professional responses quickly, since how fast and how well a business responds matters as much as the response itself.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Branding O R M",
        href: "/branding-o-r-m",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Branding O R M | TechBliss",
      body: "B r a",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Branding O R M Services",
      items: [
        {
          icon: "cog",
          title: "Brand Strategy & Positioning",
          body: "Brand Strategy & Positioning",
        },
        {
          icon: "cog",
          title: "Logo Design & Brand Identity Development",
          body: "Logo Design & Brand Identity Development",
        },
        {
          icon: "cog",
          title: "Social Media Reputation Management",
          body: "Social Media Reputation Management",
        },
        {
          icon: "cog",
          title: "Online Review & Feedback Monitoring",
          body: "Online Review & Feedback Monitoring",
        },
        {
          icon: "cog",
          title: "Crisis Management & Damage Control",
          body: "Crisis Management & Damage Control",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Branding O R M?",
      items: [
        {
          icon: "check",
          title: "Strong Brand Identity",
          body: "Strong Brand Identity – Develop a recognizable and impactful brand presence.",
        },
        {
          icon: "check",
          title: "Reputation Protection",
          body: "Reputation Protection – Proactively manage online reviews and feedback.",
        },
        {
          icon: "check",
          title: "Crisis Management",
          body: "Crisis Management – Address negative publicity and protect brand image.",
        },
        {
          icon: "check",
          title: "Increased Customer Trust",
          body: "Increased Customer Trust – Build credibility with a positive online reputation.",
        },
        {
          icon: "check",
          title: "Multi-Platform Monitoring",
          body: "Multi-Platform Monitoring – Track brand mentions across social media and search engines.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "Why is Online Reputation Management (ORM) important?",
          answer: "Most customers check reviews before making a decision — an unaddressed negative review sitting at the top of search results costs more business than the original complaint did.",
        },
        {
          question: "How can branding improve my business growth?",
          answer: "A consistent, well-defined brand identity makes a business more memorable and trustworthy at first glance, which matters most when a prospective customer is comparing you against competitors.",
        },
        {
          question: "Do you provide crisis management for negative reviews?",
          answer: "Yes, including monitoring for new negative mentions and drafting professional responses quickly, since how fast and how well a business responds matters as much as the response itself.",
        },
      ],
    },
  };
