/**
 * Service hub content for /event-marketing
 * Source: techbliss_v1/assets/data/services/event-marketing.json
 * Legacy canonical: https://techbliss.in/event-marketing.html
 * New canonical:    https://techbliss.in/event-marketing
 */
import type { LandingPageData } from "@/types/landing";

export const eventMarketingData: LandingPageData = {
    meta: {
      title: "Event Marketing Services | TechBliss",
      description: "Create unforgettable brand experiences with TechBliss's Event Marketing — strategic planning, branding, and live engagement for conferences and launches.",
      canonical: "https://techbliss.in/event-marketing",
      keywords: "event marketing, corporate events, product launches, event branding, digital event promotion, live audience engagement, influencer collaborations, TechBliss events",
      ogImage: "assets/img/products/event-marketing.jpeg",
      ogTitle: "Event Marketing Services | TechBliss Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Event Marketing Services | TechBliss Solution",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
          description: "Create unforgettable brand experiences with TechBliss's Event Marketing — strategic planning, branding, and live engagement for conferences and launches.",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Event Marketing Services | TechBliss Solution",
          url: "https://techbliss.in/event-marketing",
          description: "Create unforgettable brand experiences with TechBliss's Event Marketing — strategic planning, branding, and live engagement for conferences and launches.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What types of events do you specialize in?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Corporate conferences, product launches, and brand activations — for trade show and exhibition booths specifically, see our dedicated Exhibition Marketing service.",
              },
            },
            {
              "@type": "Question",
              name: "How can event marketing help my business?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A well-run event generates both immediate engagement and a list of genuinely interested contacts to follow up with afterward — the follow-up is where a lot of the actual value gets realized.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide post-event analytics?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, attendance, engagement, and conversion tracking feed directly into the post-event outreach plan rather than sitting in a report nobody acts on.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Event Marketing",
        href: "/event-marketing",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Event Marketing Services | TechBliss",
      body: "A   p",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Event Marketing Services",
      items: [
        {
          icon: "cog",
          title: "Event Planning & Strategy",
          body: "Event Planning & Strategy",
        },
        {
          icon: "cog",
          title: "Brand Activation & Live Experiences",
          body: "Brand Activation & Live Experiences",
        },
        {
          icon: "cog",
          title: "Social Media & Influencer Marketing",
          body: "Social Media & Influencer Marketing",
        },
        {
          icon: "cog",
          title: "Real-Time Audience Engagement",
          body: "Real-Time Audience Engagement",
        },
        {
          icon: "cog",
          title: "Post-Event Analysis & Retargeting",
          body: "Post-Event Analysis & Retargeting",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Event Marketing?",
      items: [
        {
          icon: "check",
          title: "Increased Brand Awareness",
          body: "Increased Brand Awareness – Boost visibility through dynamic event marketing strategies.",
        },
        {
          icon: "check",
          title: "Audience Engagement",
          body: "Audience Engagement – Captivate and interact with attendees effectively.",
        },
        {
          icon: "check",
          title: "Data-Driven Approach",
          body: "Data-Driven Approach – Utilize analytics to measure event success and ROI.",
        },
        {
          icon: "check",
          title: "Seamless Execution",
          body: "Seamless Execution – End-to-end event marketing solutions tailored to your goals.",
        },
        {
          icon: "check",
          title: "Innovative Promotion Techniques",
          body: "Innovative Promotion Techniques – Leverage social media, email campaigns, and influencer marketing.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What types of events do you specialize in?",
          answer: "Corporate conferences, product launches, and brand activations — for trade show and exhibition booths specifically, see our dedicated Exhibition Marketing service.",
        },
        {
          question: "How can event marketing help my business?",
          answer: "A well-run event generates both immediate engagement and a list of genuinely interested contacts to follow up with afterward — the follow-up is where a lot of the actual value gets realized.",
        },
        {
          question: "Do you provide post-event analytics?",
          answer: "Yes, attendance, engagement, and conversion tracking feed directly into the post-event outreach plan rather than sitting in a report nobody acts on.",
        },
      ],
    },
  };
