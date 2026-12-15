/**
 * Service hub content for /hybrid-mail
 * Source: techbliss_v1/assets/data/services/hybrid-mail.json
 * Legacy canonical: https://techbliss.in/hybrid-mail.html
 * New canonical:    https://techbliss.in/hybrid-mail
 */
import type { LandingPageData } from "@/types/landing";

export const hybridMailData: LandingPageData = {
  meta: {
    title: "Hybrid Mail | TechBliss",
    canonical: "https://techbliss.in/hybrid-mail",
    ogImage: "assets/img/products/hybrid-mail.jpeg",
    ogTitle: "Hybrid Mail | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Hybrid Mail | TechBliss",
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
        name: "Hybrid Mail | TechBliss",
        url: "https://techbliss.in/hybrid-mail",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is Hybrid Mail, and how does it work?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It splits mail hosting across two environments — certain mailboxes stay on an on-premise server for compliance or data-residency reasons, while the rest of the business runs on a cloud provider, with routing rules connecting the two.",
            },
          },
          {
            "@type": "Question",
            name: "Can you integrate Hybrid Mail with our existing email setup?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — we connect Hybrid Mail routing to Google Workspace, Microsoft 365, or Zoho Mail, whichever your business already runs, and confirm mail flows correctly in both directions before go-live.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide security configurations for Hybrid Mail?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, we apply consistent encryption and access-control standards across both the on-premise and cloud sides, since a hybrid setup is only as secure as its weaker half.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Hybrid Mail",
      href: "/hybrid-mail",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/hybrid-mail.jpeg",
    imageAlt: "Hybrid Mail - TechBliss",
    eyebrow: "Hybrid Mail by TechBliss",
    titleHtml: "Hybrid Mail",
    subheading: "TechBliss delivers end-to-end Hybrid Mail — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Hybrid Mail Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Secure & Compliant",
        text: "Maintain control over sensitive data while utilizing cloud benefits.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Technical Support",
        text: "Expert assistance for hybrid email setup, migration, and troubleshooting.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Hybrid Mail?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Flexible Email Infrastructure",
        body: "Flexible Email Infrastructure – Combine on-premise and cloud email for optimized performance",
      },
      {
        icon: "fas fa-cloud",
        title: "Enhanced Security",
        body: "Enhanced Security – Keep sensitive data on local servers while benefiting from cloud features",
      },
      {
        icon: "fas fa-sync",
        title: "Scalable & Cost-Effective",
        body: "Scalable & Cost-Effective – Adjust resources as per business needs",
      },
      {
        icon: "fas fa-users",
        title: "Seamless Integration",
        body: "Seamless Integration – Connect with Google Workspace, Microsoft 365, or Zoho Mail",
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
        text: "TechBliss handled our Hybrid Mail rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Hybrid Mail saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Hybrid Mail",
    items: [
      {
        question: "What is Hybrid Mail, and how does it work?",
        answer: "It splits mail hosting across two environments — certain mailboxes stay on an on-premise server for compliance or data-residency reasons, while the rest of the business runs on a cloud provider, with routing rules connecting the two.",
      },
      {
        question: "Can you integrate Hybrid Mail with our existing email setup?",
        answer: "Yes — we connect Hybrid Mail routing to Google Workspace, Microsoft 365, or Zoho Mail, whichever your business already runs, and confirm mail flows correctly in both directions before go-live.",
      },
      {
        question: "Do you provide security configurations for Hybrid Mail?",
        answer: "Yes, we apply consistent encryption and access-control standards across both the on-premise and cloud sides, since a hybrid setup is only as secure as its weaker half.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Hybrid Mail Journey Today",
    text: "Let our certified experts handle your Hybrid Mail implementation end-to-end.",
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
