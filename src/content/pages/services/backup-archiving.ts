/**
 * Service hub content for /backup-archiving
 * Source: techbliss_v1/assets/data/services/backup-archiving.json
 * Legacy canonical: https://techbliss.in/backup-archiving.html
 * New canonical:    https://techbliss.in/backup-archiving
 */
import type { LandingPageData } from "@/types/landing";

export const backupArchivingData: LandingPageData = {
  meta: {
    title: "Backup &amp; Archiving Services | TechBliss",
    description: "Protect business-critical data with TechBliss's automated cloud backup, secure archiving, and disaster recovery for Google Workspace and Microsoft 365.",
    canonical: "https://techbliss.in/backup-archiving",
    keywords: "data backup, data archiving, cloud backup, disaster recovery, secure storage, Google Workspace backup, Microsoft 365 archiving, Zoho data protection, TechBliss backup services",
    ogImage: "assets/img/products/backup-archiving.jpeg",
    ogTitle: "Backup & Archiving Services | TechBliss Solution",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Backup & Archiving Services | TechBliss Solution",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "Protect business-critical data with TechBliss's automated cloud backup, secure archiving, and disaster recovery for Google Workspace and Microsoft 365.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Backup & Archiving Services | TechBliss Solution",
        url: "https://techbliss.in/backup-archiving",
        description: "Protect business-critical data with TechBliss's automated cloud backup, secure archiving, and disaster recovery for Google Workspace and Microsoft 365.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Why is Backup & Archiving important for businesses?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Cloud platforms like Google Workspace and Microsoft 365 don't guarantee indefinite recovery of deleted items on their own — a proper backup covers the gap between what the platform retains by default and what a business actually needs to recover.",
            },
          },
          {
            "@type": "Question",
            name: "Can you back up emails and files from Google Workspace and Microsoft 365?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — we set up automated backup for both platforms (and Zoho), and periodically verify that a restore actually works rather than only checking that the backup job ran.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer disaster recovery solutions?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, disaster recovery planning is scoped around how much downtime a given business can actually tolerate, since that answer is different for a two-person team than for a company running its own order system.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Backup & Archiving",
      href: "/backup-archiving",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/backup-archiving.jpeg",
    imageAlt: "Backup & Archiving - TechBliss",
    eyebrow: "Backup & Archiving by TechBliss",
    titleHtml: "Backup & Archiving",
    subheading: "Protect business-critical data with TechBliss's automated cloud backup, secure archiving, and disaster recovery for Google Workspace and Microsoft 365.",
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
    title: "Backup & Archiving Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Reliable Data Protection",
        text: "Prevent data loss with automated backups and secure archiving solutions.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Backup Support",
        text: "Ensure data availability with round-the-clock support and recovery assistance.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Backup & Archiving?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Automated Cloud Backup",
        body: "Automated Cloud Backup – Ensure real-time, scheduled, and encrypted backups",
      },
      {
        icon: "fas fa-cloud",
        title: "Secure Data Archiving",
        body: "Secure Data Archiving – Long-term storage solutions with easy retrieval options",
      },
      {
        icon: "fas fa-sync",
        title: "Disaster Recovery Planning",
        body: "Disaster Recovery Planning – Minimize downtime with quick data restoration",
      },
      {
        icon: "fas fa-users",
        title: "Regulatory Compliance",
        body: "Regulatory Compliance – Meet industry standards for data retention & security",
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
  testimonials: {
    eyebrow: "What Our Clients Say",
    title: "Trusted Across India",
    items: [
      {
        name: "Rajesh M.",
        company: "Manufacturing Co., Pune",
        text: "TechBliss handled our Backup & Archiving rollout without any downtime. Highly recommended.",
        rating: 5,
      },
      {
        name: "Priya S.",
        company: "SaaS Startup, Bangalore",
        text: "Professional team, fast deployment, and excellent post-sales support. TechBliss is our go-to partner.",
        rating: 5,
      },
      {
        name: "Amit K.",
        company: "Logistics Firm, Delhi",
        text: "Their expertise in Backup & Archiving saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Backup & Archiving",
    items: [
      {
        question: "Why is Backup & Archiving important for businesses?",
        answer: "Cloud platforms like Google Workspace and Microsoft 365 don't guarantee indefinite recovery of deleted items on their own — a proper backup covers the gap between what the platform retains by default and what a business actually needs to recover.",
      },
      {
        question: "Can you back up emails and files from Google Workspace and Microsoft 365?",
        answer: "Yes — we set up automated backup for both platforms (and Zoho), and periodically verify that a restore actually works rather than only checking that the backup job ran.",
      },
      {
        question: "Do you offer disaster recovery solutions?",
        answer: "Yes, disaster recovery planning is scoped around how much downtime a given business can actually tolerate, since that answer is different for a two-person team than for a company running its own order system.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Backup & Archiving Journey Today",
    text: "Let our certified experts handle your Backup & Archiving implementation end-to-end.",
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
        title: "Google Workspace",
        href: "/google-workspace",
        icon: "fas fa-th",
      },
      {
        title: "Microsoft 365",
        href: "/microsoft-365",
        icon: "fab fa-microsoft",
      },
      {
        title: "AWS Cloud",
        href: "/aws",
        icon: "fab fa-aws",
      },
      {
        title: "Managed Support",
        href: "/managed-support",
        icon: "fas fa-headset",
      },
    ],
  },
};
