/**
 * Service hub content for /ai-generated-content
 * Source: techbliss_v1/assets/data/services/ai-generated-content.json
 * Legacy canonical: https://techbliss.in/ai-generated-content.html
 * New canonical:    https://techbliss.in/ai-generated-content
 */
import type { LandingPageData } from "@/types/landing";

export const aiGeneratedContentData: LandingPageData = {
  meta: {
    title: "Ai Generated Content | TechBliss",
    canonical: "https://techbliss.in/ai-generated-content",
    ogImage: "assets/img/products/ai-generated-content.jpeg",
    ogTitle: "Ai Generated Content | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Ai Generated Content | TechBliss",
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
        name: "Ai Generated Content | TechBliss",
        url: "https://techbliss.in/ai-generated-content",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Can AI-generated songs be customized for different industries?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — custom compositions are produced for advertisements, branding, and entertainment use, matched to whatever style and tone the project calls for.",
            },
          },
          {
            "@type": "Question",
            name: "How does AI improve photo and video quality?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "AI tools enhance resolution, remove imperfections, and apply consistent artistic styles, producing polished output faster than manual editing alone.",
            },
          },
          {
            "@type": "Question",
            name: "What are the usage rights for AI-generated content?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Copyright law around AI-generated content is still evolving and varies by jurisdiction and how the content is created — we'll walk through what that means for your specific project rather than giving a blanket guarantee that doesn't reflect the actual legal landscape.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Custom AI-Generated Content (Songs, Photos, Videos)",
      href: "/ai-generated-content",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/ai-generated-content.jpeg",
    imageAlt: "Custom AI-Generated Content (Songs, Photos, Videos) - TechBliss",
    eyebrow: "Custom AI-Generated Content (Songs, Photos, Videos) by TechBliss",
    titleHtml: "Custom AI-Generated Content (Songs, Photos, Videos)",
    subheading: "TechBliss delivers end-to-end Custom AI-Generated Content (Songs, Photos, Videos) — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Custom AI-Generated Content (Songs, Photos, Videos) Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Personalized AI-Driven Content",
        text: "Get unique, AI-generated songs, photos, and videos tailored to your brand’s style.",
      },
      {
        icon: "fas fa-headset",
        title: "Effortless High-Quality Production",
        text: "AI automates and enhances content creation, saving time and resources.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Custom AI-Generated Content (Songs, Photos, Videos)?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Fast & Scalable Content Creation",
        body: "Fast & Scalable Content Creation – Generate media content in minutes with AI.",
      },
      {
        icon: "fas fa-cloud",
        title: "Unique & Customizable",
        body: "Unique & Customizable – Tailored songs, images, and videos that match brand identity.",
      },
      {
        icon: "fas fa-sync",
        title: "Cost-Effective",
        body: "Cost-Effective – Reduce production costs while maintaining high-quality outputs.",
      },
      {
        icon: "fas fa-users",
        title: "AI-Powered Creativity",
        body: "AI-Powered Creativity – Advanced algorithms generate engaging, trend-driven content.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Seamless Integration",
        body: "Seamless Integration – Content optimized for social media, websites, and digital ads.",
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
        text: "TechBliss handled our Custom AI-Generated Content (Songs, Photos, Videos) rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Custom AI-Generated Content (Songs, Photos, Videos) saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Custom AI-Generated Content (Songs, Photos, Videos)",
    items: [
      {
        question: "Can AI-generated songs be customized for different industries?",
        answer: "Yes — custom compositions are produced for advertisements, branding, and entertainment use, matched to whatever style and tone the project calls for.",
      },
      {
        question: "How does AI improve photo and video quality?",
        answer: "AI tools enhance resolution, remove imperfections, and apply consistent artistic styles, producing polished output faster than manual editing alone.",
      },
      {
        question: "What are the usage rights for AI-generated content?",
        answer: "Copyright law around AI-generated content is still evolving and varies by jurisdiction and how the content is created — we'll walk through what that means for your specific project rather than giving a blanket guarantee that doesn't reflect the actual legal landscape.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Custom AI-Generated Content (Songs, Photos, Videos) Journey Today",
    text: "Let our certified experts handle your Custom AI-Generated Content (Songs, Photos, Videos) implementation end-to-end.",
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
