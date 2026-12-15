/**
 * Service hub content for /end-to-end-support
 * Source: techbliss_v1/assets/data/services/end-to-end-support.json
 * Legacy canonical: https://techbliss.in/end-to-end-support.html
 * New canonical:    https://techbliss.in/end-to-end-support
 */
import type { LandingPageData } from "@/types/landing";

export const endToEndSupportData: LandingPageData = {
  meta: {
    title: "End To End Support | TechBliss",
    canonical: "https://techbliss.in/end-to-end-support",
    ogImage: "assets/img/products/end-to-end-support.jpeg",
    ogTitle: "End To End Support | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "End To End Support | TechBliss",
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
        name: "End To End Support | TechBliss",
        url: "https://techbliss.in/end-to-end-support",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What does End-to-End Support cover?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A specific project's full lifecycle — planning, implementation, and stabilization afterward — rather than ongoing day-to-day helpdesk support, which is covered separately under Managed Support.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide support for cloud-based services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, project support extends across Google Cloud, Azure, and AWS environments as needed for whatever the specific project involves.",
            },
          },
          {
            "@type": "Question",
            name: "How can End-to-End Support improve business efficiency?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Having one team follow a project from start to finish avoids the context loss that happens when a project gets handed between different specialists at each stage.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "End-to-End Support",
      href: "/end-to-end-support",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/end-to-end-support.jpeg",
    imageAlt: "End-to-End Support - TechBliss",
    eyebrow: "End-to-End Support by TechBliss",
    titleHtml: "End-to-End Support",
    subheading: "TechBliss delivers end-to-end End-to-End Support — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "End-to-End Support Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Comprehensive IT Support",
        text: "From setup to troubleshooting, we cover all aspects of IT infrastructure and security.",
      },
      {
        icon: "fas fa-headset",
        title: "Proactive Monitoring & Management",
        text: "We prevent downtime and security threats with continuous system monitoring.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for End-to-End Support?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "24/7 Dedicated Assistance",
        body: "24/7 Dedicated Assistance – Immediate resolution of technical issues anytime.",
      },
      {
        icon: "fas fa-cloud",
        title: "Seamless IT Management",
        body: "Seamless IT Management – End-to-end support for hardware, software, and cloud solutions.",
      },
      {
        icon: "fas fa-sync",
        title: "Enhanced Security",
        body: "Enhanced Security – Proactive monitoring and threat prevention to safeguard data.",
      },
      {
        icon: "fas fa-users",
        title: "Optimized Business Operations",
        body: "Optimized Business Operations – Ensuring minimal downtime and smooth workflows.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Scalable Support",
        body: "Scalable Support – Flexible solutions to match your business growth and needs.",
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
        text: "TechBliss handled our End-to-End Support rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in End-to-End Support saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about End-to-End Support",
    items: [
      {
        question: "What does End-to-End Support cover?",
        answer: "A specific project's full lifecycle — planning, implementation, and stabilization afterward — rather than ongoing day-to-day helpdesk support, which is covered separately under Managed Support.",
      },
      {
        question: "Do you provide support for cloud-based services?",
        answer: "Yes, project support extends across Google Cloud, Azure, and AWS environments as needed for whatever the specific project involves.",
      },
      {
        question: "How can End-to-End Support improve business efficiency?",
        answer: "Having one team follow a project from start to finish avoids the context loss that happens when a project gets handed between different specialists at each stage.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your End-to-End Support Journey Today",
    text: "Let our certified experts handle your End-to-End Support implementation end-to-end.",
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
