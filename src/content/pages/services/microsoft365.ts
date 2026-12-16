/**
 * Service hub content for /microsoft365
 * Source: techbliss_v1/assets/data/services/microsoft365.json
 * Legacy canonical: https://techbliss.in/microsoft365.html
 * New canonical:    https://techbliss.in/microsoft365
 */
import type { LandingPageData } from "@/types/landing";

export const microsoft365Data: LandingPageData = {
  meta: {
    title: "Microsoft365 | TechBliss",
    description: "TechBliss delivers end-to-end Microsoft 365 — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
    canonical: "https://techbliss.in/microsoft365",
    ogImage: "assets/img/products/microsoft-365.jpeg",
    ogTitle: "Microsoft365 | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Microsoft365 | TechBliss",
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
        name: "Microsoft365 | TechBliss",
        url: "https://techbliss.in/microsoft365",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How can Microsoft 365 improve my business operations?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It replaces a patchwork of separate email hosting, file servers, and video-call tools with one connected platform — Teams for calls and chat, SharePoint and OneDrive for files, Exchange Online for mail — all under a single admin console instead of several unrelated logins.",
            },
          },
          {
            "@type": "Question",
            name: "Can you migrate our existing emails and data to Microsoft 365?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — we migrate mailboxes, calendars, and existing files from your current provider, and validate mail flow before your team's next working day.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer technical support for Microsoft 365?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, our team is reachable for troubleshooting, security configuration questions, and day-to-day Microsoft 365 administration after go-live.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Microsoft 365",
      href: "/microsoft365",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    lastUpdated: "16 July 2026",
    "overview": "Moving to Microsoft 365 usually means untangling two things at once: getting mail flowing through Exchange Online without dropped messages during the DNS cutover, and deciding who actually needs access to which SharePoint site before permissions get copied over wholesale from the old file server. We handle both — mailbox and calendar migration from your current host, SharePoint and OneDrive structured around how your teams actually share files (not a flat dump of every old folder), and Teams rolled out with channels that match your departments instead of one unstructured chat for the whole company. Licensing gets scoped per person too: a Business Basic seat for someone who only needs email and Teams costs the business a lot less than defaulting everyone to Business Premium.",
    "additionalInfo": "The tools are only as useful as the permissions behind them, which is why security configuration isn't an afterthought — multi-factor authentication, Intune device enrollment, and Entra ID conditional access get set up alongside the migration, not bolted on months later once something's already gone wrong. Support continues after go-live for the questions that only come up once people start actually using SharePoint and Teams day to day. We're based in East Delhi and run Microsoft 365 migrations and support for businesses across Delhi NCR, Ghaziabad, and Noida.",
    "keyFeatures": [
      "Exchange Online Mailbox & Calendar Migration",
      "SharePoint Site Structure & Permission Design",
      "Microsoft Teams Rollout by Department",
      "Intune Device Enrollment & Entra ID Security Configuration",
      "Post-Migration Support & License Management"
    ],
    "comparisonTable": {
      "headers": [
        "Plan",
        "Desktop Office Apps",
        "Teams & Email",
        "Best for"
      ],
      "rows": [
        [
          "Business Basic",
          "Web and mobile only",
          "Included",
          "Teams that only need email and browser-based Office apps"
        ],
        [
          "Business Standard",
          "Included",
          "Included",
          "Teams that need fully installed Word, Excel, and PowerPoint"
        ],
        [
          "Business Premium",
          "Included",
          "Included, plus Intune and Defender for Business",
          "Security-conscious SMBs needing device management"
        ],
        [
          "Enterprise E3/E5",
          "Included",
          "Included, plus advanced compliance and identity tools",
          "Larger organizations with unlimited user scale"
        ]
      ]
    }
  },
  hero: {
    image: "/assets/img/gallery/microsoft-365-solutions.png",
    imageAlt: "Microsoft 365 - TechBliss",
    eyebrow: "Microsoft 365 by TechBliss",
    titleHtml: "Microsoft 365",
    subheading: "TechBliss delivers end-to-end Microsoft 365 — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Microsoft 365 Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Scalable Solutions",
        text: "Add or reassign licenses as headcount changes, without re-architecting the whole tenant every time someone joins or leaves.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Technical Support",
        text: "Reachable for the account lockouts and permission issues that happen outside business hours, not just during the migration window.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Microsoft 365?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Real-Time Co-Authoring",
        text: "Real-Time Co-Authoring – Word, Excel, and PowerPoint files edited simultaneously without emailing versions back and forth",
      },
      {
        icon: "fas fa-cloud",
        title: "Structured File Sharing",
        text: "Structured File Sharing – OneDrive for personal files, SharePoint sites scoped to the teams that need them",
      },
      {
        icon: "fas fa-sync",
        title: "Layered Security",
        text: "Layered Security – MFA, Intune device policies, and Entra ID conditional access configured from day one",
      },
      {
        icon: "fas fa-users",
        title: "Right-Sized Licensing",
        text: "Right-Sized Licensing – Business Basic, Standard, or Premium assigned per role instead of one plan for everyone",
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
    title: "Frequently Asked Questions about Microsoft 365",
    items: [
      {
        question: "How can Microsoft 365 improve my business operations?",
        answer: "It replaces a patchwork of separate email hosting, file servers, and video-call tools with one connected platform — Teams for calls and chat, SharePoint and OneDrive for files, Exchange Online for mail — all under a single admin console instead of several unrelated logins.",
      },
      {
        question: "Can you migrate our existing emails and data to Microsoft 365?",
        answer: "Yes — we migrate mailboxes, calendars, and existing files from your current provider, and validate mail flow before your team's next working day.",
      },
      {
        question: "Do you offer technical support for Microsoft 365?",
        answer: "Yes, our team is reachable for troubleshooting, security configuration questions, and day-to-day Microsoft 365 administration after go-live.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Microsoft 365 Journey Today",
    text: "Let our certified experts handle your Microsoft 365 implementation end-to-end.",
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
