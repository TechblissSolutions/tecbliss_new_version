/**
 * Service hub content for /saas-solution
 * Source: techbliss_v1/assets/data/services/saas-solution.json
 * Legacy canonical: https://techbliss.in/saas-solution.html
 * New canonical:    https://techbliss.in/saas-solution
 */
import type { LandingPageData } from "@/types/landing";

export const saasSolutionData: LandingPageData = {
  meta: {
    title: "SaaS Solutions | Software as a Service by TechBliss",
    description: "Enhance business efficiency with SaaS solutions from TechBliss — cloud-based CRM, ERP and collaboration apps with secure deployment and 24/7 support.",
    canonical: "https://techbliss.in/saas-solution",
    keywords: "SaaS, Software as a Service, cloud solutions, SaaS deployment, cloud applications, CRM SaaS, ERP SaaS, SaaS integration, SaaS security, TechBliss SaaS services",
    ogImage: "/assets/img/gallery/saas.jpg",
    ogTitle: "SaaS Solutions | Software as a Service by TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "SaaS Solutions | Software as a Service by TechBliss",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "Enhance business efficiency with SaaS solutions from TechBliss — cloud-based CRM, ERP and collaboration apps with secure deployment and 24/7 support.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "SaaS Solutions | Software as a Service by TechBliss",
        url: "https://techbliss.in/saas-solution",
        description: "Enhance business efficiency with SaaS solutions from TechBliss — cloud-based CRM, ERP and collaboration apps with secure deployment and 24/7 support.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How can SaaS benefit my business?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Beyond avoiding upfront infrastructure costs, the real benefit is consolidation — fewer disconnected tools means less time spent re-entering the same data across systems that don't talk to each other.",
            },
          },
          {
            "@type": "Question",
            name: "Can you integrate SaaS solutions with our existing systems?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — new SaaS tools get connected to your existing identity provider (Google Workspace or Microsoft 365) so access is managed in one place rather than each app having its own separate account list.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide security management for SaaS applications?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, including periodic access reviews to catch accounts that should have been deactivated when someone left the business — that's the most common SaaS security gap, not a technical vulnerability.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "SaaS Solution",
      href: "/saas-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "Most businesses don't have a SaaS problem, they have a SaaS sprawl problem — a project management tool one team picked, a separate invoicing tool another team subscribed to, none of it talking to each other or centrally managed by IT. We help evaluate and deploy SaaS applications with actual integration in mind, connecting them to your existing identity system so access is managed centrally instead of each app having its own separate login nobody's tracking.",
    "additionalInfo": "The ongoing risk with SaaS tools is less about the software itself and more about visibility — a former employee's account that never got deactivated, a subscription still being paid for after the team stopped using it. Access reviews and license audits are part of ongoing support, not just the initial rollout.",
    "keyFeatures": [
      "SaaS Application Deployment & Integration",
      "Cloud Security & Compliance Management",
      "Custom SaaS Solutions & API Integrations",
      "User Access Management & Role-Based Permissions",
      "24/7 SaaS Support & Maintenance"
    ]
  },
  hero: {
    image: "/assets/img/gallery/saas.jpg",
    imageAlt: "SaaS Solution - TechBliss",
    eyebrow: "SaaS Solution by TechBliss",
    titleHtml: "SaaS Solutions",
    subheading: "Enhance business efficiency with SaaS solutions from TechBliss — cloud-based CRM, ERP and collaboration apps with secure deployment and 24/7 support.",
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
    title: "SaaS Solution Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Seamless Cloud-Based Solutions",
        text: "Enhance business efficiency with scalable and secure SaaS applications.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 SaaS Support",
        text: "Expert assistance for smooth operations, troubleshooting, and security management.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for SaaS Solution?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Cost-Efficiency",
        text: "Cost-Efficiency – No hardware costs, pay-as-you-go pricing models",
      },
      {
        icon: "fas fa-cloud",
        title: "Scalability",
        text: "Scalability – Easily scale software usage based on business needs",
      },
      {
        icon: "fas fa-sync",
        title: "Automatic Updates",
        text: "Automatic Updates – Stay updated with the latest features and security patches",
      },
      {
        icon: "fas fa-users",
        title: "Anywhere Access",
        text: "Anywhere Access – Work from any device with an internet connection",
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
    title: "Frequently Asked Questions about SaaS Solution",
    items: [
      {
        question: "How can SaaS benefit my business?",
        answer: "Beyond avoiding upfront infrastructure costs, the real benefit is consolidation — fewer disconnected tools means less time spent re-entering the same data across systems that don't talk to each other.",
      },
      {
        question: "Can you integrate SaaS solutions with our existing systems?",
        answer: "Yes — new SaaS tools get connected to your existing identity provider (Google Workspace or Microsoft 365) so access is managed in one place rather than each app having its own separate account list.",
      },
      {
        question: "Do you provide security management for SaaS applications?",
        answer: "Yes, including periodic access reviews to catch accounts that should have been deactivated when someone left the business — that's the most common SaaS security gap, not a technical vulnerability.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your SaaS Solution Journey Today",
    text: "Let our certified experts handle your SaaS Solution implementation end-to-end.",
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
