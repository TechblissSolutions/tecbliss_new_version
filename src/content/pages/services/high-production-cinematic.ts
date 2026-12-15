/**
 * Service hub content for /high-production-cinematic
 * Source: techbliss_v1/assets/data/services/high-production-cinematic.json
 * Legacy canonical: https://techbliss.in/high-production-cinematic.html
 * New canonical:    https://techbliss.in/high-production-cinematic
 */
import type { LandingPageData } from "@/types/landing";

export const highProductionCinematicData: LandingPageData = {
    meta: {
      title: "High Production Cinematic | TechBliss",
      canonical: "https://techbliss.in/high-production-cinematic",
      ogImage: "assets/img/products/high-production-cinematic.jpeg",
      ogTitle: "High Production Cinematic",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "High Production Cinematic",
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
          name: "High Production Cinematic",
          url: "https://techbliss.in/high-production-cinematic",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What industries benefit from high-production cinematic content?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Luxury, real estate, tourism, and flagship product launches tend to justify this investment most — categories where the emotional impression of premium visuals directly supports the brand's positioning.",
              },
            },
            {
              "@type": "Question",
              name: "Do you handle concept development and scripting?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, full creative development including scripting, storyboarding, and direction — the concept is developed before any filming happens, not improvised on set.",
              },
            },
            {
              "@type": "Question",
              name: "Can cinematic content be optimized for different platforms?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, though we'd flag upfront if a project's goals don't actually call for this level of production — matching the investment to the actual stakes matters more than defaulting to the most premium option.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "High Production Cinematic",
        href: "/high-production-cinematic",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "High Production Cinematic | TechBliss",
      body: "T h i",
    },
    services: {
      eyebrow: "What We Offer",
      title: "High Production Cinematic Services",
      items: [
        {
          icon: "cog",
          title: "Cinematic Advertisements & Brand Films",
          body: "Cinematic Advertisements & Brand Films",
        },
        {
          icon: "cog",
          title: "4K/8K Video Production & Drone Cinematography",
          body: "4K/8K Video Production & Drone Cinematography",
        },
        {
          icon: "cog",
          title: "Advanced Motion Graphics & Visual Effects",
          body: "Advanced Motion Graphics & Visual Effects",
        },
        {
          icon: "cog",
          title: "Storyboarding, Scriptwriting & Concept Development",
          body: "Storyboarding, Scriptwriting & Concept Development",
        },
        {
          icon: "cog",
          title: "Post-Production Editing, Color Grading & Sound Design",
          body: "Post-Production Editing, Color Grading & Sound Design",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for High Production Cinematic?",
      items: [
        {
          icon: "check",
          title: "Hollywood-Level Production",
          body: "Hollywood-Level Production – Stunning visuals with professional-grade equipment and techniques.",
        },
        {
          icon: "check",
          title: "Compelling Storytelling",
          body: "Compelling Storytelling – Emotion-driven narratives that create lasting brand impressions.",
        },
        {
          icon: "check",
          title: "Multi-Platform Optimization",
          body: "Multi-Platform Optimization – Cinematic content tailored for web, social media, and broadcast.",
        },
        {
          icon: "check",
          title: "Enhanced Brand Perception",
          body: "Enhanced Brand Perception – Elevate your brand’s identity with premium visual aesthetics.",
        },
        {
          icon: "check",
          title: "High Engagement & Conversion",
          body: "High Engagement & Conversion – Visually striking content that drives audience interaction.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What industries benefit from high-production cinematic content?",
          answer: "Luxury, real estate, tourism, and flagship product launches tend to justify this investment most — categories where the emotional impression of premium visuals directly supports the brand's positioning.",
        },
        {
          question: "Do you handle concept development and scripting?",
          answer: "Yes, full creative development including scripting, storyboarding, and direction — the concept is developed before any filming happens, not improvised on set.",
        },
        {
          question: "Can cinematic content be optimized for different platforms?",
          answer: "Yes, though we'd flag upfront if a project's goals don't actually call for this level of production — matching the investment to the actual stakes matters more than defaulting to the most premium option.",
        },
      ],
    },
  };
