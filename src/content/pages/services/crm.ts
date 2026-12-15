/**
 * Service hub content for /crm
 * Source: techbliss_v1/assets/data/services/crm.json
 * Legacy canonical: https://techbliss.in/crm.html
 * New canonical:    https://techbliss.in/crm
 */
import type { LandingPageData } from "@/types/landing";

export const crmData: LandingPageData = {
  meta: {
    title: "CRM Solutions | TechBliss",
    description: "Streamline customer relationships and sales with CRM solutions from TechBliss — setup, automation, and integration with Google, Microsoft, and Zoho.",
    canonical: "https://techbliss.in/crm",
    keywords: "CRM, Customer Relationship Management, CRM solutions, CRM integration, sales automation, CRM setup, Zoho CRM, Microsoft CRM, Google CRM, TechBliss CRM services",
    ogImage: "assets/img/products/crm.jpeg",
    ogTitle: "CRM Solutions | TechBliss Solution",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "CRM Solutions | TechBliss Solution",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "Streamline customer relationships and sales with CRM solutions from TechBliss — setup, automation, and integration with Google, Microsoft, and Zoho.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "CRM Solutions | TechBliss Solution",
        url: "https://techbliss.in/crm",
        description: "Streamline customer relationships and sales with CRM solutions from TechBliss — setup, automation, and integration with Google, Microsoft, and Zoho.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How can a CRM benefit my business?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The real benefit shows up when a deal doesn't fall through the cracks because someone forgot to follow up — a properly configured CRM makes pipeline visibility something the whole team relies on, not just the sales manager.",
            },
          },
          {
            "@type": "Question",
            name: "Can you integrate CRM with Google Workspace or Microsoft 365?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — email and calendar sync with Google Workspace or Microsoft 365 so activity logs automatically without sales staff manually re-entering what's already in their inbox.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer CRM training and support?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, and we specifically focus training on making the CRM fast to use day-to-day, since a system that feels slow is the main reason teams stop using one within a few months.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Customer Relationship Management (CRM)",
      href: "/crm",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/crm.jpeg",
    imageAlt: "Customer Relationship Management (CRM) - TechBliss",
    eyebrow: "Customer Relationship Management (CRM) by TechBliss",
    titleHtml: "Customer Relationship Management (CRM)",
    subheading: "Streamline customer relationships and sales with CRM solutions from TechBliss — setup, automation, and integration with Google, Microsoft, and Zoho.",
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
    title: "Customer Relationship Management (CRM) Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Automated Sales & Marketing",
        text: "Boost efficiency with AI-powered automation and smart workflows.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 CRM Support",
        text: "Expert assistance for seamless CRM operations and customizations.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Customer Relationship Management (CRM)?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Streamlined Sales Process",
        body: "Streamlined Sales Process – Automate lead management and sales tracking",
      },
      {
        icon: "fas fa-cloud",
        title: "Improved Customer Engagement",
        body: "Improved Customer Engagement – Centralized customer data for personalized interactions",
      },
      {
        icon: "fas fa-sync",
        title: "Enhanced Productivity",
        body: "Enhanced Productivity – Task automation and workflow optimization",
      },
      {
        icon: "fas fa-users",
        title: "Data-Driven Insights",
        body: "Data-Driven Insights – Advanced analytics and reporting for better decision-making",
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
        text: "TechBliss handled our Customer Relationship Management (CRM) rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Customer Relationship Management (CRM) saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Customer Relationship Management (CRM)",
    items: [
      {
        question: "How can a CRM benefit my business?",
        answer: "The real benefit shows up when a deal doesn't fall through the cracks because someone forgot to follow up — a properly configured CRM makes pipeline visibility something the whole team relies on, not just the sales manager.",
      },
      {
        question: "Can you integrate CRM with Google Workspace or Microsoft 365?",
        answer: "Yes — email and calendar sync with Google Workspace or Microsoft 365 so activity logs automatically without sales staff manually re-entering what's already in their inbox.",
      },
      {
        question: "Do you offer CRM training and support?",
        answer: "Yes, and we specifically focus training on making the CRM fast to use day-to-day, since a system that feels slow is the main reason teams stop using one within a few months.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Customer Relationship Management (CRM) Journey Today",
    text: "Let our certified experts handle your Customer Relationship Management (CRM) implementation end-to-end.",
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
