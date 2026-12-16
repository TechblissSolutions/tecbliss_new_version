/**
 * Service hub content for /internet-leased-line-solution
 * Source: techbliss_v1/assets/data/services/internet-leased-line-solution.json
 * Legacy canonical: https://techbliss.in/internet-leased-line-solution.html
 * New canonical:    https://techbliss.in/internet-leased-line-solution
 */
import type { LandingPageData } from "@/types/landing";

export const internetLeasedLineSolutionData: LandingPageData = {
  meta: {
    title: "Internet Leased Line Solution | TechBliss",
    description: "TechBliss offers reliable, high-speed Internet Lease Line (ILL) services with uninterrupted connectivity and secure data transfer.",
    canonical: "https://techbliss.in/internet-leased-line-solution",
    ogImage: "/assets/img/gallery/internate-lese-line.webp",
    ogTitle: "Internet Leased Line Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Internet Leased Line Solution | TechBliss",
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
        name: "Internet Leased Line Solution | TechBliss",
        url: "https://techbliss.in/internet-leased-line-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is an Internet Leased Line, and how is it different from broadband?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It's bandwidth dedicated solely to your business rather than shared across a neighborhood of subscribers — that's why speeds stay consistent instead of dropping during peak usage hours the way broadband does.",
            },
          },
          {
            "@type": "Question",
            name: "Is a leased line suitable for VoIP and video conferencing?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — the low, consistent latency is exactly what real-time applications like VoIP and video calls need, unlike shared connections where latency varies with network congestion.",
            },
          },
          {
            "@type": "Question",
            name: "Can I upgrade my leased line bandwidth as my business grows?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, bandwidth can be scaled up as usage grows, without needing to switch providers or renegotiate the whole connection from scratch.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Internet Leased Line",
      href: "/internet-leased-line-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "Regular broadband is shared with every other subscriber on the same line, which is why speeds dip during peak hours — a leased line is bandwidth dedicated entirely to your business, with symmetric upload and download speeds instead of the download-heavy asymmetry consumer plans are built around. It's the right call for businesses where an internet outage or slowdown directly costs money: video conferencing, cloud-hosted applications, or VoIP calls that can't tolerate lag.",
    "additionalInfo": "The SLA is the part worth reading carefully, not just the headline speed number — what uptime is actually guaranteed, and what happens if it's not met. We help businesses understand what they're actually signing up for rather than just comparing advertised speeds.",
    "keyFeatures": [
      "High-Speed Dedicated Internet with Symmetric Bandwidth",
      "Low-Latency Connectivity for Business Applications",
      "24/7 Network Monitoring & Technical Support",
      "Secure Encrypted Connections for Data Protection",
      "Scalable Bandwidth Plans for Growing Businesses"
    ]
  },
  hero: {
    image: "/assets/img/gallery/internate-lese-line.webp",
    imageAlt: "Internet Leased Line - TechBliss",
    eyebrow: "Internet Leased Line by TechBliss",
    titleHtml: "Internet Leased Line",
    subheading: "TechBliss delivers end-to-end Internet Leased Line — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Internet Leased Line Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Enterprise-Grade Connectivity",
        text: "Ensure seamless business operations with high-speed, dedicated internet access.",
      },
      {
        icon: "fas fa-headset",
        title: "Uninterrupted Performance",
        text: "Benefit from 99.9% uptime and low-latency performance for critical applications.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Internet Leased Line?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Dedicated Bandwidth",
        text: "Dedicated Bandwidth – No sharing, ensuring consistent speed and performance.",
      },
      {
        icon: "fas fa-cloud",
        title: "99.9% Uptime",
        text: "99.9% Uptime – Reliable connectivity with SLA-backed service agreements.",
      },
      {
        icon: "fas fa-sync",
        title: "Symmetric Speeds",
        text: "Symmetric Speeds – Equal upload and download speeds for efficient operations.",
      },
      {
        icon: "fas fa-users",
        title: "Low Latency",
        text: "Low Latency – Ideal for VoIP, video conferencing, and cloud applications.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Secure & Scalable",
        text: "Secure & Scalable – Encrypted connections with the ability to scale as needed.",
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
    title: "Frequently Asked Questions about Internet Leased Line",
    items: [
      {
        question: "What is an Internet Leased Line, and how is it different from broadband?",
        answer: "It's bandwidth dedicated solely to your business rather than shared across a neighborhood of subscribers — that's why speeds stay consistent instead of dropping during peak usage hours the way broadband does.",
      },
      {
        question: "Is a leased line suitable for VoIP and video conferencing?",
        answer: "Yes — the low, consistent latency is exactly what real-time applications like VoIP and video calls need, unlike shared connections where latency varies with network congestion.",
      },
      {
        question: "Can I upgrade my leased line bandwidth as my business grows?",
        answer: "Yes, bandwidth can be scaled up as usage grows, without needing to switch providers or renegotiate the whole connection from scratch.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Internet Leased Line Journey Today",
    text: "Let our certified experts handle your Internet Leased Line implementation end-to-end.",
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
