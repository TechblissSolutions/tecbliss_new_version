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
    canonical: "https://techbliss.in/performance-marketing-solution",
    ogImage: "assets/img/products/performance-marketing.jpeg",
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
  variant: "hub",
  hero: {
    image: "assets/img/products/performance-marketing.jpeg",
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
        body: "Data-Driven Approach – Optimize campaigns based on real-time insights",
      },
      {
        icon: "fas fa-cloud",
        title: "Higher ROI",
        body: "Higher ROI – Maximize returns with conversion-focused strategies",
      },
      {
        icon: "fas fa-sync",
        title: "Targeted Advertising",
        body: "Targeted Advertising – Reach the right audience at the right time",
      },
      {
        icon: "fas fa-users",
        title: "Scalable Growth",
        body: "Scalable Growth – Adjust budgets and strategies based on performance",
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
        text: "TechBliss handled our Performance Marketing rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Performance Marketing saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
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
