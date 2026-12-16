/**
 * Service hub content for /data-security
 * Source: techbliss_v1/assets/data/services/data-security.json
 * Legacy canonical: https://techbliss.in/data-security.html
 * New canonical:    https://techbliss.in/data-security
 */
import type { LandingPageData } from "@/types/landing";

export const dataSecurityData: LandingPageData = {
  meta: {
    title: "Data Security Solutions | TechBliss",
    description: "Protect your business from data breaches with TechBliss — encryption, access control, cloud security, and compliance management.",
    canonical: "https://techbliss.in/data-security",
    keywords: "Data Security, Business Data Protection, Cybersecurity, Cloud Security, Encryption, Compliance, Backup, TechBliss Solutions, Threat Prevention, Access Control",
    ogImage: "/assets/img/gallery/datasequrity.webp",
    ogTitle: "Data Security Solutions | TechBliss Solutions",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Data Security Solutions | TechBliss Solutions",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "Protect your business from data breaches with TechBliss — encryption, access control, cloud security, and compliance management.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Data Security Solutions | TechBliss Solutions",
        url: "https://techbliss.in/data-security",
        description: "Protect your business from data breaches with TechBliss — encryption, access control, cloud security, and compliance management.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Why is Data Security important for businesses?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Beyond the direct cost of a breach, most industries now carry compliance and contractual obligations around how customer and financial data is handled — access control and encryption aren't optional extras, they're what those obligations actually require.",
            },
          },
          {
            "@type": "Question",
            name: "Can you secure our cloud data in Google Workspace and Microsoft 365?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — role-based access, sharing restrictions, and data loss prevention rules are configured directly within whichever platform your business already runs.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide backup and disaster recovery solutions?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, see our dedicated Backup & Archiving service for the specifics — this Data Security service focuses on access control and encryption, while backup and recovery planning is handled as its own piece.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Data Security",
      href: "/data-security",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "Data security is less about firewalls and more about a simple question: who can actually open this file, and should they be able to? We start by mapping where sensitive data lives — customer records, financial files, contracts — and setting up role-based access so people only reach what their job requires, not the whole shared drive by default. Encryption gets applied both at rest and in transit, and for businesses handling regulated data, retention and access policies are set up to match the compliance standard that actually applies to them rather than a generic template.",
    "additionalInfo": "Access control decays over time if nobody maintains it — a contractor's account stays active after the project ends, a shared password never gets rotated. Reviews are built into the ongoing relationship, not treated as a one-time setup task, so permissions stay matched to who's actually still with the business.",
    "keyFeatures": [
      "Data Encryption & Secure Storage",
      "Multi-Factor Authentication & Access Management",
      "Cloud Security for Google Workspace, Microsoft 365 & Zoho",
      "Data Loss Prevention (DLP) & Compliance Management",
      "24/7 Monitoring & Incident Response"
    ]
  },
  hero: {
    image: "/assets/img/gallery/datasequrity.webp",
    imageAlt: "Data Security - TechBliss",
    eyebrow: "Data Security by TechBliss",
    titleHtml: "Data Security",
    subheading: "Protect your business from data breaches with TechBliss — encryption, access control, cloud security, and compliance management.",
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
    title: "Data Security Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Robust Data Protection",
        text: "Implement enterprise-grade security measures to prevent data breaches and leaks.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Security Monitoring",
        text: "Continuous monitoring and threat detection to ensure data integrity and compliance.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Data Security?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "End-to-End Encryption",
        text: "End-to-End Encryption – Secure sensitive business data with advanced encryption techniques",
      },
      {
        icon: "fas fa-cloud",
        title: "Access Control & Identity Management",
        text: "Access Control & Identity Management – Implement role-based permissions and multi-factor authentication",
      },
      {
        icon: "fas fa-sync",
        title: "Cloud & Email Security",
        text: "Cloud & Email Security – Safeguard corporate data on Google Workspace, Microsoft 365, and Zoho",
      },
      {
        icon: "fas fa-users",
        title: "Backup & Disaster Recovery",
        text: "Backup & Disaster Recovery – Ensure business continuity with secure data backup solutions",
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
    title: "Frequently Asked Questions about Data Security",
    items: [
      {
        question: "Why is Data Security important for businesses?",
        answer: "Beyond the direct cost of a breach, most industries now carry compliance and contractual obligations around how customer and financial data is handled — access control and encryption aren't optional extras, they're what those obligations actually require.",
      },
      {
        question: "Can you secure our cloud data in Google Workspace and Microsoft 365?",
        answer: "Yes — role-based access, sharing restrictions, and data loss prevention rules are configured directly within whichever platform your business already runs.",
      },
      {
        question: "Do you provide backup and disaster recovery solutions?",
        answer: "Yes, see our dedicated Backup & Archiving service for the specifics — this Data Security service focuses on access control and encryption, while backup and recovery planning is handled as its own piece.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Data Security Journey Today",
    text: "Let our certified experts handle your Data Security implementation end-to-end.",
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
