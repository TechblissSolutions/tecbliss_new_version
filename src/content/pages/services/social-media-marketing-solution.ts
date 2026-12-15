/**
 * Service hub content for /social-media-marketing-solution
 * Source: techbliss_v1/assets/data/services/social-media-marketing-solution.json
 * Legacy canonical: https://techbliss.in/social-media-marketing-solution.html
 * New canonical:    https://techbliss.in/social-media-marketing-solution
 */
import type { LandingPageData } from "@/types/landing";

export const socialMediaMarketingSolutionData: LandingPageData = {
    meta: {
      title: "Social Media Marketing Solution | TechBliss",
      canonical: "https://techbliss.in/social-media-marketing-solution",
      ogImage: "assets/img/products/social-media-marketing.jpeg",
      ogTitle: "Social Media Marketing Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Social Media Marketing Solution",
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
          name: "Social Media Marketing Solution",
          url: "https://techbliss.in/social-media-marketing-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Which social media platforms do you manage?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Facebook, Instagram, LinkedIn, Pinterest, and YouTube — though we'd rather run two platforms well than five poorly, so we start by narrowing to where your actual audience spends time.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide paid advertising services?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Paid campaigns are handled under our Performance Marketing service specifically, since paid acquisition and organic content strategy need different metrics and different planning.",
              },
            },
            {
              "@type": "Question",
              name: "How do you measure social media success?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Engagement and follower growth matter, but we weight actual outcomes — website clicks, inquiries, saved posts — more heavily than vanity metrics that look good without driving anything.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Social Media Marketing Solution",
        href: "/social-media-marketing-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Social Media Marketing Solution | TechBliss",
      body: "A   b",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Social Media Marketing Solution Services",
      items: [
        {
          icon: "cog",
          title: "Social Media Account Setup & Management",
          body: "Social Media Account Setup & Management",
        },
        {
          icon: "cog",
          title: "Content Creation (Posts, Graphics, Videos)",
          body: "Content Creation (Posts, Graphics, Videos)",
        },
        {
          icon: "cog",
          title: "Paid Advertising (Facebook, Instagram, LinkedIn, Twitter)",
          body: "Paid Advertising (Facebook, Instagram, LinkedIn, Twitter)",
        },
        {
          icon: "cog",
          title: "Influencer & Community Engagement Strategies",
          body: "Influencer & Community Engagement Strategies",
        },
        {
          icon: "cog",
          title: "24/7 Monitoring & Performance Analytics",
          body: "24/7 Monitoring & Performance Analytics",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Social Media Marketing Solution?",
      items: [
        {
          icon: "check",
          title: "Increased Brand Awareness",
          body: "Increased Brand Awareness – Expand your reach on social media platforms",
        },
        {
          icon: "check",
          title: "Higher Engagement",
          body: "Higher Engagement – Build strong relationships with your target audience",
        },
        {
          icon: "check",
          title: "Lead Generation",
          body: "Lead Generation – Drive more sales and inquiries through targeted campaigns",
        },
        {
          icon: "check",
          title: "Analytics & Optimization",
          body: "Analytics & Optimization – Track performance and improve results",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "Which social media platforms do you manage?",
          answer: "Facebook, Instagram, LinkedIn, Pinterest, and YouTube — though we'd rather run two platforms well than five poorly, so we start by narrowing to where your actual audience spends time.",
        },
        {
          question: "Do you provide paid advertising services?",
          answer: "Paid campaigns are handled under our Performance Marketing service specifically, since paid acquisition and organic content strategy need different metrics and different planning.",
        },
        {
          question: "How do you measure social media success?",
          answer: "Engagement and follower growth matter, but we weight actual outcomes — website clicks, inquiries, saved posts — more heavily than vanity metrics that look good without driving anything.",
        },
      ],
    },
  };
