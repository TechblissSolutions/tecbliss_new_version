/**
 * Service hub content for /ecommerce-solution
 * Source: techbliss_v1/assets/data/services/ecommerce-solution.json
 * Legacy canonical: https://techbliss.in/ecommerce-solution.html
 * New canonical:    https://techbliss.in/ecommerce-solution
 */
import type { LandingPageData } from "@/types/landing";

export const ecommerceSolutionData: LandingPageData = {
  meta: {
    title: "Ecommerce Solution | TechBliss",
    canonical: "https://techbliss.in/ecommerce-solution",
    ogImage: "assets/img/products/ecommerce-solution.jpeg",
    ogTitle: "Ecommerce Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Ecommerce Solution | TechBliss",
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
        name: "Ecommerce Solution | TechBliss",
        url: "https://techbliss.in/ecommerce-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What platforms do you use for e-Commerce development?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Shopify, WooCommerce, or a custom build — the choice depends on catalog size, budget, and whether your requirements fit a standard platform or need something built specifically.",
            },
          },
          {
            "@type": "Question",
            name: "Can you integrate multiple payment gateways?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — PayPal, Stripe, Razorpay, UPI, and others, chosen based on which payment methods your actual customers prefer to use.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide SEO and digital marketing for e-Commerce sites?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, product page SEO and structured data are handled as part of the build, since search traffic tends to convert better for e-commerce than most paid channels.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "e-Commerce Solution",
      href: "/ecommerce-solution",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/ecommerce-solution.jpeg",
    imageAlt: "e-Commerce Solution - TechBliss",
    eyebrow: "e-Commerce Solution by TechBliss",
    titleHtml: "e-Commerce Solution",
    subheading: "TechBliss delivers end-to-end e-Commerce Solution — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "e-Commerce Solution Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Scalable & Secure Platforms",
        text: "Build a fast, reliable, and scalable e-Commerce store with advanced security.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Technical Assistance",
        text: "Ensure uninterrupted business operations with round-the-clock support.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for e-Commerce Solution?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Custom e-Commerce Platforms",
        body: "Custom e-Commerce Platforms – Tailored solutions for B2B & B2C businesses",
      },
      {
        icon: "fas fa-cloud",
        title: "Secure Payment Integration",
        body: "Secure Payment Integration – Multiple gateways with encryption & fraud protection",
      },
      {
        icon: "fas fa-sync",
        title: "SEO & Marketing Optimization",
        body: "SEO & Marketing Optimization – Improve online visibility and sales",
      },
      {
        icon: "fas fa-users",
        title: "Mobile-Responsive Design",
        body: "Mobile-Responsive Design – Seamless shopping experience across devices",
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
        text: "TechBliss handled our e-Commerce Solution rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in e-Commerce Solution saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about e-Commerce Solution",
    items: [
      {
        question: "What platforms do you use for e-Commerce development?",
        answer: "Shopify, WooCommerce, or a custom build — the choice depends on catalog size, budget, and whether your requirements fit a standard platform or need something built specifically.",
      },
      {
        question: "Can you integrate multiple payment gateways?",
        answer: "Yes — PayPal, Stripe, Razorpay, UPI, and others, chosen based on which payment methods your actual customers prefer to use.",
      },
      {
        question: "Do you provide SEO and digital marketing for e-Commerce sites?",
        answer: "Yes, product page SEO and structured data are handled as part of the build, since search traffic tends to convert better for e-commerce than most paid channels.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your e-Commerce Solution Journey Today",
    text: "Let our certified experts handle your e-Commerce Solution implementation end-to-end.",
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
