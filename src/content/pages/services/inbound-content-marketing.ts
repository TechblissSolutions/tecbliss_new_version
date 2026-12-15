/**
 * Service hub content for /inbound-content-marketing
 * Source: techbliss_v1/assets/data/services/inbound-content-marketing.json
 * Legacy canonical: https://techbliss.in/inbound-content-marketing.html
 * New canonical:    https://techbliss.in/inbound-content-marketing
 */
import type { LandingPageData } from "@/types/landing";

export const inboundContentMarketingData: LandingPageData = {
    meta: {
      title: "Inbound Content Marketing | TechBliss",
      canonical: "https://techbliss.in/inbound-content-marketing",
      ogImage: "assets/img/products/inbound-content-marketing.jpeg",
      ogTitle: "Inbound Content Marketing",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Inbound Content Marketing",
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
          name: "Inbound Content Marketing",
          url: "https://techbliss.in/inbound-content-marketing",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How does inbound content marketing drive business growth?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "By answering the questions your prospective customers are already searching for, content builds trust and organic traffic that compounds over time rather than disappearing the moment a campaign budget runs out.",
              },
            },
            {
              "@type": "Question",
              name: "What types of content do you create?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Blog articles, guides, whitepapers, and lead magnets — the format depends on which best demonstrates real expertise on a given topic rather than defaulting to one content type across everything.",
              },
            },
            {
              "@type": "Question",
              name: "Can inbound content marketing help with lead generation?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — well-targeted content is one of the more efficient lead-generation channels precisely because it earns attention rather than interrupting for it, though it works on a longer timeline than paid campaigns.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Inbound Content Marketing",
        href: "/inbound-content-marketing",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Inbound Content Marketing | TechBliss",
      body: "W h e",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Inbound Content Marketing Services",
      items: [
        {
          icon: "cog",
          title: "SEO-Optimized Blog Writing & Article Creation",
          body: "SEO-Optimized Blog Writing & Article Creation",
        },
        {
          icon: "cog",
          title: "Video Content Production for Engagement & Awareness",
          body: "Video Content Production for Engagement & Awareness",
        },
        {
          icon: "cog",
          title: "eBooks, Whitepapers & Lead Magnet Content Creation",
          body: "eBooks, Whitepapers & Lead Magnet Content Creation",
        },
        {
          icon: "cog",
          title: "Email & Social Media Content Strategy for Lead Nurturing",
          body: "Email & Social Media Content Strategy for Lead Nurturing",
        },
        {
          icon: "cog",
          title: "AI-Powered Content Analysis & Performance Tracking",
          body: "AI-Powered Content Analysis & Performance Tracking",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Inbound Content Marketing?",
      items: [
        {
          icon: "check",
          title: "Increased Organic Traffic",
          body: "Increased Organic Traffic – SEO-optimized content that ranks higher in search engines.",
        },
        {
          icon: "check",
          title: "Enhanced Brand Authority",
          body: "Enhanced Brand Authority – Position your brand as a thought leader in your industry.",
        },
        {
          icon: "check",
          title: "Lead Nurturing & Engagement",
          body: "Lead Nurturing & Engagement – Convert visitors into loyal customers with valuable content.",
        },
        {
          icon: "check",
          title: "Multi-Platform Reach",
          body: "Multi-Platform Reach – Distribute content across blogs, social media, email, and more.",
        },
        {
          icon: "check",
          title: "Data-Driven Optimization",
          body: "Data-Driven Optimization – Improve content strategy with performance analytics and insights.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How does inbound content marketing drive business growth?",
          answer: "By answering the questions your prospective customers are already searching for, content builds trust and organic traffic that compounds over time rather than disappearing the moment a campaign budget runs out.",
        },
        {
          question: "What types of content do you create?",
          answer: "Blog articles, guides, whitepapers, and lead magnets — the format depends on which best demonstrates real expertise on a given topic rather than defaulting to one content type across everything.",
        },
        {
          question: "Can inbound content marketing help with lead generation?",
          answer: "Yes — well-targeted content is one of the more efficient lead-generation channels precisely because it earns attention rather than interrupting for it, though it works on a longer timeline than paid campaigns.",
        },
      ],
    },
  };
