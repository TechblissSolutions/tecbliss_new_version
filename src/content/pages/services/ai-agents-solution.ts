/**
 * Service hub content for /ai-agents-solution
 * Source: techbliss_v1/assets/data/services/ai-agents-solution.json
 * Legacy canonical: https://techbliss.in/ai-agents-solution.html
 * New canonical:    https://techbliss.in/ai-agents-solution
 */
import type { LandingPageData } from "@/types/landing";

export const aiAgentsSolutionData: LandingPageData = {
  meta: {
    title: "Ai Agents Solution | TechBliss",
    canonical: "https://techbliss.in/ai-agents-solution",
    ogImage: "assets/img/products/ai-agents.jpeg",
    ogTitle: "Ai Agents Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Ai Agents Solution | TechBliss",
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
        name: "Ai Agents Solution | TechBliss",
        url: "https://techbliss.in/ai-agents-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What industries can benefit from AI agents?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Any business with a repetitive, multi-step task that currently requires manual effort — the specific industry matters less than whether that kind of task actually exists in your workflow.",
            },
          },
          {
            "@type": "Question",
            name: "Can AI agents be customized for my business needs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — the agent is built around the specific task and systems you need it to interact with, not a generic assistant retrofitted to your business.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide ongoing support and training for AI agents?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, including monitoring the agent's actions early on and adjusting its scope over time as it proves reliable on the tasks it's handling.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "AI Agents",
      href: "/ai-agents-solution",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/ai-agents.jpeg",
    imageAlt: "AI Agents - TechBliss",
    eyebrow: "AI Agents by TechBliss",
    titleHtml: "AI Agents",
    subheading: "TechBliss delivers end-to-end AI Agents — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "AI Agents Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Intelligent Process Automation",
        text: "Enhance business efficiency with AI-powered automation.",
      },
      {
        icon: "fas fa-headset",
        title: "Seamless AI Integration",
        text: "Deploy AI agents across multiple platforms for business growth.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for AI Agents?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "24/7 Automation",
        body: "24/7 Automation – AI agents work round the clock to handle tasks efficiently",
      },
      {
        icon: "fas fa-cloud",
        title: "Smart Decision-Making",
        body: "Smart Decision-Making – AI-driven insights for improved business operations",
      },
      {
        icon: "fas fa-sync",
        title: "Seamless Integration",
        body: "Seamless Integration – Connect AI agents with CRMs, ERPs, and communication platforms",
      },
      {
        icon: "fas fa-users",
        title: "Personalized Customer Interactions",
        body: "Personalized Customer Interactions – AI adapts to user behavior and preferences",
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
        text: "TechBliss handled our AI Agents rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in AI Agents saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about AI Agents",
    items: [
      {
        question: "What industries can benefit from AI agents?",
        answer: "Any business with a repetitive, multi-step task that currently requires manual effort — the specific industry matters less than whether that kind of task actually exists in your workflow.",
      },
      {
        question: "Can AI agents be customized for my business needs?",
        answer: "Yes — the agent is built around the specific task and systems you need it to interact with, not a generic assistant retrofitted to your business.",
      },
      {
        question: "Do you provide ongoing support and training for AI agents?",
        answer: "Yes, including monitoring the agent's actions early on and adjusting its scope over time as it proves reliable on the tasks it's handling.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your AI Agents Journey Today",
    text: "Let our certified experts handle your AI Agents implementation end-to-end.",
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
