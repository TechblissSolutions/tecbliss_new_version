/**
 * Service hub content for /celebrity-influencer-collaborations
 * Source: techbliss_v1/assets/data/services/celebrity-influencer-collaborations.json
 * Legacy canonical: https://techbliss.in/celebrity-influencer-collaborations.html
 * New canonical:    https://techbliss.in/celebrity-influencer-collaborations
 */
import type { LandingPageData } from "@/types/landing";

export const celebrityInfluencerCollaborationsData: LandingPageData = {
    meta: {
      title: "Celebrity Influencer Collaborations | TechBliss",
      canonical: "https://techbliss.in/celebrity-influencer-collaborations",
      ogImage: "assets/img/products/celebrity-influencer.jpeg",
      ogTitle: "Celebrity Influencer Collaborations",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Celebrity Influencer Collaborations",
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
          name: "Celebrity Influencer Collaborations",
          url: "https://techbliss.in/celebrity-influencer-collaborations",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How do you select the right influencers or celebrities for my brand?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Audience overlap with your actual target customer is the first filter, ahead of follower count — a smaller, relevant audience typically outperforms a large but disconnected one.",
              },
            },
            {
              "@type": "Question",
              name: "Which platforms are best for influencer collaborations?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Depends entirely on where your specific audience already spends time — Instagram and YouTube suit different campaign types than LinkedIn does.",
              },
            },
            {
              "@type": "Question",
              name: "How do you measure the success of influencer collaborations?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Engagement and reach matter, but conversions and actual attributable traffic are weighted more heavily, since a high-reach post that drives no action isn't the goal.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Celebrity Influencer Collaborations",
        href: "/celebrity-influencer-collaborations",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Celebrity Influencer Collaborations | TechBliss",
      body: "W h e",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Celebrity Influencer Collaborations Services",
      items: [
        {
          icon: "cog",
          title: "Influencer & Celebrity Partnerships",
          body: "Influencer & Celebrity Partnerships",
        },
        {
          icon: "cog",
          title: "Sponsored Social Media Campaigns",
          body: "Sponsored Social Media Campaigns",
        },
        {
          icon: "cog",
          title: "Live Streams, Webinars, & Product Launches",
          body: "Live Streams, Webinars, & Product Launches",
        },
        {
          icon: "cog",
          title: "Brand Endorsements & Collaborations",
          body: "Brand Endorsements & Collaborations",
        },
        {
          icon: "cog",
          title: "Performance Tracking & ROI Analysis",
          body: "Performance Tracking & ROI Analysis",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Celebrity Influencer Collaborations?",
      items: [
        {
          icon: "check",
          title: "Massive Reach",
          body: "Massive Reach – Tap into a celebrity's or influencer’s audience to expand brand visibility.",
        },
        {
          icon: "check",
          title: "Enhanced Credibility",
          body: "Enhanced Credibility – Build trust with endorsements from trusted public figures.",
        },
        {
          icon: "check",
          title: "High Engagement",
          body: "High Engagement – Drive audience interaction and conversions through influencer content.",
        },
        {
          icon: "check",
          title: "Multi-Platform Exposure",
          body: "Multi-Platform Exposure – Leverage Instagram, YouTube, TikTok, and more.",
        },
        {
          icon: "check",
          title: "Targeted Campaigns",
          body: "Targeted Campaigns – Connect with the right audience through relevant influencers.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How do you select the right influencers or celebrities for my brand?",
          answer: "Audience overlap with your actual target customer is the first filter, ahead of follower count — a smaller, relevant audience typically outperforms a large but disconnected one.",
        },
        {
          question: "Which platforms are best for influencer collaborations?",
          answer: "Depends entirely on where your specific audience already spends time — Instagram and YouTube suit different campaign types than LinkedIn does.",
        },
        {
          question: "How do you measure the success of influencer collaborations?",
          answer: "Engagement and reach matter, but conversions and actual attributable traffic are weighted more heavily, since a high-reach post that drives no action isn't the goal.",
        },
      ],
    },
  };
