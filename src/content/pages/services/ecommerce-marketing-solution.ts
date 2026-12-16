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
    description: "Boost your online store with TechBliss's e-commerce marketing — SEO, paid ads, social media, and email campaigns to increase sales and traffic.",
    canonical: "https://techbliss.in/ecommerce-marketing-solution",
    ogImage: "/assets/img/gallery/ecommerce-marketing.jpg",
    ogTitle: "Ecommerce Marketing Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Ecommerce Marketing Solution | TechBliss",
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
        name: "Ecommerce Marketing Solution | TechBliss",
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
      label: "E-Commerce Marketing",
      href: "/ecommerce-marketing-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "Online stores have a marketing problem most other businesses don't: the majority of shopping carts get abandoned before checkout, and a huge share of a store's product catalog probably isn't showing up correctly in Google Shopping feeds at all. We set up product feed optimization so listings actually surface in shopping results, and build abandoned-cart recovery sequences (email and SMS) that bring a meaningful share of those lost carts back to complete the purchase.",
    "additionalInfo": "Retention costs less than new-customer acquisition, and it's the piece store owners chasing growth tend to under-invest in — repeat-purchase email flows and post-purchase follow-up keep existing customers coming back instead of treating every sale as a one-time transaction.",
    "keyFeatures": [
      "Google Shopping & Paid Ads Management",
      "SEO & Product Listing Optimization",
      "Social Media Advertising & Influencer Marketing",
      "Email & SMS Marketing Campaigns",
      "24/7 Analytics Tracking & Performance Optimization"
    ]
  },
  hero: {
    image: "/assets/img/gallery/ecommerce-marketing.jpg",
    imageAlt: "E-Commerce Marketing - TechBliss",
    eyebrow: "E-Commerce Marketing by TechBliss",
    titleHtml: "E-Commerce Marketing",
    subheading: "TechBliss delivers end-to-end E-Commerce Marketing — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "E-Commerce Marketing Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Data-Driven eCommerce Growth",
        text: "Leverage analytics and insights to scale your online store effectively.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Campaign Optimization",
        text: "Continuously monitor and refine marketing efforts for maximum ROI.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for E-Commerce Marketing?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Increased Online Sales",
        text: "Increased Online Sales – Drive conversions through strategic marketing",
      },
      {
        icon: "fas fa-cloud",
        title: "Targeted Advertising",
        text: "Targeted Advertising – Reach potential customers with data-driven ads",
      },
      {
        icon: "fas fa-sync",
        title: "SEO Optimization",
        text: "SEO Optimization – Improve product visibility on search engines",
      },
      {
        icon: "fas fa-users",
        title: "Customer Retention",
        text: "Customer Retention – Build long-term relationships with personalized campaigns",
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
    title: "Frequently Asked Questions about E-Commerce Marketing",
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
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your E-Commerce Marketing Journey Today",
    text: "Let our certified experts handle your E-Commerce Marketing implementation end-to-end.",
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
