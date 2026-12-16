/**
 * Service hub content for /cloud-telephony-solution
 * Source: techbliss_v1/assets/data/services/cloud-telephony-solution.json
 * Legacy canonical: https://techbliss.in/cloud-telephony-solution.html
 * New canonical:    https://techbliss.in/cloud-telephony-solution
 */
import type { LandingPageData } from "@/types/landing";

export const cloudTelephonySolutionData: LandingPageData = {
  meta: {
    title: "Cloud Telephony Solution | TechBliss",
    description: "Enhance customer communication with TechBliss's cloud telephony and IVR systems — automated call routing and scalable voice solutions.",
    canonical: "https://techbliss.in/cloud-telephony-solution",
    ogImage: "/assets/img/gallery/cloud-telephony.jpg",
    ogTitle: "Cloud Telephony Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Cloud Telephony Solution | TechBliss",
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
        name: "Cloud Telephony Solution | TechBliss",
        url: "https://techbliss.in/cloud-telephony-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is Cloud Telephony, and how does it work?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It's a phone system that runs over the internet instead of physical phone lines — calls are routed, recorded, and managed through software rather than hardware sitting in your office.",
            },
          },
          {
            "@type": "Question",
            name: "Can I integrate cloud telephony with my CRM?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — Zoho, Salesforce, and similar CRMs connect directly, so incoming calls surface the caller's existing record automatically.",
            },
          },
          {
            "@type": "Question",
            name: "Is Cloud Telephony suitable for remote teams?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, that's actually one of the strongest use cases — calls work identically whether an employee is in the office or working from home, on any device with an internet connection.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Cloud Telephony",
      href: "/cloud-telephony-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "A physical PBX box in a server room is exactly the kind of infrastructure that becomes a liability the moment a team goes remote or hybrid — cloud telephony replaces it with a virtual phone system that works the same whether someone's in the office or on their phone at home. We set up virtual numbers, IVR call routing, and call recording, connected to your CRM so incoming calls automatically pull up the right customer record instead of an agent starting from scratch on every call.",
    "additionalInfo": "Call analytics matter more than most businesses initially realize — knowing which calls are getting missed, how long customers wait on hold, and which agents handle the highest volume turns phone support from a black box into something you can actually manage and improve.",
    "keyFeatures": [
      "Virtual Number & IVR Solutions",
      "VoIP & SIP Trunking for Business Calls",
      "Call Forwarding, Recording & Analytics",
      "AI-Powered Call Insights & Monitoring",
      "CRM & Helpdesk Integration"
    ]
  },
  hero: {
    image: "/assets/img/gallery/cloud-telephony.jpg",
    imageAlt: "Cloud Telephony - TechBliss",
    eyebrow: "Cloud Telephony by TechBliss",
    titleHtml: "Cloud Telephony",
    subheading: "TechBliss delivers end-to-end Cloud Telephony — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Cloud Telephony Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Seamless Connectivity",
        text: "Ensure uninterrupted business communication with cloud-based calling solutions.",
      },
      {
        icon: "fas fa-headset",
        title: "Intelligent Call Management",
        text: "Automate call routing, track performance, and improve response times with AI.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Cloud Telephony?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Cost-Effective",
        text: "Cost-Effective – Reduce infrastructure costs with cloud-based communication.",
      },
      {
        icon: "fas fa-cloud",
        title: "Scalability",
        text: "Scalability – Easily scale up or down based on business needs.",
      },
      {
        icon: "fas fa-sync",
        title: "AI-Powered Call Analytics",
        text: "AI-Powered Call Analytics – Gain insights for improved call performance.",
      },
      {
        icon: "fas fa-users",
        title: "Seamless CRM Integration",
        text: "Seamless CRM Integration – Connect with CRM for enhanced customer interactions.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Anywhere Access",
        text: "Anywhere Access – Make and receive calls from any location via the cloud.",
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
    title: "Frequently Asked Questions about Cloud Telephony",
    items: [
      {
        question: "What is Cloud Telephony, and how does it work?",
        answer: "It's a phone system that runs over the internet instead of physical phone lines — calls are routed, recorded, and managed through software rather than hardware sitting in your office.",
      },
      {
        question: "Can I integrate cloud telephony with my CRM?",
        answer: "Yes — Zoho, Salesforce, and similar CRMs connect directly, so incoming calls surface the caller's existing record automatically.",
      },
      {
        question: "Is Cloud Telephony suitable for remote teams?",
        answer: "Yes, that's actually one of the strongest use cases — calls work identically whether an employee is in the office or working from home, on any device with an internet connection.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Cloud Telephony Journey Today",
    text: "Let our certified experts handle your Cloud Telephony implementation end-to-end.",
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
