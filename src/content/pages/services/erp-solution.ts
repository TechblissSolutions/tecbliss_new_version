/**
 * Service hub content for /erp-solution
 * Source: techbliss_v1/assets/data/services/erp-solution.json
 * Legacy canonical: https://techbliss.in/erp-solution.html
 * New canonical:    https://techbliss.in/erp-solution
 */
import type { LandingPageData } from "@/types/landing";

export const erpSolutionData: LandingPageData = {
  meta: {
    title: "ERP Solutions | Enterprise Resource Planning by TechBliss",
    description: "Streamline your business with ERP solutions from TechBliss — implementation, customization, and integration for finance and HR.",
    canonical: "https://techbliss.in/erp-solution",
    keywords: "ERP, Enterprise Resource Planning, ERP solutions, business automation, ERP implementation, ERP customization, data migration, ERP integration, TechBliss ERP services",
    ogImage: "/assets/img/gallery/erp-solution.jpeg",
    ogTitle: "ERP Solutions | Enterprise Resource Planning by TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "ERP Solutions | Enterprise Resource Planning by TechBliss",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "Streamline your business with ERP solutions from TechBliss — implementation, customization, and integration for finance and HR.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "ERP Solutions | Enterprise Resource Planning by TechBliss",
        url: "https://techbliss.in/erp-solution",
        description: "Streamline your business with ERP solutions from TechBliss — implementation, customization, and integration for finance and HR.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How can an ERP solution benefit my business?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The clearest sign it's working is when finance, inventory, and operations stop needing separate reconciliation meetings because everyone's already looking at the same numbers.",
            },
          },
          {
            "@type": "Question",
            name: "Can you customize an ERP system to fit our business needs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — modules get scoped to which departments actually need them; a service business and a business holding physical inventory need very different configurations.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide ongoing ERP support and training?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, including support through the adjustment period as staff move from separate spreadsheets to a single shared system, which is usually the harder part of the transition.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "ERP Solution",
      href: "/erp-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "The usual sign a business is ready for ERP isn't growth alone — it's when finance is working off one spreadsheet, inventory is tracked in another, and nobody's numbers quite agree by month end. ERP implementation is really a data-consolidation project as much as a software one: we map how finance, inventory, and HR data currently live in separate systems, and bring them into one platform so a single number for stock-on-hand or monthly spend actually means the same thing across departments.",
    "additionalInfo": "The implementation risk with ERP is usually scope, not the software itself — trying to migrate every process on day one instead of getting the core financial and inventory data right first. We stage the rollout so the business isn't running blind partway through a switch, and provide support past go-live while staff adjust from spreadsheets to a shared system.",
    "keyFeatures": [
      "ERP Implementation & Customization",
      "Finance & Accounting Management",
      "Inventory & Supply Chain Management",
      "HR & Payroll Automation",
      "24/7 ERP Support & Maintenance"
    ]
  },
  hero: {
    image: "/assets/img/gallery/erp-solution.jpeg",
    imageAlt: "ERP Solution - TechBliss",
    eyebrow: "ERP Solution by TechBliss",
    titleHtml: "ERP Solution",
    subheading: "Streamline your business with ERP solutions from TechBliss — implementation, customization, and integration for finance and HR.",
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
    title: "ERP Solution Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Seamless Business Integration",
        text: "Unify multiple departments with an all-in-one ERP solution tailored to your needs.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 ERP Support",
        text: "Expert assistance for smooth ERP operations and troubleshooting.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for ERP Solution?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Centralized Business Management",
        text: "Centralized Business Management – Integrate all key operations into a single platform",
      },
      {
        icon: "fas fa-cloud",
        title: "Improved Efficiency",
        text: "Improved Efficiency – Automate workflows and reduce manual errors",
      },
      {
        icon: "fas fa-sync",
        title: "Scalability",
        text: "Scalability – Easily expand and adapt ERP solutions as your business grows",
      },
      {
        icon: "fas fa-users",
        title: "Data-Driven Decision Making",
        text: "Data-Driven Decision Making – Real-time analytics for strategic planning",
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
    title: "Frequently Asked Questions about ERP Solution",
    items: [
      {
        question: "How can an ERP solution benefit my business?",
        answer: "The clearest sign it's working is when finance, inventory, and operations stop needing separate reconciliation meetings because everyone's already looking at the same numbers.",
      },
      {
        question: "Can you customize an ERP system to fit our business needs?",
        answer: "Yes — modules get scoped to which departments actually need them; a service business and a business holding physical inventory need very different configurations.",
      },
      {
        question: "Do you provide ongoing ERP support and training?",
        answer: "Yes, including support through the adjustment period as staff move from separate spreadsheets to a single shared system, which is usually the harder part of the transition.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your ERP Solution Journey Today",
    text: "Let our certified experts handle your ERP Solution implementation end-to-end.",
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
