/**
 * Service hub content for /microsoft-azure
 * Source: techbliss_v1/assets/data/services/microsoft-azure.json
 * Legacy canonical: https://techbliss.in/microsoft-azure.html
 * New canonical:    https://techbliss.in/microsoft-azure
 */
import type { LandingPageData } from "@/types/landing";

export const microsoftAzureData: LandingPageData = {
  meta: {
    title: "Microsoft Azure Cloud Services | TechBliss",
    description: "Leverage Microsoft Azure with TechBliss — expert cloud migration, AI deployment, infrastructure setup, and security optimization.",
    canonical: "https://techbliss.in/microsoft-azure",
    keywords: "Microsoft Azure, Azure services, cloud migration, Azure infrastructure, AI on Azure, cloud security, Azure optimization, Azure partner, TechBliss cloud services",
    ogImage: "assets/img/products/microsoft-azure.jpeg",
    ogTitle: "Microsoft Azure Cloud Services | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Microsoft Azure Cloud Services | TechBliss",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "Leverage Microsoft Azure with TechBliss — expert cloud migration, AI deployment, infrastructure setup, and security optimization.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Microsoft Azure Cloud Services | TechBliss",
        url: "https://techbliss.in/microsoft-azure",
        description: "Leverage Microsoft Azure with TechBliss — expert cloud migration, AI deployment, infrastructure setup, and security optimization.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How can Microsoft Azure benefit my business?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The main advantage is continuity with Microsoft 365 — the same identity and access management (Entra ID) can govern both your productivity apps and your cloud infrastructure, instead of managing two separate systems.",
            },
          },
          {
            "@type": "Question",
            name: "Can you migrate our existing infrastructure to Microsoft Azure?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — we map application dependencies and licensing considerations before migrating, since moving a server without understanding what else depends on it is how migrations go wrong.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer ongoing support for Azure services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, including access policy management through Entra ID and cost monitoring across your Azure resources.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Microsoft Azure",
      href: "/microsoft-azure",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/microsoft-azure.jpeg",
    imageAlt: "Microsoft Azure - TechBliss",
    eyebrow: "Microsoft Azure by TechBliss",
    titleHtml: "Microsoft Azure",
    subheading: "Leverage Microsoft Azure with TechBliss — expert cloud migration, AI deployment, infrastructure setup, and security optimization.",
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
    title: "Microsoft Azure Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Seamless Cloud Migration",
        text: "Efficiently move your IT infrastructure to Azure with minimal downtime.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Azure Support",
        text: "Continuous monitoring and expert assistance to ensure smooth cloud operations.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Microsoft Azure?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Scalability & Flexibility",
        body: "Scalability & Flexibility – Easily scale computing resources based on business needs",
      },
      {
        icon: "fas fa-cloud",
        title: "Advanced Security",
        body: "Advanced Security – Built-in security features, encryption, and compliance solutions",
      },
      {
        icon: "fas fa-sync",
        title: "AI & Data Analytics",
        body: "AI & Data Analytics – Leverage Azure AI, Machine Learning, and Power BI for insights",
      },
      {
        icon: "fas fa-users",
        title: "Cost Optimization",
        body: "Cost Optimization – Manage cloud costs efficiently with Azure cost-saving tools",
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
        text: "TechBliss handled our Microsoft Azure rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Microsoft Azure saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Microsoft Azure",
    items: [
      {
        question: "How can Microsoft Azure benefit my business?",
        answer: "The main advantage is continuity with Microsoft 365 — the same identity and access management (Entra ID) can govern both your productivity apps and your cloud infrastructure, instead of managing two separate systems.",
      },
      {
        question: "Can you migrate our existing infrastructure to Microsoft Azure?",
        answer: "Yes — we map application dependencies and licensing considerations before migrating, since moving a server without understanding what else depends on it is how migrations go wrong.",
      },
      {
        question: "Do you offer ongoing support for Azure services?",
        answer: "Yes, including access policy management through Entra ID and cost monitoring across your Azure resources.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Microsoft Azure Journey Today",
    text: "Let our certified experts handle your Microsoft Azure implementation end-to-end.",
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
