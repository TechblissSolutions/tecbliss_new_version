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
  variant: "hub",
  hero: {
    image: "assets/img/products/ecommerce-marketing.jpeg",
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
        body: "Increased Online Sales – Drive conversions through strategic marketing",
      },
      {
        icon: "fas fa-cloud",
        title: "Targeted Advertising",
        body: "Targeted Advertising – Reach potential customers with data-driven ads",
      },
      {
        icon: "fas fa-sync",
        title: "SEO Optimization",
        body: "SEO Optimization – Improve product visibility on search engines",
      },
      {
        icon: "fas fa-users",
        title: "Customer Retention",
        body: "Customer Retention – Build long-term relationships with personalized campaigns",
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
        text: "TechBliss handled our E-Commerce Marketing rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in E-Commerce Marketing saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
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
