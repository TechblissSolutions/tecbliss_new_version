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
    description: "Protect your business with TechBliss's cyber security services — threat detection, encryption, firewall setup, and 24/7 monitoring.",
    canonical: "https://techbliss.in/cyber-security",
    ogImage: "/assets/img/gallery/cyber-security.jpg",
    ogTitle: "Cyber Security | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Cyber Security | TechBliss",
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
        name: "Cyber Security | TechBliss",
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
  variant: 'hub',
  serviceDetails: {
    lastUpdated: "16 July 2026",
    "overview": "Most breaches don't start with a sophisticated exploit — they start with a convincing phishing email that one tired employee clicks on a Monday morning. Our cyber security work starts by assessing where a business is actually exposed: unpatched endpoints, weak email filtering, admin accounts without MFA, and staff who've never seen what a phishing attempt looks like. From there we put layered protection in place across email, endpoints, and cloud accounts, and run an incident response plan so if something does get through, there's already a process instead of a scramble.",
    "additionalInfo": "A one-time security setup goes stale — new threats, new staff, new devices. That's why this includes ongoing monitoring and periodic reassessment rather than a single install-and-forget project, plus phishing-simulation exercises so staff recognize a real attempt instead of learning the hard way. We're based in East Delhi and run cyber security assessments for businesses across Delhi NCR, Ghaziabad, and Noida.",
    "keyFeatures": [
      "Cyber Threat Detection & Response",
      "Firewall & Endpoint Security Management",
      "Cloud Security for Google Workspace & Microsoft 365",
      "Data Encryption & Compliance Solutions",
      "24/7 Incident Response & Security Audits"
    ],
    "comparisonTable": {
      "headers": [
        "Layer",
        "Common risk",
        "What we set up"
      ],
      "rows": [
        [
          "Email",
          "Phishing and business email compromise",
          "Anti-phishing filters, MFA, and staff simulation training"
        ],
        [
          "Endpoints",
          "Unpatched devices and malware",
          "Endpoint protection and patch management"
        ],
        [
          "Cloud accounts",
          "Account takeover on Google Workspace / Microsoft 365",
          "Conditional access and admin-level monitoring"
        ],
        [
          "Incident response",
          "No plan when something does get through",
          "A documented response process instead of a scramble"
        ]
      ]
    }
  },
  hero: {
    image: "/assets/img/gallery/cyber-security.jpg",
    imageAlt: "Cyber Security - TechBliss",
    eyebrow: "Cyber Security by TechBliss",
    titleHtml: "Cyber Security",
    subheading: "TechBliss delivers end-to-end Cyber Security — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
    trustBadges: [
      {
        icon: "fas fa-check-circle",
        text: "Certified Experts",
      },
      {
        icon: "fas fa-headset",
        text: "24/7 Support",
      },
      {
        icon: "fas fa-shield-alt",
        text: "Secure & Compliant",
      },
      {
        icon: "fas fa-bolt",
        text: "Fast Deployment",
      },
    ],
    primaryCta: {
      text: "Get a Free Consultation",
      href: "#contact",
      icon: "fas fa-comments",
    },
    secondaryCta: {
      text: "View All Services",
      href: "/services",
      icon: "fas fa-th",
    },
  },
  trustBar: {
    prefix: "Trusted by 500+ businesses across India",
    badges: [
      {
        label: "Certified Partner",
        icon: "fas fa-award",
      },
      {
        label: "13+ Years Experience",
        icon: "fas fa-clock",
      },
      {
        label: "500+ Clients Served",
        icon: "fas fa-users",
      },
      {
        label: "24/7 Support",
        icon: "fas fa-headset",
      },
      {
        label: "Pan-India Coverage",
        icon: "fas fa-map-marker-alt",
      },
    ],
  },
  services: {
    eyebrow: "What We Provide",
    title: "Cyber Security Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Comprehensive Protection",
        text: "Advanced security measures to protect against cyber threats and data breaches.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Cyber Support",
        text: "Expert assistance for security monitoring, threat mitigation, and IT protection.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Cyber Security?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Advanced Threat Protection",
        text: "Advanced Threat Protection – AI-driven security solutions to detect and mitigate risks",
      },
      {
        icon: "fas fa-cloud",
        title: "Data Encryption & Compliance",
        text: "Data Encryption & Compliance – Secure sensitive business data and meet industry standards",
      },
      {
        icon: "fas fa-sync",
        title: "Email & Network Security",
        text: "Email & Network Security – Protect corporate email and IT networks from phishing & malware",
      },
      {
        icon: "fas fa-users",
        title: "24/7 Monitoring",
        text: "24/7 Monitoring – Continuous security monitoring to prevent cyber attacks",
      },
    ],
  },
  process: {
    eyebrow: "How It Works",
    title: "Our Proven Delivery Process",
    steps: [
      {
        number: "01",
        title: "Discovery & Assessment",
        text: "We evaluate your current setup, business goals, and technical requirements to design the right solution.",
      },
      {
        number: "02",
        title: "Solution Design",
        text: "Our architects create a tailored plan covering deployment, security, integrations, and training.",
      },
      {
        number: "03",
        title: "Implementation",
        text: "We deploy, configure, and test everything — with zero disruption to your ongoing operations.",
      },
      {
        number: "04",
        title: "Support & Optimization",
        text: "Post-launch, our team is available 24/7 to handle issues and continuously optimize your setup.",
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Cyber Security",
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
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Cyber Security Journey Today",
    text: "Let our certified experts handle your Cyber Security implementation end-to-end.",
    primaryCta: {
      text: "Book a Free Consultation",
      href: "#contact",
      icon: "fas fa-calendar-check",
    },
    secondaryCta: {
      text: "Call Us Now",
      href: "tel:+919311002702",
      icon: "fas fa-phone",
    },
  },
  finalCta: {
    eyebrow: "Get in Touch",
    title: "Talk to a TechBliss Expert",
    text: "Our team is available Monday–Saturday, 9am–7pm IST. Reach us by phone, email, or the form below.",
    primaryCta: {
      text: "Contact Us Now",
      href: "#contact",
      icon: "fas fa-envelope",
    },
  },
  related: {
    title: "Related Services",
    items: [
      {
        text: "Google Workspace",
        href: "/google-workspace",
        icon: "fas fa-th",
      },
      {
        text: "Microsoft 365",
        href: "/microsoft-365",
        icon: "fab fa-microsoft",
      },
      {
        text: "AWS Cloud",
        href: "/aws",
        icon: "fab fa-aws",
      },
      {
        text: "Managed Support",
        href: "/managed-support",
        icon: "fas fa-headset",
      },
    ],
  },
};
