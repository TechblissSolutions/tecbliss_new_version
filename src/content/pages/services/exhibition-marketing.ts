/**
 * Service hub content for /exhibition-marketing
 * Source: techbliss_v1/assets/data/services/exhibition-marketing.json
 * Legacy canonical: https://techbliss.in/exhibition-marketing.html
 * New canonical:    https://techbliss.in/exhibition-marketing
 */
import type { LandingPageData } from "@/types/landing";

export const exhibitionMarketingData: LandingPageData = {
    meta: {
      title: "Exhibition & Trade Show Marketing | TechBliss",
      description: "Stand out at trade shows with TechBliss's Exhibition Marketing — booth design, branding, digital promos, and interactive experiences that drive leads.",
      canonical: "https://techbliss.in/exhibition-marketing",
      keywords: "exhibition marketing, trade show marketing, expo booth design, booth branding, exhibition promotions, interactive booth experiences, lead generation, TechBliss exhibition services",
      ogImage: "assets/img/products/exhibition-marketing.jpeg",
      ogTitle: "Exhibition Marketing Services | TechBliss Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Exhibition Marketing Services | TechBliss Solution",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
          description: "Stand out at trade shows with TechBliss's Exhibition Marketing — booth design, branding, digital promos, and interactive experiences that drive leads.",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Exhibition Marketing Services | TechBliss Solution",
          url: "https://techbliss.in/exhibition-marketing",
          description: "Stand out at trade shows with TechBliss's Exhibition Marketing — booth design, branding, digital promos, and interactive experiences that drive leads.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How do you ensure a successful exhibition marketing campaign?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A booth design that stops the right people, plus a lead capture and follow-up process that actually gets used after the show — most exhibition marketing fails on the follow-up, not the booth itself.",
              },
            },
            {
              "@type": "Question",
              name: "Do you offer customized booth design services?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, booth design is built around your specific brand and the space and budget available for a given show.",
              },
            },
            {
              "@type": "Question",
              name: "How do you measure the success of an exhibition marketing campaign?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Footfall and engagement matter, but qualified leads captured and follow-up conversion rate are the numbers that actually reflect ROI.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Exhibition Marketing",
        href: "/exhibition-marketing",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Exhibition & Trade Show Marketing | TechBliss",
      body: "A   t",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Exhibition Marketing Services",
      items: [
        {
          icon: "cog",
          title: "Custom Exhibition Booth Design",
          body: "Custom Exhibition Booth Design",
        },
        {
          icon: "cog",
          title: "Promotional Campaigns & Branding",
          body: "Promotional Campaigns & Branding",
        },
        {
          icon: "cog",
          title: "Interactive Demos & Engagement Activities",
          body: "Interactive Demos & Engagement Activities",
        },
        {
          icon: "cog",
          title: "Social Media & Digital Promotions",
          body: "Social Media & Digital Promotions",
        },
        {
          icon: "cog",
          title: "Post-Event Follow-Ups & Lead Nurturing",
          body: "Post-Event Follow-Ups & Lead Nurturing",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Exhibition Marketing?",
      items: [
        {
          icon: "check",
          title: "High Visibility",
          body: "High Visibility – Get noticed with an impactful exhibition presence.",
        },
        {
          icon: "check",
          title: "Lead Generation",
          body: "Lead Generation – Capture potential clients through strategic booth marketing.",
        },
        {
          icon: "check",
          title: "Immersive Experience",
          body: "Immersive Experience – Engage attendees with interactive displays and demos.",
        },
        {
          icon: "check",
          title: "End-to-End Management",
          body: "End-to-End Management – From setup to post-event follow-ups, we handle it all.",
        },
        {
          icon: "check",
          title: "Data-Driven Insights",
          body: "Data-Driven Insights – Optimize your exhibition marketing with performance tracking.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How do you ensure a successful exhibition marketing campaign?",
          answer: "A booth design that stops the right people, plus a lead capture and follow-up process that actually gets used after the show — most exhibition marketing fails on the follow-up, not the booth itself.",
        },
        {
          question: "Do you offer customized booth design services?",
          answer: "Yes, booth design is built around your specific brand and the space and budget available for a given show.",
        },
        {
          question: "How do you measure the success of an exhibition marketing campaign?",
          answer: "Footfall and engagement matter, but qualified leads captured and follow-up conversion rate are the numbers that actually reflect ROI.",
        },
      ],
    },
  };
