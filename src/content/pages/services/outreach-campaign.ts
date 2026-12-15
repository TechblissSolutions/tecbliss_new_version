/**
 * Service hub content for /outreach-campaign
 * Source: techbliss_v1/assets/data/services/outreach-campaign.json
 * Legacy canonical: https://techbliss.in/outreach-campaign.html
 * New canonical:    https://techbliss.in/outreach-campaign
 */
import type { LandingPageData } from "@/types/landing";

export const outreachCampaignData: LandingPageData = {
    meta: {
      title: "Outreach Campaign | TechBliss",
      canonical: "https://techbliss.in/outreach-campaign",
      ogImage: "assets/img/products/outreach-campaign.jpeg",
      ogTitle: "Outreach Campaign",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Outreach Campaign",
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
          name: "Outreach Campaign",
          url: "https://techbliss.in/outreach-campaign",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What industries can benefit from Outreach Campaigns?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "B2B businesses tend to see the strongest results, since outreach works best when there's a clearly defined target list of companies or roles worth reaching directly.",
              },
            },
            {
              "@type": "Question",
              name: "How do you ensure high engagement rates?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Segmented targeting and messaging relevant to each recipient's actual situation, paired with a structured follow-up sequence rather than a single message left to sink or swim on its own.",
              },
            },
            {
              "@type": "Question",
              name: "Can we track campaign performance in real-time?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, open rates, reply rates, and which messages are actually landing get tracked so the approach can be adjusted mid-campaign instead of only reviewed after it ends.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Outreach Campaign",
        href: "/outreach-campaign",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Outreach Campaign | TechBliss",
      body: "T h i",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Outreach Campaign Services",
      items: [
        {
          icon: "cog",
          title: "Personalized Email & LinkedIn Outreach",
          body: "Personalized Email & LinkedIn Outreach",
        },
        {
          icon: "cog",
          title: "Influencer & Partnership Collaborations",
          body: "Influencer & Partnership Collaborations",
        },
        {
          icon: "cog",
          title: "AI-Powered Lead Scoring & Targeting",
          body: "AI-Powered Lead Scoring & Targeting",
        },
        {
          icon: "cog",
          title: "Automated Follow-Ups & Drip Campaigns",
          body: "Automated Follow-Ups & Drip Campaigns",
        },
        {
          icon: "cog",
          title: "Performance Analytics & Campaign Optimization",
          body: "Performance Analytics & Campaign Optimization",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Outreach Campaign?",
      items: [
        {
          icon: "check",
          title: "Targeted Engagement",
          body: "Targeted Engagement – Reach the right audience with personalized communication.",
        },
        {
          icon: "check",
          title: "Multi-Channel Strategy",
          body: "Multi-Channel Strategy – Use email, social media, and influencer marketing effectively.",
        },
        {
          icon: "check",
          title: "Increased Lead Conversion",
          body: "Increased Lead Conversion – Generate high-quality leads with optimized outreach.",
        },
        {
          icon: "check",
          title: "Brand Awareness Growth",
          body: "Brand Awareness Growth – Enhance visibility through strategic campaigns.",
        },
        {
          icon: "check",
          title: "AI-Driven Insights",
          body: "AI-Driven Insights – Improve results with analytics and performance tracking.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What industries can benefit from Outreach Campaigns?",
          answer: "B2B businesses tend to see the strongest results, since outreach works best when there's a clearly defined target list of companies or roles worth reaching directly.",
        },
        {
          question: "How do you ensure high engagement rates?",
          answer: "Segmented targeting and messaging relevant to each recipient's actual situation, paired with a structured follow-up sequence rather than a single message left to sink or swim on its own.",
        },
        {
          question: "Can we track campaign performance in real-time?",
          answer: "Yes, open rates, reply rates, and which messages are actually landing get tracked so the approach can be adjusted mid-campaign instead of only reviewed after it ends.",
        },
      ],
    },
  };
