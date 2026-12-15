/**
 * Service hub content for /seo-solution
 * Source: techbliss_v1/assets/data/services/seo-solution.json
 * Legacy canonical: https://techbliss.in/seo-solution.html
 * New canonical:    https://techbliss.in/seo-solution
 */
import type { LandingPageData } from "@/types/landing";

export const seoSolutionData: LandingPageData = {
  meta: {
    title: "Seo Solution | TechBliss",
    canonical: "https://techbliss.in/seo-solution",
    ogImage: "assets/img/products/seo-solution.jpeg",
    ogTitle: "Seo Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Seo Solution | TechBliss",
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
        name: "Seo Solution | TechBliss",
        url: "https://techbliss.in/seo-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How long does it take to see SEO results?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Meaningful movement typically takes a few months rather than weeks, since search engines need to recrawl and re-evaluate a site before rankings shift — how competitive your industry is affects the timeline more than anything we control directly.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide local SEO services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — Google Business Profile optimization and local citation consistency matter most for businesses that depend on nearby customers finding them, which local SEO specifically targets.",
            },
          },
          {
            "@type": "Question",
            name: "Can you help with e-Commerce SEO?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, including product page structure and structured data, since product pages have different SEO requirements than a typical content page.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Search Engine Optimization (SEO)",
      href: "/seo-solution",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/seo-solution.jpeg",
    imageAlt: "Search Engine Optimization (SEO) - TechBliss",
    eyebrow: "Search Engine Optimization (SEO) by TechBliss",
    titleHtml: "Search Engine Optimization (SEO)",
    subheading: "TechBliss delivers end-to-end Search Engine Optimization (SEO) — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Search Engine Optimization (SEO) Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Data-Driven SEO Strategies",
        text: "Boost rankings with customized SEO techniques tailored to your business.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 SEO Monitoring & Support",
        text: "Ensure continuous optimization and performance tracking with expert assistance.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Search Engine Optimization (SEO)?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Higher Search Rankings",
        body: "Higher Search Rankings – Improve visibility on Google, Bing, and other search engines",
      },
      {
        icon: "fas fa-cloud",
        title: "Increased Organic Traffic",
        body: "Increased Organic Traffic – Drive targeted visitors to your website",
      },
      {
        icon: "fas fa-sync",
        title: "Better User Experience",
        body: "Better User Experience – Optimize website performance and usability",
      },
      {
        icon: "fas fa-users",
        title: "Sustainable Growth",
        body: "Sustainable Growth – Long-term digital success with white-hat SEO strategies",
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
        text: "TechBliss handled our Search Engine Optimization (SEO) rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Search Engine Optimization (SEO) saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Search Engine Optimization (SEO)",
    items: [
      {
        question: "How long does it take to see SEO results?",
        answer: "Meaningful movement typically takes a few months rather than weeks, since search engines need to recrawl and re-evaluate a site before rankings shift — how competitive your industry is affects the timeline more than anything we control directly.",
      },
      {
        question: "Do you provide local SEO services?",
        answer: "Yes — Google Business Profile optimization and local citation consistency matter most for businesses that depend on nearby customers finding them, which local SEO specifically targets.",
      },
      {
        question: "Can you help with e-Commerce SEO?",
        answer: "Yes, including product page structure and structured data, since product pages have different SEO requirements than a typical content page.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Search Engine Optimization (SEO) Journey Today",
    text: "Let our certified experts handle your Search Engine Optimization (SEO) implementation end-to-end.",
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
