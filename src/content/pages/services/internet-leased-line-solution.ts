/**
 * Service hub content for /internet-leased-line-solution
 * Source: techbliss_v1/assets/data/services/internet-leased-line-solution.json
 * Legacy canonical: https://techbliss.in/internet-leased-line-solution.html
 * New canonical:    https://techbliss.in/internet-leased-line-solution
 */
import type { LandingPageData } from "@/types/landing";

export const internetLeasedLineSolutionData: LandingPageData = {
    meta: {
      title: "Internet Leased Line Solution | TechBliss",
      canonical: "https://techbliss.in/internet-leased-line-solution",
      ogImage: "assets/img/products/internet-leased-line.jpeg",
      ogTitle: "Internet Leased Line Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Internet Leased Line Solution",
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
          name: "Internet Leased Line Solution",
          url: "https://techbliss.in/internet-leased-line-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What is an Internet Leased Line, and how is it different from broadband?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It's bandwidth dedicated solely to your business rather than shared across a neighborhood of subscribers — that's why speeds stay consistent instead of dropping during peak usage hours the way broadband does.",
              },
            },
            {
              "@type": "Question",
              name: "Is a leased line suitable for VoIP and video conferencing?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — the low, consistent latency is exactly what real-time applications like VoIP and video calls need, unlike shared connections where latency varies with network congestion.",
              },
            },
            {
              "@type": "Question",
              name: "Can I upgrade my leased line bandwidth as my business grows?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, bandwidth can be scaled up as usage grows, without needing to switch providers or renegotiate the whole connection from scratch.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Internet Leased Line Solution",
        href: "/internet-leased-line-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Internet Leased Line Solution | TechBliss",
      body: "R e g",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Internet Leased Line Solution Services",
      items: [
        {
          icon: "cog",
          title: "High-Speed Dedicated Internet with Symmetric Bandwidth",
          body: "High-Speed Dedicated Internet with Symmetric Bandwidth",
        },
        {
          icon: "cog",
          title: "Low-Latency Connectivity for Business Applications",
          body: "Low-Latency Connectivity for Business Applications",
        },
        {
          icon: "cog",
          title: "24/7 Network Monitoring & Technical Support",
          body: "24/7 Network Monitoring & Technical Support",
        },
        {
          icon: "cog",
          title: "Secure Encrypted Connections for Data Protection",
          body: "Secure Encrypted Connections for Data Protection",
        },
        {
          icon: "cog",
          title: "Scalable Bandwidth Plans for Growing Businesses",
          body: "Scalable Bandwidth Plans for Growing Businesses",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Internet Leased Line Solution?",
      items: [
        {
          icon: "check",
          title: "Dedicated Bandwidth",
          body: "Dedicated Bandwidth – No sharing, ensuring consistent speed and performance.",
        },
        {
          icon: "check",
          title: "99.9% Uptime",
          body: "99.9% Uptime – Reliable connectivity with SLA-backed service agreements.",
        },
        {
          icon: "check",
          title: "Symmetric Speeds",
          body: "Symmetric Speeds – Equal upload and download speeds for efficient operations.",
        },
        {
          icon: "check",
          title: "Low Latency",
          body: "Low Latency – Ideal for VoIP, video conferencing, and cloud applications.",
        },
        {
          icon: "check",
          title: "Secure & Scalable",
          body: "Secure & Scalable – Encrypted connections with the ability to scale as needed.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What is an Internet Leased Line, and how is it different from broadband?",
          answer: "It's bandwidth dedicated solely to your business rather than shared across a neighborhood of subscribers — that's why speeds stay consistent instead of dropping during peak usage hours the way broadband does.",
        },
        {
          question: "Is a leased line suitable for VoIP and video conferencing?",
          answer: "Yes — the low, consistent latency is exactly what real-time applications like VoIP and video calls need, unlike shared connections where latency varies with network congestion.",
        },
        {
          question: "Can I upgrade my leased line bandwidth as my business grows?",
          answer: "Yes, bandwidth can be scaled up as usage grows, without needing to switch providers or renegotiate the whole connection from scratch.",
        },
      ],
    },
  };
