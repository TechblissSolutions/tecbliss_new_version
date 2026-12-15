/**
 * Service hub content for /mpls-solution
 * Source: techbliss_v1/assets/data/services/mpls-solution.json
 * Legacy canonical: https://techbliss.in/mpls-solution.html
 * New canonical:    https://techbliss.in/mpls-solution
 */
import type { LandingPageData } from "@/types/landing";

export const mplsSolutionData: LandingPageData = {
  meta: {
    title: "Mpls Solution | TechBliss",
    canonical: "https://techbliss.in/mpls-solution",
    ogImage: "assets/img/products/mpls.jpeg",
    ogTitle: "Mpls Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Mpls Solution | TechBliss",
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
        name: "Mpls Solution | TechBliss",
        url: "https://techbliss.in/mpls-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is MPLS, and how does it improve network performance?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It's a private network architecture connecting multiple business locations with traffic prioritization built in, so critical applications like VoIP get priority over less time-sensitive data transfers.",
            },
          },
          {
            "@type": "Question",
            name: "Is MPLS suitable for cloud and VoIP applications?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — the low, consistent latency and QoS prioritization are exactly what real-time applications like VoIP and video conferencing benefit from most.",
            },
          },
          {
            "@type": "Question",
            name: "Can MPLS support multiple branch offices?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, that's the core use case — connecting several locations into one private network is where MPLS makes more sense than managing individual point-to-point connections.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "MPLS (Multiprotocol Label Switching)",
      href: "/mpls-solution",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/mpls.jpeg",
    imageAlt: "MPLS (Multiprotocol Label Switching) - TechBliss",
    eyebrow: "MPLS (Multiprotocol Label Switching) by TechBliss",
    titleHtml: "MPLS (Multiprotocol Label Switching)",
    subheading: "TechBliss delivers end-to-end MPLS (Multiprotocol Label Switching) — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "MPLS (Multiprotocol Label Switching) Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Enterprise-Grade Networking",
        text: "Ensure reliable, secure, and high-speed data transfer for your business operations.",
      },
      {
        icon: "fas fa-headset",
        title: "Optimized Performance",
        text: "Prioritize critical applications with intelligent traffic routing and QoS.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for MPLS (Multiprotocol Label Switching)?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "High-Speed & Low Latency",
        body: "High-Speed & Low Latency – Ensure fast and uninterrupted connectivity.",
      },
      {
        icon: "fas fa-cloud",
        title: "Enhanced Security",
        body: "Enhanced Security – Private network architecture for secure data transfer.",
      },
      {
        icon: "fas fa-sync",
        title: "Seamless Multi-Site Connectivity",
        body: "Seamless Multi-Site Connectivity – Connect branch offices with a reliable WAN.",
      },
      {
        icon: "fas fa-users",
        title: "Optimized Traffic Routing",
        body: "Optimized Traffic Routing – Prioritize critical applications like VoIP and cloud services.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Scalability",
        body: "Scalability – Expand network infrastructure as your business grows.",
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
        text: "TechBliss handled our MPLS (Multiprotocol Label Switching) rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in MPLS (Multiprotocol Label Switching) saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about MPLS (Multiprotocol Label Switching)",
    items: [
      {
        question: "What is MPLS, and how does it improve network performance?",
        answer: "It's a private network architecture connecting multiple business locations with traffic prioritization built in, so critical applications like VoIP get priority over less time-sensitive data transfers.",
      },
      {
        question: "Is MPLS suitable for cloud and VoIP applications?",
        answer: "Yes — the low, consistent latency and QoS prioritization are exactly what real-time applications like VoIP and video conferencing benefit from most.",
      },
      {
        question: "Can MPLS support multiple branch offices?",
        answer: "Yes, that's the core use case — connecting several locations into one private network is where MPLS makes more sense than managing individual point-to-point connections.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your MPLS (Multiprotocol Label Switching) Journey Today",
    text: "Let our certified experts handle your MPLS (Multiprotocol Label Switching) implementation end-to-end.",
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
