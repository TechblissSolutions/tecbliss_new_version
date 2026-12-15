/**
 * Service hub content for /ecommerce-marketing-solution
 * Source: techbliss_v1/assets/data/services/ecommerce-marketing-solution.json
 * Legacy canonical: https://techbliss.in/ecommerce-marketing-solution.html
 * New canonical:    https://techbliss.in/ecommerce-marketing-solution
 */
import type { LandingPageData } from "@/types/landing";

export const ecommerceMarketingSolutionData: LandingPageData = {
    meta: {
      title: "Ecommerce Marketing Solution | TechBliss",
      canonical: "https://techbliss.in/ecommerce-marketing-solution",
      ogImage: "assets/img/products/ecommerce-marketing.jpeg",
      ogTitle: "Ecommerce Marketing Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Ecommerce Marketing Solution",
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
          name: "Ecommerce Marketing Solution",
          url: "https://techbliss.in/ecommerce-marketing-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How does eCommerce marketing help my online store?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "It closes the two biggest revenue gaps most stores have — products that aren't visible in shopping results, and shoppers who add to cart but never complete checkout.",
              },
            },
            {
              "@type": "Question",
              name: "Which platforms do you advertise on?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Google Shopping, Meta, and Amazon, depending on where your specific product category gets found and purchased.",
              },
            },
            {
              "@type": "Question",
              name: "Can you help with abandoned cart recovery?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — automated email and SMS sequences follow up on abandoned carts, timed to reach shoppers while the purchase is still fresh in mind rather than days later.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Ecommerce Marketing Solution",
        href: "/ecommerce-marketing-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Ecommerce Marketing Solution | TechBliss",
      body: "O n l",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Ecommerce Marketing Solution Services",
      items: [
        {
          icon: "cog",
          title: "Google Shopping & Paid Ads Management",
          body: "Google Shopping & Paid Ads Management",
        },
        {
          icon: "cog",
          title: "SEO & Product Listing Optimization",
          body: "SEO & Product Listing Optimization",
        },
        {
          icon: "cog",
          title: "Social Media Advertising & Influencer Marketing",
          body: "Social Media Advertising & Influencer Marketing",
        },
        {
          icon: "cog",
          title: "Email & SMS Marketing Campaigns",
          body: "Email & SMS Marketing Campaigns",
        },
        {
          icon: "cog",
          title: "24/7 Analytics Tracking & Performance Optimization",
          body: "24/7 Analytics Tracking & Performance Optimization",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Ecommerce Marketing Solution?",
      items: [
        {
          icon: "check",
          title: "Increased Online Sales",
          body: "Increased Online Sales – Drive conversions through strategic marketing",
        },
        {
          icon: "check",
          title: "Targeted Advertising",
          body: "Targeted Advertising – Reach potential customers with data-driven ads",
        },
        {
          icon: "check",
          title: "SEO Optimization",
          body: "SEO Optimization – Improve product visibility on search engines",
        },
        {
          icon: "check",
          title: "Customer Retention",
          body: "Customer Retention – Build long-term relationships with personalized campaigns",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How does eCommerce marketing help my online store?",
          answer: "It closes the two biggest revenue gaps most stores have — products that aren't visible in shopping results, and shoppers who add to cart but never complete checkout.",
        },
        {
          question: "Which platforms do you advertise on?",
          answer: "Google Shopping, Meta, and Amazon, depending on where your specific product category gets found and purchased.",
        },
        {
          question: "Can you help with abandoned cart recovery?",
          answer: "Yes — automated email and SMS sequences follow up on abandoned carts, timed to reach shoppers while the purchase is still fresh in mind rather than days later.",
        },
      ],
    },
  };
