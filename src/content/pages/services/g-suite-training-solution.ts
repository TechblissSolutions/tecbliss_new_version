/**
 * Service hub content for /g-suite-training-solution
 * Source: techbliss_v1/assets/data/services/g-suite-training-solution.json
 * Legacy canonical: https://techbliss.in/g-suite-training-solution.html
 * New canonical:    https://techbliss.in/g-suite-training-solution
 */
import type { LandingPageData } from "@/types/landing";

export const gSuiteTrainingSolutionData: LandingPageData = {
  meta: {
    title: "G Suite Training Solution | TechBliss",
    description: "TechBliss Solution provides expert Google Workspace setup, web development, digital promotion, and training services to boost your business growth.",
    canonical: "https://techbliss.in/g-suite-training-solution",
    ogImage: "/assets/img/gallery/google-workspace-solutions.jpg",
    ogTitle: "G Suite Training Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "G Suite Training Solution | TechBliss",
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
        name: "G Suite Training Solution | TechBliss",
        url: "https://techbliss.in/g-suite-training-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What does the G-Suite training program cover?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The deeper features of Gmail, Drive, Docs, Sheets, and Meet that most self-taught users never find on their own — advanced formulas, workflow automation within Docs and Sheets, and Meet's less obvious controls.",
            },
          },
          {
            "@type": "Question",
            name: "Is the training suitable for beginners?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "This program assumes basic familiarity already exists — for teams brand new to Google Workspace, general onboarding under our Employee Training service is the better starting point.",
            },
          },
          {
            "@type": "Question",
            name: "Can the training be customized for our business needs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, sessions are organized by department and role, since a sales team and an accounting team get value out of very different parts of the same toolset.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "G-Suite Training",
      href: "/g-suite-training-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "General onboarding gets people using Gmail and Docs at a basic level; this training goes further into the features most employees never discover on their own — Sheets formulas and pivot tables, Docs version history and approval workflows, Meet's breakout rooms and recording options. It's built specifically for teams that already have Google Workspace running and want people actually using its full capability, not a repeat of the general software orientation.",
    "additionalInfo": "Sessions are organized by role rather than by app — what a finance team needs from Sheets is different from what a marketing team needs from Slides, so training time goes toward what's actually relevant to each group instead of a one-size walkthrough of every feature.",
    "keyFeatures": [
      "Comprehensive Google Workspace Training – 60+ Modules",
      "Gmail, Google Drive, Docs, Sheets, and Meet Training",
      "Security & Compliance Best Practices",
      "Customized Learning Paths for Different Roles",
      "24/7 Support & Assistance for Users"
    ]
  },
  hero: {
    image: "/assets/img/gallery/google-workspace-solutions.jpg",
    imageAlt: "G-Suite Training - TechBliss",
    eyebrow: "G-Suite Training by TechBliss",
    titleHtml: "G-Suite Training",
    subheading: "TechBliss delivers end-to-end G-Suite Training — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "G-Suite Training Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Seamless Adoption",
        text: "Ensure smooth transition and adoption of Google Workspace tools in your business.",
      },
      {
        icon: "fas fa-headset",
        title: "Maximized Efficiency",
        text: "Enable employees to work smarter with expert training on G-Suite applications.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for G-Suite Training?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Boost Productivity",
        text: "Boost Productivity – Train employees to maximize Google Workspace tools.",
      },
      {
        icon: "fas fa-cloud",
        title: "Customized Training",
        text: "Customized Training – Tailored sessions to fit your business needs.",
      },
      {
        icon: "fas fa-sync",
        title: "Enhanced Collaboration",
        text: "Enhanced Collaboration – Learn how to efficiently use Docs, Sheets, and Meet.",
      },
      {
        icon: "fas fa-users",
        title: "Improved Security",
        text: "Improved Security – Train teams on Google Workspace security best practices.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Flexible Learning",
        text: "Flexible Learning – Online, on-premise, and hybrid training options available.",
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
    title: "Frequently Asked Questions about G-Suite Training",
    items: [
      {
        question: "What does the G-Suite training program cover?",
        answer: "The deeper features of Gmail, Drive, Docs, Sheets, and Meet that most self-taught users never find on their own — advanced formulas, workflow automation within Docs and Sheets, and Meet's less obvious controls.",
      },
      {
        question: "Is the training suitable for beginners?",
        answer: "This program assumes basic familiarity already exists — for teams brand new to Google Workspace, general onboarding under our Employee Training service is the better starting point.",
      },
      {
        question: "Can the training be customized for our business needs?",
        answer: "Yes, sessions are organized by department and role, since a sales team and an accounting team get value out of very different parts of the same toolset.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your G-Suite Training Journey Today",
    text: "Let our certified experts handle your G-Suite Training implementation end-to-end.",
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
