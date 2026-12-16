/**
 * Service hub content for /ecommerce-product-videos
 * Source: techbliss_v1/assets/data/services/ecommerce-product-videos.json
 * Legacy canonical: https://techbliss.in/ecommerce-product-videos.html
 * New canonical:    https://techbliss.in/ecommerce-product-videos
 */
import type { LandingPageData } from "@/types/landing";

export const ecommerceProductVideosData: LandingPageData = {
  meta: {
    title: "E-Commerce & Product Videos | TechBliss",
    description: "TechBliss specializes in high-quality e-commerce and product videos — explainer videos and 360-degree showcases that drive conversions.",
    canonical: "https://techbliss.in/ecommerce-product-videos",
    keywords: "e-commerce videos, product videos, product explainer videos, demo videos, 360-degree product showcases, promotional videos, video marketing, Amazon videos, Shopify videos, Flipkart videos, e-commerce marketing",
    ogImage: "/assets/img/gallery/e-commerce-product-videos.jpg",
    ogTitle: "E-Commerce & Product Videos | TechBliss Solution",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "E-Commerce & Product Videos | TechBliss Solution",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "TechBliss specializes in high-quality e-commerce and product videos — explainer videos and 360-degree showcases that drive conversions.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "E-Commerce & Product Videos | TechBliss Solution",
        url: "https://techbliss.in/ecommerce-product-videos",
        description: "TechBliss specializes in high-quality e-commerce and product videos — explainer videos and 360-degree showcases that drive conversions.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How do product videos help increase sales?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "They answer the practical questions a photo can't — actual size, how something functions, build quality — which is exactly what reduces the hesitation that stops someone from completing a purchase.",
            },
          },
          {
            "@type": "Question",
            name: "Can you create videos for different e-commerce platforms?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — Amazon, Flipkart, and Shopify each have different format and length requirements, and videos are produced to match the specific platform they're going on.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide 360-degree product video production?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, particularly useful for products where shape and detail from every angle matters to a buying decision — furniture and jewelry are common examples.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "E-Commerce & Product Videos",
      href: "/ecommerce-product-videos",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "A product photo shows what something looks like; a product video answers the questions a photo can't — how big is it actually, how does the zipper work, what does it sound like when it turns on. These videos are built to close that information gap on a listing page, formatted to each platform's specific requirements (Amazon, Flipkart, Shopify all have different aspect ratio and length constraints), since a video that gets rejected for the wrong format helps nobody.",
    "additionalInfo": "The goal is reducing purchase hesitation, not winning a design award — a clear, well-lit demo that answers the obvious questions about size, function, and quality usually converts better than an artistically shot video that looks impressive but doesn't actually show what a buyer needs to see before clicking purchase.",
    "keyFeatures": [
      "Product Showcase & Explainer Videos",
      "360° Product Views & Demo Videos",
      "Amazon, Flipkart & Shopify Optimized Content",
      "Social Media & Video Ads Production",
      "High-Definition Cinematic Editing & Motion Graphics"
    ]
  },
  hero: {
    image: "/assets/img/gallery/e-commerce-product-videos.jpg",
    imageAlt: "E-Commerce & Product Videos - TechBliss",
    eyebrow: "E-Commerce & Product Videos by TechBliss",
    titleHtml: "E-Commerce & Product Videos",
    subheading: "TechBliss specializes in high-quality e-commerce and product videos — explainer videos and 360-degree showcases that drive conversions.",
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
    title: "E-Commerce & Product Videos Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "High-Quality Visual Storytelling",
        text: "Engaging and dynamic product videos that capture customer attention and drive conversions.",
      },
      {
        icon: "fas fa-headset",
        title: "Optimized for e-Commerce Platforms",
        text: "Videos tailored for Amazon, Flipkart, Shopify, and social media for maximum impact.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for E-Commerce & Product Videos?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Boost Sales",
        text: "Boost Sales – High-quality videos increase purchase confidence and conversions.",
      },
      {
        icon: "fas fa-cloud",
        title: "Professional Presentation",
        text: "Professional Presentation – Showcase product features with engaging visuals.",
      },
      {
        icon: "fas fa-sync",
        title: "Multi-Platform Optimization",
        text: "Multi-Platform Optimization – Designed for e-commerce sites, social media, and ads.",
      },
      {
        icon: "fas fa-users",
        title: "Engaging & Informative",
        text: "Engaging & Informative – Help customers make informed buying decisions.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "SEO & Engagement Boost",
        text: "SEO & Engagement Boost – Optimized videos improve search rankings and reach.",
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
    title: "Frequently Asked Questions about E-Commerce & Product Videos",
    items: [
      {
        question: "How do product videos help increase sales?",
        answer: "They answer the practical questions a photo can't — actual size, how something functions, build quality — which is exactly what reduces the hesitation that stops someone from completing a purchase.",
      },
      {
        question: "Can you create videos for different e-commerce platforms?",
        answer: "Yes — Amazon, Flipkart, and Shopify each have different format and length requirements, and videos are produced to match the specific platform they're going on.",
      },
      {
        question: "Do you provide 360-degree product video production?",
        answer: "Yes, particularly useful for products where shape and detail from every angle matters to a buying decision — furniture and jewelry are common examples.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your E-Commerce & Product Videos Journey Today",
    text: "Let our certified experts handle your E-Commerce & Product Videos implementation end-to-end.",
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
