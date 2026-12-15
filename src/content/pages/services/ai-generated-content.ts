/**
 * Service hub content for /ai-generated-content
 * Source: techbliss_v1/assets/data/services/ai-generated-content.json
 * Legacy canonical: https://techbliss.in/ai-generated-content.html
 * New canonical:    https://techbliss.in/ai-generated-content
 */
import type { LandingPageData } from "@/types/landing";

export const aiGeneratedContentData: LandingPageData = {
    meta: {
      title: "Ai Generated Content | TechBliss",
      canonical: "https://techbliss.in/ai-generated-content",
      ogImage: "assets/img/products/ai-generated-content.jpeg",
      ogTitle: "Ai Generated Content",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Ai Generated Content",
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
          name: "Ai Generated Content",
          url: "https://techbliss.in/ai-generated-content",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Can AI-generated songs be customized for different industries?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — custom compositions are produced for advertisements, branding, and entertainment use, matched to whatever style and tone the project calls for.",
              },
            },
            {
              "@type": "Question",
              name: "How does AI improve photo and video quality?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "AI tools enhance resolution, remove imperfections, and apply consistent artistic styles, producing polished output faster than manual editing alone.",
              },
            },
            {
              "@type": "Question",
              name: "What are the usage rights for AI-generated content?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Copyright law around AI-generated content is still evolving and varies by jurisdiction and how the content is created — we'll walk through what that means for your specific project rather than giving a blanket guarantee that doesn't reflect the actual legal landscape.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Ai Generated Content",
        href: "/ai-generated-content",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Ai Generated Content | TechBliss",
      body: "N o t",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Ai Generated Content Services",
      items: [
        {
          icon: "cog",
          title: "AI-Composed Music & Background Scores",
          body: "AI-Composed Music & Background Scores",
        },
        {
          icon: "cog",
          title: "AI-Enhanced Photo Editing & Custom Artwork",
          body: "AI-Enhanced Photo Editing & Custom Artwork",
        },
        {
          icon: "cog",
          title: "AI-Powered Video Generation & Animation",
          body: "AI-Powered Video Generation & Animation",
        },
        {
          icon: "cog",
          title: "Style & Tone Customization for Branding",
          body: "Style & Tone Customization for Branding",
        },
        {
          icon: "cog",
          title: "Multi-Platform Optimization (Social Media, Ads, Marketing)",
          body: "Multi-Platform Optimization (Social Media, Ads, Marketing)",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Ai Generated Content?",
      items: [
        {
          icon: "check",
          title: "Fast & Scalable Content Creation",
          body: "Fast & Scalable Content Creation – Generate media content in minutes with AI.",
        },
        {
          icon: "check",
          title: "Unique & Customizable",
          body: "Unique & Customizable – Tailored songs, images, and videos that match brand identity.",
        },
        {
          icon: "check",
          title: "Cost-Effective",
          body: "Cost-Effective – Reduce production costs while maintaining high-quality outputs.",
        },
        {
          icon: "check",
          title: "AI-Powered Creativity",
          body: "AI-Powered Creativity – Advanced algorithms generate engaging, trend-driven content.",
        },
        {
          icon: "check",
          title: "Seamless Integration",
          body: "Seamless Integration – Content optimized for social media, websites, and digital ads.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "Can AI-generated songs be customized for different industries?",
          answer: "Yes — custom compositions are produced for advertisements, branding, and entertainment use, matched to whatever style and tone the project calls for.",
        },
        {
          question: "How does AI improve photo and video quality?",
          answer: "AI tools enhance resolution, remove imperfections, and apply consistent artistic styles, producing polished output faster than manual editing alone.",
        },
        {
          question: "What are the usage rights for AI-generated content?",
          answer: "Copyright law around AI-generated content is still evolving and varies by jurisdiction and how the content is created — we'll walk through what that means for your specific project rather than giving a blanket guarantee that doesn't reflect the actual legal landscape.",
        },
      ],
    },
  };
