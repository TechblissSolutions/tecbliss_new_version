/**
 * Service hub content for /cyber-security
 * Source: techbliss_v1/assets/data/services/cyber-security.json
 * Legacy canonical: https://techbliss.in/cyber-security.html
 * New canonical:    https://techbliss.in/cyber-security
 */
import type { LandingPageData } from "@/types/landing";

export const cyberSecurityData: LandingPageData = {
    meta: {
      title: "Cyber Security | TechBliss",
      canonical: "https://techbliss.in/cyber-security",
      ogImage: "assets/img/products/cyber-security.jpeg",
      ogTitle: "Cyber Security",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Cyber Security",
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
          name: "Cyber Security",
          url: "https://techbliss.in/cyber-security",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Why is Cyber Security important for my business?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Most attacks target people, not just infrastructure — a convincing phishing email or a reused password is usually enough. Layered protection across email, endpoints, and account access closes the gaps a single tool can't cover on its own.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide Cyber Security solutions for cloud platforms?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — we configure security settings within Google Workspace, Microsoft 365, and similar platforms directly, since cloud account takeovers are one of the more common attack paths now.",
              },
            },
            {
              "@type": "Question",
              name: "Can you help with compliance and security audits?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, we run security posture assessments and identify gaps against relevant compliance standards, then prioritize fixes by actual risk rather than a generic checklist.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Cyber Security",
        href: "/cyber-security",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Cyber Security | TechBliss",
      body: "M o s",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Cyber Security Services",
      items: [
        {
          icon: "cog",
          title: "Cyber Threat Detection & Response",
          body: "Cyber Threat Detection & Response",
        },
        {
          icon: "cog",
          title: "Firewall & Endpoint Security Management",
          body: "Firewall & Endpoint Security Management",
        },
        {
          icon: "cog",
          title: "Cloud Security for Google Workspace & Microsoft 365",
          body: "Cloud Security for Google Workspace & Microsoft 365",
        },
        {
          icon: "cog",
          title: "Data Encryption & Compliance Solutions",
          body: "Data Encryption & Compliance Solutions",
        },
        {
          icon: "cog",
          title: "24/7 Incident Response & Security Audits",
          body: "24/7 Incident Response & Security Audits",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Cyber Security?",
      items: [
        {
          icon: "check",
          title: "Advanced Threat Protection",
          body: "Advanced Threat Protection – AI-driven security solutions to detect and mitigate risks",
        },
        {
          icon: "check",
          title: "Data Encryption & Compliance",
          body: "Data Encryption & Compliance – Secure sensitive business data and meet industry standards",
        },
        {
          icon: "check",
          title: "Email & Network Security",
          body: "Email & Network Security – Protect corporate email and IT networks from phishing & malware",
        },
        {
          icon: "check",
          title: "24/7 Monitoring",
          body: "24/7 Monitoring – Continuous security monitoring to prevent cyber attacks",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "Why is Cyber Security important for my business?",
          answer: "Most attacks target people, not just infrastructure — a convincing phishing email or a reused password is usually enough. Layered protection across email, endpoints, and account access closes the gaps a single tool can't cover on its own.",
        },
        {
          question: "Do you provide Cyber Security solutions for cloud platforms?",
          answer: "Yes — we configure security settings within Google Workspace, Microsoft 365, and similar platforms directly, since cloud account takeovers are one of the more common attack paths now.",
        },
        {
          question: "Can you help with compliance and security audits?",
          answer: "Yes, we run security posture assessments and identify gaps against relevant compliance standards, then prioritize fixes by actual risk rather than a generic checklist.",
        },
      ],
    },
  };
