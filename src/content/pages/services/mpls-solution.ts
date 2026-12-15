/**
 * Service hub content for /mpls-solution
 * Source: techbliss_v1/assets/data/services/mpls-solution.json
 * Legacy canonical: https://techbliss.in/mpls-solution.html
 * New canonical:    https://techbliss.in/mpls-solution
 */
import type { LandingPageData } from "@/types/landing";

export const mplsSolutionData: LandingPageData = {
    meta: {
      title: "Mpls Solution | TechBliss",
      canonical: "https://techbliss.in/mpls-solution",
      ogImage: "assets/img/products/mpls.jpeg",
      ogTitle: "Mpls Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Mpls Solution",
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
          name: "Mpls Solution",
          url: "https://techbliss.in/mpls-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What is MPLS, and how does it improve network performance?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It's a private network architecture connecting multiple business locations with traffic prioritization built in, so critical applications like VoIP get priority over less time-sensitive data transfers.",
              },
            },
            {
              "@type": "Question",
              name: "Is MPLS suitable for cloud and VoIP applications?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — the low, consistent latency and QoS prioritization are exactly what real-time applications like VoIP and video conferencing benefit from most.",
              },
            },
            {
              "@type": "Question",
              name: "Can MPLS support multiple branch offices?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, that's the core use case — connecting several locations into one private network is where MPLS makes more sense than managing individual point-to-point connections.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Mpls Solution",
        href: "/mpls-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Mpls Solution | TechBliss",
      body: "W h e",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Mpls Solution Services",
      items: [
        {
          icon: "cog",
          title: "Private & Secure MPLS Network Architecture",
          body: "Private & Secure MPLS Network Architecture",
        },
        {
          icon: "cog",
          title: "Quality of Service (QoS) for Traffic Prioritization",
          body: "Quality of Service (QoS) for Traffic Prioritization",
        },
        {
          icon: "cog",
          title: "Seamless Multi-Branch Office Connectivity",
          body: "Seamless Multi-Branch Office Connectivity",
        },
        {
          icon: "cog",
          title: "Low-Latency & High-Speed Data Transfer",
          body: "Low-Latency & High-Speed Data Transfer",
        },
        {
          icon: "cog",
          title: "24/7 Network Monitoring & Technical Support",
          body: "24/7 Network Monitoring & Technical Support",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Mpls Solution?",
      items: [
        {
          icon: "check",
          title: "High-Speed & Low Latency",
          body: "High-Speed & Low Latency – Ensure fast and uninterrupted connectivity.",
        },
        {
          icon: "check",
          title: "Enhanced Security",
          body: "Enhanced Security – Private network architecture for secure data transfer.",
        },
        {
          icon: "check",
          title: "Seamless Multi-Site Connectivity",
          body: "Seamless Multi-Site Connectivity – Connect branch offices with a reliable WAN.",
        },
        {
          icon: "check",
          title: "Optimized Traffic Routing",
          body: "Optimized Traffic Routing – Prioritize critical applications like VoIP and cloud services.",
        },
        {
          icon: "check",
          title: "Scalability",
          body: "Scalability – Expand network infrastructure as your business grows.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What is MPLS, and how does it improve network performance?",
          answer: "It's a private network architecture connecting multiple business locations with traffic prioritization built in, so critical applications like VoIP get priority over less time-sensitive data transfers.",
        },
        {
          question: "Is MPLS suitable for cloud and VoIP applications?",
          answer: "Yes — the low, consistent latency and QoS prioritization are exactly what real-time applications like VoIP and video conferencing benefit from most.",
        },
        {
          question: "Can MPLS support multiple branch offices?",
          answer: "Yes, that's the core use case — connecting several locations into one private network is where MPLS makes more sense than managing individual point-to-point connections.",
        },
      ],
    },
  };
