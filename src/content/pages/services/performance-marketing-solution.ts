/**
 * Service hub content for /performance-marketing-solution
 * Source: techbliss_v1/assets/data/services/performance-marketing-solution.json
 * Legacy canonical: https://techbliss.in/performance-marketing-solution.html
 * New canonical:    https://techbliss.in/performance-marketing-solution
 */
import type { LandingPageData } from "@/types/landing";

export const performanceMarketingSolutionData: LandingPageData = {
  meta: {
    title: "Performance Marketing Solution | TechBliss",
    description: "Maximize ROI with TechBliss's performance marketing — PPC advertising, conversion rate optimization, remarketing, and analytics to boost sales.",
    canonical: "https://techbliss.in/performance-marketing-solution",
    ogImage: "/assets/img/gallery/performance_marketing.webp",
    ogTitle: "Performance Marketing Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Performance Marketing Solution | TechBliss",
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
        name: "Performance Marketing Solution | TechBliss",
        url: "https://techbliss.in/performance-marketing-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is performance marketing?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It's paid advertising measured strictly against outcomes — cost per lead or return on ad spend — rather than reach or impressions, which look impressive but don't necessarily mean anything sold.",
            },
          },
          {
            "@type": "Question",
            name: "Which platforms do you run ads on?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Google Ads, Meta (Facebook/Instagram), and LinkedIn are the main three — which combination makes sense depends on whether you're targeting consumers or other businesses.",
            },
          },
          {
            "@type": "Question",
            name: "How do you track campaign success?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Cost per lead, return on ad spend, and conversion rate are the core numbers we optimize toward, reviewed and adjusted on an ongoing basis rather than checked once a month after budget's already spent.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Performance Marketing",
      href: "/performance-marketing-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "Performance marketing is the side of digital advertising that lives or dies by the numbers — cost per lead, return on ad spend, conversion rate — not impressions or reach. We run and continuously adjust paid campaigns across Google Ads, Meta, and LinkedIn based on what the data actually shows, reallocating budget away from underperforming ad sets rather than letting a campaign run on autopilot once it's live.",
    "additionalInfo": "Retargeting tends to be the highest-return piece most businesses underuse — someone who visited your site and left without converting is a warmer prospect than a cold audience, and remarketing campaigns are built to reach exactly that group before they forget about you.",
    "keyFeatures": [
      "Pay-Per-Click (PPC) Advertising",
      "Google Ads & Social Media Ad Campaigns",
      "Conversion Rate Optimization (CRO)",
      "Remarketing & Retargeting Strategies",
      "24/7 Campaign Monitoring & Optimization"
    ]
  },
  hero: {
    image: "/assets/img/gallery/performance_marketing.webp",
    imageAlt: "Performance Marketing - TechBliss",
    eyebrow: "Performance Marketing by TechBliss",
    titleHtml: "Performance Marketing",
    subheading: "TechBliss delivers end-to-end Performance Marketing — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Performance Marketing Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "ROI-Driven Campaigns",
        text: "Maximize your ad spend with data-backed performance marketing strategies.",
      },
      {
        icon: "fas fa-headset",
        title: "Real-Time Tracking & Optimization",
        text: "Continuously optimize campaigns for better results and higher conversions.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Performance Marketing?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Data-Driven Approach",
        text: "Data-Driven Approach – Optimize campaigns based on real-time insights",
      },
      {
        icon: "fas fa-cloud",
        title: "Higher ROI",
        text: "Higher ROI – Maximize returns with conversion-focused strategies",
      },
      {
        icon: "fas fa-sync",
        title: "Targeted Advertising",
        text: "Targeted Advertising – Reach the right audience at the right time",
      },
      {
        icon: "fas fa-users",
        title: "Scalable Growth",
        text: "Scalable Growth – Adjust budgets and strategies based on performance",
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
    title: "Frequently Asked Questions about Performance Marketing",
    items: [
      {
        question: "What is performance marketing?",
        answer: "It's paid advertising measured strictly against outcomes — cost per lead or return on ad spend — rather than reach or impressions, which look impressive but don't necessarily mean anything sold.",
      },
      {
        question: "Which platforms do you run ads on?",
        answer: "Google Ads, Meta (Facebook/Instagram), and LinkedIn are the main three — which combination makes sense depends on whether you're targeting consumers or other businesses.",
      },
      {
        question: "How do you track campaign success?",
        answer: "Cost per lead, return on ad spend, and conversion rate are the core numbers we optimize toward, reviewed and adjusted on an ongoing basis rather than checked once a month after budget's already spent.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Performance Marketing Journey Today",
    text: "Let our certified experts handle your Performance Marketing implementation end-to-end.",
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
