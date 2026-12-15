/**
 * Service hub content for /conversion-rate-optimization
 * Source: techbliss_v1/assets/data/services/conversion-rate-optimization.json
 * Legacy canonical: https://techbliss.in/conversion-rate-optimization.html
 * New canonical:    https://techbliss.in/conversion-rate-optimization
 */
import type { LandingPageData } from "@/types/landing";

export const conversionRateOptimizationData: LandingPageData = {
  meta: {
    title: "Conversion Rate Optimization | TechBliss",
    canonical: "https://techbliss.in/conversion-rate-optimization",
    ogImage: "assets/img/products/conversion-rate-optimization.jpeg",
    ogTitle: "Conversion Rate Optimization | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Conversion Rate Optimization | TechBliss",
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
        name: "Conversion Rate Optimization | TechBliss",
        url: "https://techbliss.in/conversion-rate-optimization",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is Conversion Rate Optimization (CRO)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It's the practice of improving what percentage of your existing visitors take a desired action — filling out a form, completing a purchase — based on observed behavior rather than guesswork about what might work better.",
            },
          },
          {
            "@type": "Question",
            name: "How does A/B testing improve conversions?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It replaces opinion with evidence — two versions of a page run simultaneously, and the one that actually performs better with real visitors wins, rather than whichever version looked better in a meeting.",
            },
          },
          {
            "@type": "Question",
            name: "Can CRO work for eCommerce and service-based businesses?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, though what counts as a 'conversion' differs — a completed purchase for e-commerce versus a booked consultation for a service business — so the specific pages and tests we prioritize depend on that distinction.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Conversion Rate Optimization (CRO)",
      href: "/conversion-rate-optimization",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/conversion-rate-optimization.jpeg",
    imageAlt: "Conversion Rate Optimization (CRO) - TechBliss",
    eyebrow: "Conversion Rate Optimization (CRO) by TechBliss",
    titleHtml: "Conversion Rate Optimization (CRO)",
    subheading: "TechBliss delivers end-to-end Conversion Rate Optimization (CRO) — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Conversion Rate Optimization (CRO) Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Data-Driven Growth",
        text: "Enhance conversions with AI-powered insights and strategic optimizations.",
      },
      {
        icon: "fas fa-headset",
        title: "Optimized User Experience",
        text: "Improve website navigation, engagement, and usability for higher retention.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Conversion Rate Optimization (CRO)?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Higher Conversion Rates",
        body: "Higher Conversion Rates – Optimize user journeys for better engagement and conversions.",
      },
      {
        icon: "fas fa-cloud",
        title: "A/B Testing & Experimentation",
        body: "A/B Testing & Experimentation – Test variations to improve performance and maximize ROI.",
      },
      {
        icon: "fas fa-sync",
        title: "Landing Page Optimization",
        body: "Landing Page Optimization – Improve design, content, and CTAs for better results.",
      },
      {
        icon: "fas fa-users",
        title: "Data-Driven Decision Making",
        body: "Data-Driven Decision Making – Leverage analytics and AI-driven insights.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Funnel Optimization",
        body: "Funnel Optimization – Refine each stage of the sales funnel for higher efficiency.",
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
        text: "TechBliss handled our Conversion Rate Optimization (CRO) rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Conversion Rate Optimization (CRO) saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Conversion Rate Optimization (CRO)",
    items: [
      {
        question: "What is Conversion Rate Optimization (CRO)?",
        answer: "It's the practice of improving what percentage of your existing visitors take a desired action — filling out a form, completing a purchase — based on observed behavior rather than guesswork about what might work better.",
      },
      {
        question: "How does A/B testing improve conversions?",
        answer: "It replaces opinion with evidence — two versions of a page run simultaneously, and the one that actually performs better with real visitors wins, rather than whichever version looked better in a meeting.",
      },
      {
        question: "Can CRO work for eCommerce and service-based businesses?",
        answer: "Yes, though what counts as a 'conversion' differs — a completed purchase for e-commerce versus a booked consultation for a service business — so the specific pages and tests we prioritize depend on that distinction.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Conversion Rate Optimization (CRO) Journey Today",
    text: "Let our certified experts handle your Conversion Rate Optimization (CRO) implementation end-to-end.",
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
