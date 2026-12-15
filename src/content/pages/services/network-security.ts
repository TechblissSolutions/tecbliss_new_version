/**
 * Service hub content for /network-security
 * Source: techbliss_v1/assets/data/services/network-security.json
 * Legacy canonical: https://techbliss.in/network-security.html
 * New canonical:    https://techbliss.in/network-security
 */
import type { LandingPageData } from "@/types/landing";

export const networkSecurityData: LandingPageData = {
    meta: {
      title: "Network Security Solutions | TechBliss",
      description: "TechBliss offers enterprise-grade network security — firewall setup, intrusion prevention, VPN, endpoint security, and real-time monitoring.",
      canonical: "https://techbliss.in/network-security",
      keywords: "Network Security, Firewall, VPN, Endpoint Security, Intrusion Detection, DDoS Protection, Cyber Threat Prevention, Business IT Security, TechBliss Solutions",
      ogImage: "assets/img/products/network-security.jpeg",
      ogTitle: "Network Security Solutions | TechBliss",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Network Security Solutions | TechBliss",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
          description: "TechBliss offers enterprise-grade network security — firewall setup, intrusion prevention, VPN, endpoint security, and real-time monitoring.",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Network Security Solutions | TechBliss",
          url: "https://techbliss.in/network-security",
          description: "TechBliss offers enterprise-grade network security — firewall setup, intrusion prevention, VPN, endpoint security, and real-time monitoring.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Why is Network Security important for businesses?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It's the layer everything else runs on top of — even well-secured accounts and encrypted data are exposed if the underlying network lets an attacker move freely once they're in.",
              },
            },
            {
              "@type": "Question",
              name: "Can you secure remote access for employees?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — we set up VPN access paired with multi-factor authentication so remote connections are both reliable and properly authenticated, not just password-protected.",
              },
            },
            {
              "@type": "Question",
              name: "Do you offer real-time network monitoring services?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, intrusion detection and traffic monitoring are configured to flag unusual activity, so a problem gets noticed early instead of during an after-the-fact investigation.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Network Security",
        href: "/network-security",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Network Security Solutions | TechBliss",
      body: "T h i",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Network Security Services",
      items: [
        {
          icon: "cog",
          title: "Firewall Deployment & Network Segmentation",
          body: "Firewall Deployment & Network Segmentation",
        },
        {
          icon: "cog",
          title: "Intrusion Detection & Prevention Systems (IDS/IPS)",
          body: "Intrusion Detection & Prevention Systems (IDS/IPS)",
        },
        {
          icon: "cog",
          title: "Virtual Private Network (VPN) & Remote Access Security",
          body: "Virtual Private Network (VPN) & Remote Access Security",
        },
        {
          icon: "cog",
          title: "Endpoint Security & Secure Wi-Fi Configuration",
          body: "Endpoint Security & Secure Wi-Fi Configuration",
        },
        {
          icon: "cog",
          title: "24/7 Network Monitoring & Threat Intelligence",
          body: "24/7 Network Monitoring & Threat Intelligence",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Network Security?",
      items: [
        {
          icon: "check",
          title: "Advanced Threat Protection",
          body: "Advanced Threat Protection – Detect and prevent cyber threats in real-time",
        },
        {
          icon: "check",
          title: "Secure Remote Access",
          body: "Secure Remote Access – Implement VPNs and access controls for remote workforce security",
        },
        {
          icon: "check",
          title: "Firewall & Intrusion Prevention",
          body: "Firewall & Intrusion Prevention – Block unauthorized access and malicious attacks",
        },
        {
          icon: "check",
          title: "Continuous Monitoring",
          body: "Continuous Monitoring – 24/7 network surveillance to prevent data breaches",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "Why is Network Security important for businesses?",
          answer: "It's the layer everything else runs on top of — even well-secured accounts and encrypted data are exposed if the underlying network lets an attacker move freely once they're in.",
        },
        {
          question: "Can you secure remote access for employees?",
          answer: "Yes — we set up VPN access paired with multi-factor authentication so remote connections are both reliable and properly authenticated, not just password-protected.",
        },
        {
          question: "Do you offer real-time network monitoring services?",
          answer: "Yes, intrusion detection and traffic monitoring are configured to flag unusual activity, so a problem gets noticed early instead of during an after-the-fact investigation.",
        },
      ],
    },
  };
