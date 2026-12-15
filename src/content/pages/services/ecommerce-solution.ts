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
      ogTitle: "Ecommerce Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Ecommerce Solution",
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
          name: "Ecommerce Solution",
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
        label: "Ecommerce Solution",
        href: "/ecommerce-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Ecommerce Solution | TechBliss",
      body: "M o s",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Ecommerce Solution Services",
      items: [
        {
          icon: "cog",
          title: "Custom e-Commerce Website & App Development",
          body: "Custom e-Commerce Website & App Development",
        },
        {
          icon: "cog",
          title: "Shopping Cart & Checkout Optimization",
          body: "Shopping Cart & Checkout Optimization",
        },
        {
          icon: "cog",
          title: "Payment Gateway & Logistics Integration",
          body: "Payment Gateway & Logistics Integration",
        },
        {
          icon: "cog",
          title: "Inventory & Order Management System",
          body: "Inventory & Order Management System",
        },
        {
          icon: "cog",
          title: "24/7 e-Commerce Support & Maintenance",
          body: "24/7 e-Commerce Support & Maintenance",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Ecommerce Solution?",
      items: [
        {
          icon: "check",
          title: "Custom e-Commerce Platforms",
          body: "Custom e-Commerce Platforms – Tailored solutions for B2B & B2C businesses",
        },
        {
          icon: "check",
          title: "Secure Payment Integration",
          body: "Secure Payment Integration – Multiple gateways with encryption & fraud protection",
        },
        {
          icon: "check",
          title: "SEO & Marketing Optimization",
          body: "SEO & Marketing Optimization – Improve online visibility and sales",
        },
        {
          icon: "check",
          title: "Mobile-Responsive Design",
          body: "Mobile-Responsive Design – Seamless shopping experience across devices",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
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
  };
