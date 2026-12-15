/**
 * Service hub content for /sip-trunk-solution
 * Source: techbliss_v1/assets/data/services/sip-trunk-solution.json
 * Legacy canonical: https://techbliss.in/sip-trunk-solution.html
 * New canonical:    https://techbliss.in/sip-trunk-solution
 */
import type { LandingPageData } from "@/types/landing";

export const sipTrunkSolutionData: LandingPageData = {
    meta: {
      title: "Sip Trunk Solution | TechBliss",
      canonical: "https://techbliss.in/sip-trunk-solution",
      ogImage: "assets/img/products/sip-trunk.jpeg",
      ogTitle: "Sip Trunk Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Sip Trunk Solution",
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
          name: "Sip Trunk Solution",
          url: "https://techbliss.in/sip-trunk-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What is SIP Trunking, and how does it work?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It connects an existing business phone system to the internet for making calls, replacing physical phone lines without requiring you to replace the phone system itself.",
              },
            },
            {
              "@type": "Question",
              name: "Can I integrate SIP Trunking with my existing PBX?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — that's the specific use case this service is built for, whether your PBX is on-premise or already cloud-hosted.",
              },
            },
            {
              "@type": "Question",
              name: "Is SIP Trunking secure for business communications?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, calls run over encrypted connections, and channel capacity is scoped to your actual call volume rather than left open-ended.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Sip Trunk Solution",
        href: "/sip-trunk-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Sip Trunk Solution | TechBliss",
      body: "I f  ",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Sip Trunk Solution Services",
      items: [
        {
          icon: "cog",
          title: "Cloud-Based SIP Trunking with VoIP Support",
          body: "Cloud-Based SIP Trunking with VoIP Support",
        },
        {
          icon: "cog",
          title: "Seamless Integration with PBX & Unified Communications",
          body: "Seamless Integration with PBX & Unified Communications",
        },
        {
          icon: "cog",
          title: "Call Routing, Load Balancing & Failover Support",
          body: "Call Routing, Load Balancing & Failover Support",
        },
        {
          icon: "cog",
          title: "Secure & Encrypted Communications",
          body: "Secure & Encrypted Communications",
        },
        {
          icon: "cog",
          title: "24/7 Monitoring & Technical Support",
          body: "24/7 Monitoring & Technical Support",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Sip Trunk Solution?",
      items: [
        {
          icon: "check",
          title: "Cost Savings",
          body: "Cost Savings – Reduce telecom costs with cloud-based SIP Trunking.",
        },
        {
          icon: "check",
          title: "Scalability",
          body: "Scalability – Add or remove channels as per your business needs.",
        },
        {
          icon: "check",
          title: "HD Voice Quality",
          body: "HD Voice Quality – Crystal-clear audio with VoIP-based calling.",
        },
        {
          icon: "check",
          title: "PBX & CRM Integration",
          body: "PBX & CRM Integration – Seamlessly connect with your business tools.",
        },
        {
          icon: "check",
          title: "Global Connectivity",
          body: "Global Connectivity – Make and receive calls from anywhere worldwide.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What is SIP Trunking, and how does it work?",
          answer: "It connects an existing business phone system to the internet for making calls, replacing physical phone lines without requiring you to replace the phone system itself.",
        },
        {
          question: "Can I integrate SIP Trunking with my existing PBX?",
          answer: "Yes — that's the specific use case this service is built for, whether your PBX is on-premise or already cloud-hosted.",
        },
        {
          question: "Is SIP Trunking secure for business communications?",
          answer: "Yes, calls run over encrypted connections, and channel capacity is scoped to your actual call volume rather than left open-ended.",
        },
      ],
    },
  };
