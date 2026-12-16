/**
 * Service hub content for /ai-influencers-solution
 * Source: techbliss_v1/assets/data/services/ai-influencers-solution.json
 * Legacy canonical: https://techbliss.in/ai-influencers-solution.html
 * New canonical:    https://techbliss.in/ai-influencers-solution
 */
import type { LandingPageData } from "@/types/landing";

export const aiInfluencersSolutionData: LandingPageData = {
  meta: {
    title: "Ai Influencers Solution | TechBliss",
    description: "TechBliss creates AI-powered influencers for songs, photos, and videos, using deep learning and automation for engaging digital content.",
    canonical: "https://techbliss.in/ai-influencers-solution",
    ogImage: "/assets/img/gallery/ai-influencer.jpg",
    ogTitle: "Ai Influencers Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Ai Influencers Solution | TechBliss",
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
        name: "Ai Influencers Solution | TechBliss",
        url: "https://techbliss.in/ai-influencers-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How do AI influencers create songs, photos, and videos?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Generative AI models produce the persona's visual likeness and voice consistently across content, built from a reference design established at the start of the project rather than generated fresh and inconsistently each time.",
            },
          },
          {
            "@type": "Question",
            name: "Can AI-generated content be customized for my brand?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — the persona's look, voice, and personality are designed around your brand from the outset, not adapted from a stock template.",
            },
          },
          {
            "@type": "Question",
            name: "What industries can benefit from AI influencers?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Entertainment, fashion, advertising, and e-commerce brands looking for a consistent recurring character tend to get the most value, since the format rewards ongoing use rather than a single campaign.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "AI Influencers (Songs, Photos, Videos)",
      href: "/ai-influencers-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "This is about building a recurring virtual persona — a consistent AI character your brand uses across campaigns, not a one-off generated image or clip. We design the persona's visual identity and voice once, then produce ongoing content around it — photos, videos, even original music — so the same recognizable face represents your brand consistently over time, the way a human brand ambassador would, minus the scheduling and appearance-fee constraints of hiring one.",
    "additionalInfo": "Consistency is the entire point of a persona — if the AI influencer looks noticeably different from one post to the next, it stops reading as a character and starts reading as disconnected generated images. We maintain a reference model for the persona's appearance across every piece of content produced, precisely to avoid that drift.",
    "keyFeatures": [
      "AI-Generated Music Composition for Branding & Advertising",
      "Realistic AI Photos for Social Media & Marketing Campaigns",
      "AI-Driven Video Production with Human-Like Expressions & Speech",
      "Seamless Integration with Social Media, Ads, and Digital Campaigns",
      "Performance Analytics & AI Optimization for Targeted Engagement"
    ]
  },
  hero: {
    image: "/assets/img/gallery/ai-influencer.jpg",
    imageAlt: "AI Influencers (Songs, Photos, Videos) - TechBliss",
    eyebrow: "AI Influencers (Songs, Photos, Videos) by TechBliss",
    titleHtml: "AI Influencers (Songs, Photos, Videos)",
    subheading: "TechBliss delivers end-to-end AI Influencers (Songs, Photos, Videos) — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "AI Influencers (Songs, Photos, Videos) Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "AI-Powered Creativity",
        text: "Harness AI to create music, images, and videos that enhance brand storytelling.",
      },
      {
        icon: "fas fa-headset",
        title: "Scalable & Future-Ready Content",
        text: "Produce unlimited high-quality digital assets with AI-driven efficiency.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for AI Influencers (Songs, Photos, Videos)?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "AI-Generated Songs",
        text: "AI-Generated Songs – Create unique, brand-aligned music tracks with AI-powered composition.",
      },
      {
        icon: "fas fa-cloud",
        title: "Lifelike AI Photos",
        text: "Lifelike AI Photos – Generate stunning images of AI influencers for campaigns and branding.",
      },
      {
        icon: "fas fa-sync",
        title: "Automated Video Production",
        text: "Automated Video Production – AI-driven influencers can produce high-quality videos with engaging storytelling.",
      },
      {
        icon: "fas fa-users",
        title: "Cost-Effective Content Creation",
        text: "Cost-Effective Content Creation – Reduce production costs while maintaining high creative quality.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Customizable AI Personalities",
        text: "Customizable AI Personalities – Tailor AI influencers to fit your brand’s identity and style.",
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
    title: "Frequently Asked Questions about AI Influencers (Songs, Photos, Videos)",
    items: [
      {
        question: "How do AI influencers create songs, photos, and videos?",
        answer: "Generative AI models produce the persona's visual likeness and voice consistently across content, built from a reference design established at the start of the project rather than generated fresh and inconsistently each time.",
      },
      {
        question: "Can AI-generated content be customized for my brand?",
        answer: "Yes — the persona's look, voice, and personality are designed around your brand from the outset, not adapted from a stock template.",
      },
      {
        question: "What industries can benefit from AI influencers?",
        answer: "Entertainment, fashion, advertising, and e-commerce brands looking for a consistent recurring character tend to get the most value, since the format rewards ongoing use rather than a single campaign.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your AI Influencers (Songs, Photos, Videos) Journey Today",
    text: "Let our certified experts handle your AI Influencers (Songs, Photos, Videos) implementation end-to-end.",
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
