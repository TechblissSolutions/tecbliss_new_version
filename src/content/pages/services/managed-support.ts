/**
 * Service hub content for /managed-support
 * Source: techbliss_v1/assets/data/services/managed-support.json
 * Legacy canonical: https://techbliss.in/managed-support.html
 * New canonical:    https://techbliss.in/managed-support
 */
import type { LandingPageData } from "@/types/landing";

export const managedSupportData: LandingPageData = {
  meta: {
    title: "Managed IT Support | TechBliss",
    description: "TechBliss offers managed support with 24/7 monitoring, security, cloud services, and network support for your IT operations.",
    canonical: "https://techbliss.in/managed-support",
    keywords: "managed support, IT support services, 24/7 monitoring, IT infrastructure optimization, cloud services, cybersecurity, network support, helpdesk solutions, proactive IT management, TechBliss IT support",
    ogImage: "/assets/img/gallery/managed-support.jpg",
    ogTitle: "Managed Support | Seamless IT Operations with 24/7 Assistance",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Managed Support | Seamless IT Operations with 24/7 Assistance",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "TechBliss offers managed support with 24/7 monitoring, security, cloud services, and network support for your IT operations.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Managed Support | Seamless IT Operations with 24/7 Assistance",
        url: "https://techbliss.in/managed-support",
        description: "TechBliss offers managed support with 24/7 monitoring, security, cloud services, and network support for your IT operations.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What does Managed Support include?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Day-to-day helpdesk support, system monitoring, and coordination with our specialized services (security, backup, cloud) when a specific issue calls for them — it's the ongoing relationship layer that ties everything else together.",
            },
          },
          {
            "@type": "Question",
            name: "Can you support hybrid cloud environments?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — on-premise, cloud, and hybrid setups are all within scope, since most businesses don't run purely one or the other.",
            },
          },
          {
            "@type": "Question",
            name: "How does Managed Support reduce IT costs?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It replaces the cost of hiring, training, and retaining a full in-house IT team with ongoing support scaled to what the business actually needs, which is usually far less than a full-time headcount for smaller organizations.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Managed Support",
      href: "/managed-support",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "Most small and mid-sized businesses don't need a full-time in-house IT department, they need someone to call when a laptop won't connect to the printer or an employee's account gets locked out — and ideally, someone who catches problems before they become a call at all. Managed Support is that ongoing relationship: a helpdesk for day-to-day issues, proactive monitoring to catch problems early, and a single point of contact instead of juggling separate vendors for hardware, software, and cloud platforms.",
    "additionalInfo": "The value compounds the longer the relationship runs — a support team that already knows your systems, your staff, and your past issues resolves things faster than starting from scratch with a new provider every time something breaks. We aim to be that continuity, not a rotating cast of unfamiliar technicians.",
    "keyFeatures": [
      "24/7 IT Helpdesk & Remote Support",
      "Cloud Infrastructure Management (AWS, Azure, Google Cloud)",
      "Cybersecurity Monitoring & Threat Prevention",
      "Data Backup & Disaster Recovery",
      "Software Updates & Patch Management"
    ]
  },
  hero: {
    image: "/assets/img/gallery/managed-support.jpg",
    imageAlt: "Managed Support - TechBliss",
    eyebrow: "Managed Support by TechBliss",
    titleHtml: "Managed Support",
    subheading: "TechBliss offers managed support with 24/7 monitoring, security, cloud services, and network support for your IT operations.",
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
    title: "Managed Support Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Proactive IT Maintenance",
        text: "We continuously monitor, detect, and resolve issues before they impact business operations.",
      },
      {
        icon: "fas fa-headset",
        title: "Dedicated IT Support Team",
        text: "Our certified professionals provide round-the-clock support for all IT needs.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Managed Support?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "24/7 Proactive Monitoring",
        text: "24/7 Proactive Monitoring – Minimize downtime with real-time system tracking.",
      },
      {
        icon: "fas fa-cloud",
        title: "Enhanced Security",
        text: "Enhanced Security – Advanced threat detection and risk mitigation strategies.",
      },
      {
        icon: "fas fa-sync",
        title: "Cost Efficiency",
        text: "Cost Efficiency – Reduce operational costs with outsourced IT support.",
      },
      {
        icon: "fas fa-users",
        title: "Scalability",
        text: "Scalability – Flexible support solutions that grow with your business needs.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Expert Assistance",
        text: "Expert Assistance – Access to certified IT professionals and consultants.",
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
    title: "Frequently Asked Questions about Managed Support",
    items: [
      {
        question: "What does Managed Support include?",
        answer: "Day-to-day helpdesk support, system monitoring, and coordination with our specialized services (security, backup, cloud) when a specific issue calls for them — it's the ongoing relationship layer that ties everything else together.",
      },
      {
        question: "Can you support hybrid cloud environments?",
        answer: "Yes — on-premise, cloud, and hybrid setups are all within scope, since most businesses don't run purely one or the other.",
      },
      {
        question: "How does Managed Support reduce IT costs?",
        answer: "It replaces the cost of hiring, training, and retaining a full in-house IT team with ongoing support scaled to what the business actually needs, which is usually far less than a full-time headcount for smaller organizations.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Managed Support Journey Today",
    text: "Let our certified experts handle your Managed Support implementation end-to-end.",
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
    ],
  },
};
