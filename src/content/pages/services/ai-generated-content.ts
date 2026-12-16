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
    description: "TechBliss offers custom AI-generated songs, photos, and videos for businesses, influencers, and content creators seeking unique brand media.",
    canonical: "https://techbliss.in/ai-generated-content",
    ogImage: "/assets/img/gallery/SOFTWARE-DEVELOPMENT-1920-X-1080.png",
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
  variant: 'hub',
  serviceDetails: {
    "overview": "Not every content need justifies building a full recurring persona — sometimes a business just needs a one-off background score for an ad, a set of AI-enhanced product photos, or a short animated clip for a single campaign. This service covers that ad-hoc, project-based AI content generation: a specific deliverable for a specific need, without the ongoing character-consistency work a persona-based project requires.",
    "additionalInfo": "Turnaround is faster than a persona project for exactly that reason — there's no reference model to build and maintain first, just the direct output you need. Style and tone are still matched to your brand, but scoped to the single piece of content being produced.",
    "keyFeatures": [
      "AI-Composed Music & Background Scores",
      "AI-Enhanced Photo Editing & Custom Artwork",
      "AI-Powered Video Generation & Animation",
      "Style & Tone Customization for Branding",
      "Multi-Platform Optimization (Social Media, Ads, Marketing)"
    ]
  },
  hero: {
    image: "/assets/img/gallery/SOFTWARE-DEVELOPMENT-1920-X-1080.png",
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
        text: "Fast & Scalable Content Creation – Generate media content in minutes with AI.",
      },
      {
        icon: "fas fa-cloud",
        title: "Unique & Customizable",
        text: "Unique & Customizable – Tailored songs, images, and videos that match brand identity.",
      },
      {
        icon: "fas fa-sync",
        title: "Cost-Effective",
        text: "Cost-Effective – Reduce production costs while maintaining high-quality outputs.",
      },
      {
        icon: "fas fa-users",
        title: "AI-Powered Creativity",
        text: "AI-Powered Creativity – Advanced algorithms generate engaging, trend-driven content.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Seamless Integration",
        text: "Seamless Integration – Content optimized for social media, websites, and digital ads.",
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
