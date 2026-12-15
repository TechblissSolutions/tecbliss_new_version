/**
 * Service hub content for /setup-implementation-solution
 * Source: techbliss_v1/assets/data/services/setup-implementation-solution.json
 * Legacy canonical: https://techbliss.in/setup-implementation-solution.html
 * New canonical:    https://techbliss.in/setup-implementation-solution
 */
import type { LandingPageData } from "@/types/landing";

export const setupImplementationSolutionData: LandingPageData = {
  meta: {
    title: "Setup Implementation Solution | TechBliss",
    canonical: "https://techbliss.in/setup-implementation-solution",
    ogImage: "assets/img/products/setup-implementation.jpeg",
    ogTitle: "Setup Implementation Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Setup Implementation Solution | TechBliss",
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
        name: "Setup Implementation Solution | TechBliss",
        url: "https://techbliss.in/setup-implementation-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What types of IT setups do you handle?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Cloud platforms, business software, and infrastructure deployments across businesses of different sizes — the approach scales with complexity rather than following one fixed process regardless of scope.",
            },
          },
          {
            "@type": "Question",
            name: "Can you migrate our existing data and systems?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Data migration specifically is handled as its own dedicated service — see Data Migration — since it has different planning requirements than a general software rollout.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide post-implementation support?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, support continues past go-live for the adjustment period when staff are still learning the new system and issues that only surface under real use come up.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Setup & Implementation",
      href: "/setup-implementation-solution",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/setup-implementation.jpeg",
    imageAlt: "Setup & Implementation - TechBliss",
    eyebrow: "Setup & Implementation by TechBliss",
    titleHtml: "Setup & Implementation",
    subheading: "TechBliss delivers end-to-end Setup & Implementation — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Setup & Implementation Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Customized IT Implementation",
        text: "Tailored setup solutions that align with your business needs.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Technical Assistance",
        text: "Ongoing support to ensure a smooth and uninterrupted transition.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Setup & Implementation?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Seamless Deployment",
        body: "Seamless Deployment – Quick and efficient setup with minimal downtime",
      },
      {
        icon: "fas fa-cloud",
        title: "Optimized Performance",
        body: "Optimized Performance – Configured for maximum efficiency and security",
      },
      {
        icon: "fas fa-sync",
        title: "Expert Guidance",
        body: "Expert Guidance – Dedicated professionals for smooth implementation",
      },
      {
        icon: "fas fa-users",
        title: "Scalability",
        body: "Scalability – Future-proof solutions tailored to business growth",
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
        text: "TechBliss handled our Setup & Implementation rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Setup & Implementation saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Setup & Implementation",
    items: [
      {
        question: "What types of IT setups do you handle?",
        answer: "Cloud platforms, business software, and infrastructure deployments across businesses of different sizes — the approach scales with complexity rather than following one fixed process regardless of scope.",
      },
      {
        question: "Can you migrate our existing data and systems?",
        answer: "Data migration specifically is handled as its own dedicated service — see Data Migration — since it has different planning requirements than a general software rollout.",
      },
      {
        question: "Do you provide post-implementation support?",
        answer: "Yes, support continues past go-live for the adjustment period when staff are still learning the new system and issues that only surface under real use come up.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Setup & Implementation Journey Today",
    text: "Let our certified experts handle your Setup & Implementation implementation end-to-end.",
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
