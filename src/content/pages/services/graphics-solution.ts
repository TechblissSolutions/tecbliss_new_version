/**
 * Service hub content for /graphics-solution
 * Source: techbliss_v1/assets/data/services/graphics-solution.json
 * Legacy canonical: https://techbliss.in/graphics-solution.html
 * New canonical:    https://techbliss.in/graphics-solution
 */
import type { LandingPageData } from "@/types/landing";

export const graphicsSolutionData: LandingPageData = {
  meta: {
    title: "Graphics Solution | TechBliss",
    canonical: "https://techbliss.in/graphics-solution",
    ogImage: "assets/img/products/graphics-solution.jpeg",
    ogTitle: "Graphics Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Graphics Solution | TechBliss",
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
        name: "Graphics Solution | TechBliss",
        url: "https://techbliss.in/graphics-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What types of graphic design services do you offer?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Logo and brand identity, social media graphics, UI/UX design, and print or presentation materials — all built from the same underlying brand system so nothing looks disconnected from the rest.",
            },
          },
          {
            "@type": "Question",
            name: "Can you create graphics tailored to our brand guidelines?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — if brand guidelines already exist we work within them; if they don't, we help establish them as part of the project so future materials have something consistent to follow.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide unlimited revisions on designs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We include multiple rounds of revisions to get the direction right, since the goal is a design the business is actually confident using everywhere, not just one that technically meets the brief.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Graphics Solution",
      href: "/graphics-solution",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/graphics-solution.jpeg",
    imageAlt: "Graphics Solution - TechBliss",
    eyebrow: "Graphics Solution by TechBliss",
    titleHtml: "Graphics Solution",
    subheading: "TechBliss delivers end-to-end Graphics Solution — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Graphics Solution Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Creative & Unique Designs",
        text: "Enhance brand recognition with professional, customized graphics.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Graphic Design Support",
        text: "Get expert assistance for revisions, updates, and creative guidance.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Graphics Solution?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Brand Identity",
        body: "Brand Identity – Create a unique and recognizable brand presence",
      },
      {
        icon: "fas fa-cloud",
        title: "Engaging Visuals",
        body: "Engaging Visuals – High-quality graphics that capture audience attention",
      },
      {
        icon: "fas fa-sync",
        title: "Marketing Impact",
        body: "Marketing Impact – Enhance social media, ads, and print materials",
      },
      {
        icon: "fas fa-users",
        title: "Custom Designs",
        body: "Custom Designs – Tailored graphics that fit your business needs",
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
        text: "TechBliss handled our Graphics Solution rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Graphics Solution saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Graphics Solution",
    items: [
      {
        question: "What types of graphic design services do you offer?",
        answer: "Logo and brand identity, social media graphics, UI/UX design, and print or presentation materials — all built from the same underlying brand system so nothing looks disconnected from the rest.",
      },
      {
        question: "Can you create graphics tailored to our brand guidelines?",
        answer: "Yes — if brand guidelines already exist we work within them; if they don't, we help establish them as part of the project so future materials have something consistent to follow.",
      },
      {
        question: "Do you provide unlimited revisions on designs?",
        answer: "We include multiple rounds of revisions to get the direction right, since the goal is a design the business is actually confident using everywhere, not just one that technically meets the brief.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Graphics Solution Journey Today",
    text: "Let our certified experts handle your Graphics Solution implementation end-to-end.",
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
