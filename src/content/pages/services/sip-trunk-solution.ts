/**
 * Service hub content for /sip-trunk-solution
 * Source: techbliss_v1/assets/data/services/sip-trunk-solution.json
 * Legacy canonical: https://techbliss.in/sip-trunk-solution.html
 * New canonical:    https://techbliss.in/sip-trunk-solution
 */
import type { LandingPageData } from "@/types/landing";

export const sipTrunkSolutionData: LandingPageData = {
  meta: {
    title: "Sip Trunk Solution | TechBliss",
    description: "Empower your business with TechBliss's SIP Trunking — high-quality VoIP, seamless PBX integration, and lower telephony costs.",
    canonical: "https://techbliss.in/sip-trunk-solution",
    ogImage: "/assets/img/gallery/sip-trunk.webp",
    ogTitle: "Sip Trunk Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Sip Trunk Solution | TechBliss",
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
        name: "Sip Trunk Solution | TechBliss",
        url: "https://techbliss.in/sip-trunk-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is SIP Trunking, and how does it work?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It connects an existing business phone system to the internet for making calls, replacing physical phone lines without requiring you to replace the phone system itself.",
            },
          },
          {
            "@type": "Question",
            name: "Can I integrate SIP Trunking with my existing PBX?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — that's the specific use case this service is built for, whether your PBX is on-premise or already cloud-hosted.",
            },
          },
          {
            "@type": "Question",
            name: "Is SIP Trunking secure for business communications?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, calls run over encrypted connections, and channel capacity is scoped to your actual call volume rather than left open-ended.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "SIP Trunk",
      href: "/sip-trunk-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "If your business already has a PBX system in place and just needs to stop paying for physical phone lines, SIP Trunking is the more targeted fix compared to replacing the whole phone system — it connects your existing PBX to the internet for calling, keeping the hardware and phone numbers you already have while cutting the ongoing line costs. It's the right call when the PBX itself still works fine and only the underlying connection needs modernizing.",
    "additionalInfo": "Channel capacity is scaled to actual concurrent call volume rather than sold as one fixed package — a business with occasional call spikes needs a different setup than one with steady, high call volume throughout the day, and pricing should reflect that difference.",
    "keyFeatures": [
      "Cloud-Based SIP Trunking with VoIP Support",
      "Seamless Integration with PBX & Unified Communications",
      "Call Routing, Load Balancing & Failover Support",
      "Secure & Encrypted Communications",
      "24/7 Monitoring & Technical Support"
    ]
  },
  hero: {
    image: "/assets/img/gallery/sip-trunk.webp",
    imageAlt: "SIP Trunk - TechBliss",
    eyebrow: "SIP Trunk by TechBliss",
    titleHtml: "SIP Trunk",
    subheading: "TechBliss delivers end-to-end SIP Trunk — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "SIP Trunk Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Scalable Communication",
        text: "Expand your voice channels instantly without additional hardware costs.",
      },
      {
        icon: "fas fa-headset",
        title: "Reliable & Secure Calls",
        text: "Ensure high availability and security with encrypted VoIP communications.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for SIP Trunk?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Cost Savings",
        text: "Cost Savings – Reduce telecom costs with cloud-based SIP Trunking.",
      },
      {
        icon: "fas fa-cloud",
        title: "Scalability",
        text: "Scalability – Add or remove channels as per your business needs.",
      },
      {
        icon: "fas fa-sync",
        title: "HD Voice Quality",
        text: "HD Voice Quality – Crystal-clear audio with VoIP-based calling.",
      },
      {
        icon: "fas fa-users",
        title: "PBX & CRM Integration",
        text: "PBX & CRM Integration – Seamlessly connect with your business tools.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Global Connectivity",
        text: "Global Connectivity – Make and receive calls from anywhere worldwide.",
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
    title: "Frequently Asked Questions about SIP Trunk",
    items: [
      {
        question: "What is SIP Trunking, and how does it work?",
        answer: "It connects an existing business phone system to the internet for making calls, replacing physical phone lines without requiring you to replace the phone system itself.",
      },
      {
        question: "Can I integrate SIP Trunking with my existing PBX?",
        answer: "Yes — that's the specific use case this service is built for, whether your PBX is on-premise or already cloud-hosted.",
      },
      {
        question: "Is SIP Trunking secure for business communications?",
        answer: "Yes, calls run over encrypted connections, and channel capacity is scoped to your actual call volume rather than left open-ended.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your SIP Trunk Journey Today",
    text: "Let our certified experts handle your SIP Trunk implementation end-to-end.",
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
