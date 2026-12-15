/**
 * Service hub content for /lead-generation-solution
 * Source: techbliss_v1/assets/data/services/lead-generation-solution.json
 * Legacy canonical: https://techbliss.in/lead-generation-solution.html
 * New canonical:    https://techbliss.in/lead-generation-solution
 */
import type { LandingPageData } from "@/types/landing";

export const leadGenerationSolutionData: LandingPageData = {
  meta: {
    title: "Lead Generation Solution | TechBliss",
    canonical: "https://techbliss.in/lead-generation-solution",
    ogImage: "assets/img/products/lead-generation.jpeg",
    ogTitle: "Lead Generation Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Lead Generation Solution | TechBliss",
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
        name: "Lead Generation Solution | TechBliss",
        url: "https://techbliss.in/lead-generation-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How does TechBliss generate leads for businesses?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Through landing pages, targeted campaigns, and lead scoring that qualifies contacts as they come in — the emphasis is on lead quality reaching sales, not just raw volume hitting a spreadsheet.",
            },
          },
          {
            "@type": "Question",
            name: "Can you help with B2B and B2C lead generation?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, though the approach differs significantly — B2B lead generation is usually slower and more qualification-heavy, while B2C leans more on volume and speed to follow-up.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide CRM integration for lead management?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — leads flow directly into Zoho, HubSpot, Salesforce, or whichever CRM you already use, scored and routed so sales knows which contacts to prioritize first.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Lead Generation",
      href: "/lead-generation-solution",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/lead-generation.jpeg",
    imageAlt: "Lead Generation - TechBliss",
    eyebrow: "Lead Generation by TechBliss",
    titleHtml: "Lead Generation",
    subheading: "TechBliss delivers end-to-end Lead Generation — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Lead Generation Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Scalable Growth",
        text: "Generate consistent, high-quality leads to fuel your business expansion.",
      },
      {
        icon: "fas fa-headset",
        title: "Optimized Conversion",
        text: "Leverage AI-driven insights to improve lead conversion rates and maximize ROI.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Lead Generation?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "AI-Driven Lead Targeting",
        body: "AI-Driven Lead Targeting – Identify and engage potential customers with precision.",
      },
      {
        icon: "fas fa-cloud",
        title: "Multi-Channel Lead Generation",
        body: "Multi-Channel Lead Generation – Capture leads through SEO, PPC, social media, and email marketing.",
      },
      {
        icon: "fas fa-sync",
        title: "Automated Lead Nurturing",
        body: "Automated Lead Nurturing – Convert prospects into customers with AI-powered workflows.",
      },
      {
        icon: "fas fa-users",
        title: "High-Quality Lead Acquisition",
        body: "High-Quality Lead Acquisition – Focus on highly engaged leads that boost conversion rates.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Data-Backed Strategies",
        body: "Data-Backed Strategies – Optimize campaigns with real-time analytics and performance tracking.",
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
        text: "TechBliss handled our Lead Generation rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Lead Generation saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Lead Generation",
    items: [
      {
        question: "How does TechBliss generate leads for businesses?",
        answer: "Through landing pages, targeted campaigns, and lead scoring that qualifies contacts as they come in — the emphasis is on lead quality reaching sales, not just raw volume hitting a spreadsheet.",
      },
      {
        question: "Can you help with B2B and B2C lead generation?",
        answer: "Yes, though the approach differs significantly — B2B lead generation is usually slower and more qualification-heavy, while B2C leans more on volume and speed to follow-up.",
      },
      {
        question: "Do you provide CRM integration for lead management?",
        answer: "Yes — leads flow directly into Zoho, HubSpot, Salesforce, or whichever CRM you already use, scored and routed so sales knows which contacts to prioritize first.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Lead Generation Journey Today",
    text: "Let our certified experts handle your Lead Generation implementation end-to-end.",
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
