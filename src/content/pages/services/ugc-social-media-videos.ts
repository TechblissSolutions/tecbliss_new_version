/**
 * Service hub content for /ugc-social-media-videos
 * Source: techbliss_v1/assets/data/services/ugc-social-media-videos.json
 * Legacy canonical: https://techbliss.in/ugc-social-media-videos.html
 * New canonical:    https://techbliss.in/ugc-social-media-videos
 */
import type { LandingPageData } from "@/types/landing";

export const ugcSocialMediaVideosData: LandingPageData = {
  meta: {
    title: "Ugc Social Media Videos | TechBliss",
    canonical: "https://techbliss.in/ugc-social-media-videos",
    ogImage: "assets/img/products/ugc-social-media-videos.jpeg",
    ogTitle: "Ugc Social Media Videos | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Ugc Social Media Videos | TechBliss",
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
        name: "Ugc Social Media Videos | TechBliss",
        url: "https://techbliss.in/ugc-social-media-videos",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Why is UGC important for social media marketing?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It reads as more trustworthy than polished advertising, because it looks like it came from a real customer rather than a marketing department — that authenticity is exactly what performs on short-form platforms.",
            },
          },
          {
            "@type": "Question",
            name: "What types of social media videos do you create?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Reels, shorts, testimonials, and behind-the-scenes clips — all deliberately styled to feel native to the platform rather than like a traditional ad.",
            },
          },
          {
            "@type": "Question",
            name: "How can social media videos improve brand engagement?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Content that feels authentic gets watched longer and shared more than content that feels like advertising, which is the specific dynamic short-form platforms reward.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "UGC & Social Media Videos",
      href: "/ugc-social-media-videos",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/ugc-social-media-videos.jpeg",
    imageAlt: "UGC & Social Media Videos - TechBliss",
    eyebrow: "UGC & Social Media Videos by TechBliss",
    titleHtml: "UGC & Social Media Videos",
    subheading: "TechBliss delivers end-to-end UGC & Social Media Videos — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "UGC & Social Media Videos Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Authentic & Engaging Content",
        text: "UGC-based videos build trust and drive higher audience engagement.",
      },
      {
        icon: "fas fa-headset",
        title: "Platform-Specific Video Strategy",
        text: "Optimized videos tailored for each social media platform to maximize impact.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for UGC & Social Media Videos?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Boost Engagement",
        body: "Boost Engagement – Authentic UGC increases trust and audience interaction.",
      },
      {
        icon: "fas fa-cloud",
        title: "Viral Potential",
        body: "Viral Potential – Create shareable content that expands brand visibility.",
      },
      {
        icon: "fas fa-sync",
        title: "Optimized for Social Platforms",
        body: "Optimized for Social Platforms – Videos designed for Instagram, TikTok, YouTube, and more.",
      },
      {
        icon: "fas fa-users",
        title: "Cost-Effective Content Strategy",
        body: "Cost-Effective Content Strategy – Leverage user-generated content to reduce production costs.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Seamless Branding",
        body: "Seamless Branding – Custom videos aligned with your brand identity and marketing goals.",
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
        text: "TechBliss handled our UGC & Social Media Videos rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in UGC & Social Media Videos saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about UGC & Social Media Videos",
    items: [
      {
        question: "Why is UGC important for social media marketing?",
        answer: "It reads as more trustworthy than polished advertising, because it looks like it came from a real customer rather than a marketing department — that authenticity is exactly what performs on short-form platforms.",
      },
      {
        question: "What types of social media videos do you create?",
        answer: "Reels, shorts, testimonials, and behind-the-scenes clips — all deliberately styled to feel native to the platform rather than like a traditional ad.",
      },
      {
        question: "How can social media videos improve brand engagement?",
        answer: "Content that feels authentic gets watched longer and shared more than content that feels like advertising, which is the specific dynamic short-form platforms reward.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your UGC & Social Media Videos Journey Today",
    text: "Let our certified experts handle your UGC & Social Media Videos implementation end-to-end.",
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
