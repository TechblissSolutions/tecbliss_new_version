/**
 * Service hub content for /website-solution
 * Source: techbliss_v1/assets/data/services/website-solution.json
 * Legacy canonical: https://techbliss.in/website-solution.html
 * New canonical:    https://techbliss.in/website-solution
 */
import type { LandingPageData } from "@/types/landing";

export const websiteSolutionData: LandingPageData = {
  meta: {
    title: "Website Solution | TechBliss",
    description: "Professional Website Design Services by TechBliss Solution. Custom, responsive, and SEO-friendly websites tailored to your business needs.",
    canonical: "https://techbliss.in/website-solution",
    ogImage: "/assets/img/gallery/SOFTWARE-DEVELOPMENT-1920-X-1080.png",
    ogTitle: "Website Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Website Solution | TechBliss",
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
        name: "Website Solution | TechBliss",
        url: "https://techbliss.in/website-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What types of websites do you develop?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Business and marketing sites, e-commerce stores, portfolios, and custom web applications — the technical approach differs depending on which of these you actually need.",
            },
          },
          {
            "@type": "Question",
            name: "Can you optimize our website for SEO?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — page speed, semantic HTML structure, and metadata are handled as part of the build itself, since SEO added on afterward to a poorly-structured site only goes so far.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide ongoing website maintenance?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, including security patches and updates — an unmaintained site is one of the more common ways small businesses end up compromised.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Website Solution",
      href: "/website-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "A website that looks good but takes six seconds to load on mobile is losing visitors before they read a single word — design and performance aren't separate concerns, they're the same project. We build sites around both: a layout that represents the business properly, and the technical groundwork underneath it (image optimization, clean code, sensible hosting) so it actually loads fast and holds up under real traffic, not just in a demo.",
    "additionalInfo": "Ownership matters more than businesses often realize until they try to switch providers later and find their site is locked into someone else's proprietary platform. We build on standard, portable foundations, so the business owns its own site outright — domain, hosting, and code all under your control, not ours.",
    "keyFeatures": [
      "Custom Website & E-Commerce Development",
      "SEO & Digital Marketing Integration",
      "Domain Registration & Hosting Services",
      "Website Security & SSL Implementation",
      "24/7 Website Maintenance & Support"
    ]
  },
  hero: {
    image: "/assets/img/gallery/SOFTWARE-DEVELOPMENT-1920-X-1080.png",
    imageAlt: "Website Solution - TechBliss",
    eyebrow: "Website Solution by TechBliss",
    titleHtml: "Make The Easiest Solution For You",
    subheading: "TechBliss delivers end-to-end Website Solution — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Website Solution Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Custom & Scalable Websites",
        text: "Get a professionally designed website that grows with your business.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Website Support",
        text: "Ensure your website is always running smoothly with expert support.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Website Solution?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Custom Website Design",
        text: "Custom Website Design – Tailored websites that reflect your brand identity",
      },
      {
        icon: "fas fa-cloud",
        title: "SEO & Performance Optimization",
        text: "SEO & Performance Optimization – Enhanced visibility and faster loading times",
      },
      {
        icon: "fas fa-sync",
        title: "Mobile Responsiveness",
        text: "Mobile Responsiveness – Fully optimized for all devices",
      },
      {
        icon: "fas fa-users",
        title: "E-Commerce Integration",
        text: "E-Commerce Integration – Secure online shopping solutions for businesses",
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
    title: "Frequently Asked Questions about Website Solution",
    items: [
      {
        question: "What types of websites do you develop?",
        answer: "Business and marketing sites, e-commerce stores, portfolios, and custom web applications — the technical approach differs depending on which of these you actually need.",
      },
      {
        question: "Can you optimize our website for SEO?",
        answer: "Yes — page speed, semantic HTML structure, and metadata are handled as part of the build itself, since SEO added on afterward to a poorly-structured site only goes so far.",
      },
      {
        question: "Do you provide ongoing website maintenance?",
        answer: "Yes, including security patches and updates — an unmaintained site is one of the more common ways small businesses end up compromised.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Website Solution Journey Today",
    text: "Let our certified experts handle your Website Solution implementation end-to-end.",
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
