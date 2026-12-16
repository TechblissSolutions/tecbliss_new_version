/**
 * Service hub content for /data-migration-solution
 * Source: techbliss_v1/assets/data/services/data-migration-solution.json
 * Legacy canonical: https://techbliss.in/data-migration-solution.html
 * New canonical:    https://techbliss.in/data-migration-solution
 */
import type { LandingPageData } from "@/types/landing";

export const dataMigrationSolutionData: LandingPageData = {
  meta: {
    title: "Data Migration Solution | TechBliss",
    description: "TechBliss Solution provides seamless data migration services including email, cloud, and database transfers with zero data loss and minimal downtime.",
    canonical: "https://techbliss.in/data-migration-solution",
    ogImage: "/assets/img/gallery/data-migration.jpg",
    ogTitle: "Data Migration Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Data Migration Solution | TechBliss",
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
        name: "Data Migration Solution | TechBliss",
        url: "https://techbliss.in/data-migration-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What types of data can you migrate?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Email, cloud storage, databases, and applications — the validation approach differs by data type, since a database migration needs different integrity checks than a file transfer.",
            },
          },
          {
            "@type": "Question",
            name: "How long does data migration take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It scales with volume and complexity rather than a fixed timeline — a few mailboxes moves much faster than a full database with years of records and dependent applications.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide data security during migration?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — data stays encrypted in transit, and we verify data integrity after the transfer completes rather than assuming a successful job log means nothing was lost.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Data Migration",
      href: "/data-migration-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "The risk in any data migration isn't the transfer itself, it's what doesn't get checked afterward — a database migration that completes without errors but silently drops a few thousand records, or a file transfer that changes folder permissions along the way. We run a validation pass after every migration, comparing record counts and spot-checking data integrity against the source, before calling a migration complete rather than just confirming the job finished.",
    "additionalInfo": "We always have a rollback plan documented before starting, not just for the migration itself but for the systems that depend on the data being moved. If something surfaces after the fact, there's a defined path back rather than a scramble to reconstruct what changed.",
    "keyFeatures": [
      "Cloud & On-Premise Data Migration",
      "Email Migration (Google Workspace, Microsoft 365, Zoho Mail, etc.)",
      "Database & Server Migration",
      "Data Integrity & Security Assurance",
      "24/7 Monitoring & Support"
    ]
  },
  hero: {
    image: "/assets/img/gallery/data-migration.jpg",
    imageAlt: "Data Migration - TechBliss",
    eyebrow: "Data Migration by TechBliss",
    titleHtml: "Data Migration",
    subheading: "TechBliss delivers end-to-end Data Migration — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Data Migration Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Risk-Free Data Transfer",
        text: "Ensure a secure and error-free migration process with expert handling.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Migration Support",
        text: "Get round-the-clock assistance to ensure a smooth transition.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Data Migration?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Seamless & Secure Transfer",
        text: "Seamless & Secure Transfer – Migrate data with minimal risk and zero data loss",
      },
      {
        icon: "fas fa-cloud",
        title: "Minimal Downtime",
        text: "Minimal Downtime – Ensure business continuity during migration",
      },
      {
        icon: "fas fa-sync",
        title: "Cross-Platform Compatibility",
        text: "Cross-Platform Compatibility – Move data across various cloud and on-premise systems",
      },
      {
        icon: "fas fa-users",
        title: "Post-Migration Support",
        text: "Post-Migration Support – 24/7 assistance for smooth transitions",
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
    title: "Frequently Asked Questions about Data Migration",
    items: [
      {
        question: "What types of data can you migrate?",
        answer: "Email, cloud storage, databases, and applications — the validation approach differs by data type, since a database migration needs different integrity checks than a file transfer.",
      },
      {
        question: "How long does data migration take?",
        answer: "It scales with volume and complexity rather than a fixed timeline — a few mailboxes moves much faster than a full database with years of records and dependent applications.",
      },
      {
        question: "Do you provide data security during migration?",
        answer: "Yes — data stays encrypted in transit, and we verify data integrity after the transfer completes rather than assuming a successful job log means nothing was lost.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Data Migration Journey Today",
    text: "Let our certified experts handle your Data Migration implementation end-to-end.",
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
