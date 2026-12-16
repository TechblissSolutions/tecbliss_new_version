/**
 * Service hub content for /print-media-marketing
 * Source: techbliss_v1/assets/data/services/print-media-marketing.json
 * Legacy canonical: https://techbliss.in/print-media-marketing.html
 * New canonical:    https://techbliss.in/print-media-marketing
 */
import type { LandingPageData } from "@/types/landing";

export const printMediaMarketingData: LandingPageData = {
  meta: {
    title: "Print & Media Marketing Services | TechBliss",
    description: "Boost brand visibility with TechBliss's print media marketing — newspaper ads, brochures, flyers, and catalogs designed and distributed for impact.",
    canonical: "https://techbliss.in/print-media-marketing",
    keywords: "print media marketing, print advertising, brochures, flyers, catalogs, newspaper ads, magazine ads, direct mail, business collateral, TechBliss print services",
    ogImage: "/assets/img/gallery/print-media.jpg",
    ogTitle: "Print Media Marketing Services | TechBliss Solution",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Print Media Marketing Services | TechBliss Solution",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "Boost brand visibility with TechBliss's print media marketing — newspaper ads, brochures, flyers, and catalogs designed and distributed for impact.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Print Media Marketing Services | TechBliss Solution",
        url: "https://techbliss.in/print-media-marketing",
        description: "Boost brand visibility with TechBliss's print media marketing — newspaper ads, brochures, flyers, and catalogs designed and distributed for impact.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What industries benefit from Print Media Marketing?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Retail, real estate, healthcare, and hospitality tend to see the strongest returns, especially for local or older audiences that respond well to physical materials.",
            },
          },
          {
            "@type": "Question",
            name: "Can you handle both design and printing?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — design and print production are handled together, so the final printed piece matches the design intent rather than losing quality in production.",
            },
          },
          {
            "@type": "Question",
            name: "How does Print Media complement digital marketing?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A QR code or a specific landing page URL on a printed piece bridges the two, letting print reach a physical, local audience while still generating a measurable digital response.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Print Media Marketing",
      href: "/print-media-marketing",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "A physical brochure or a well-placed local newspaper ad still carries a kind of trust digital ads don't quite replicate — it can't be scrolled past in half a second, and for certain audiences (local, older demographics, or industries where a printed catalog signals established credibility) it outperforms an equivalent digital spend. We design and produce brochures, flyers, and print ads specifically for the businesses and audiences where this channel still earns its cost, rather than pushing it as a default for every client.",
    "additionalInfo": "Print works best paired with a digital presence, not instead of one — a flyer with a QR code linking to a landing page bridges both, letting print do what it does well (physical, local reach) while still capturing measurable engagement online.",
    "keyFeatures": [
      "Newspaper & Magazine Advertisements",
      "Brochures, Flyers & Business Cards Design",
      "Product Catalogs & Corporate Branding Materials",
      "Direct Mail Marketing & Bulk Printing",
      "Billboards, Posters & Outdoor Advertising"
    ]
  },
  hero: {
    image: "/assets/img/gallery/print-media.jpg",
    imageAlt: "Print Media Marketing - TechBliss",
    eyebrow: "Print Media Marketing by TechBliss",
    titleHtml: "Print Media Marketing",
    subheading: "Boost brand visibility with TechBliss's print media marketing — newspaper ads, brochures, flyers, and catalogs designed and distributed for impact.",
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
    title: "Print Media Marketing Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Premium Quality Print Solutions",
        text: "High-resolution printing with professional designs for maximum impact.",
      },
      {
        icon: "fas fa-headset",
        title: "Wide Audience Reach",
        text: "Strategically placed ads ensure engagement with the right target market.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Print Media Marketing?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "High Brand Credibility",
        text: "High Brand Credibility – Print media builds trust and lasting brand recognition.",
      },
      {
        icon: "fas fa-cloud",
        title: "Targeted Marketing",
        text: "Targeted Marketing – Reach specific demographics through strategic placements.",
      },
      {
        icon: "fas fa-sync",
        title: "Tangible & Engaging",
        text: "Tangible & Engaging – Physical marketing materials leave a stronger impression.",
      },
      {
        icon: "fas fa-users",
        title: "Custom Designs",
        text: "Custom Designs – Professionally designed brochures, flyers, and catalogs.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Seamless Integration",
        text: "Seamless Integration – Combine print campaigns with digital marketing for higher ROI.",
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
    title: "Frequently Asked Questions about Print Media Marketing",
    items: [
      {
        question: "What industries benefit from Print Media Marketing?",
        answer: "Retail, real estate, healthcare, and hospitality tend to see the strongest returns, especially for local or older audiences that respond well to physical materials.",
      },
      {
        question: "Can you handle both design and printing?",
        answer: "Yes — design and print production are handled together, so the final printed piece matches the design intent rather than losing quality in production.",
      },
      {
        question: "How does Print Media complement digital marketing?",
        answer: "A QR code or a specific landing page URL on a printed piece bridges the two, letting print reach a physical, local audience while still generating a measurable digital response.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Print Media Marketing Journey Today",
    text: "Let our certified experts handle your Print Media Marketing implementation end-to-end.",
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
