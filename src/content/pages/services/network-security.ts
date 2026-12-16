/**
 * Service hub content for /network-security
 * Source: techbliss_v1/assets/data/services/network-security.json
 * Legacy canonical: https://techbliss.in/network-security.html
 * New canonical:    https://techbliss.in/network-security
 */
import type { LandingPageData } from "@/types/landing";

export const networkSecurityData: LandingPageData = {
  meta: {
    title: "Network Security Solutions | TechBliss",
    description: "TechBliss offers enterprise-grade network security — firewall setup, intrusion prevention, VPN, endpoint security, and real-time monitoring.",
    canonical: "https://techbliss.in/network-security",
    keywords: "Network Security, Firewall, VPN, Endpoint Security, Intrusion Detection, DDoS Protection, Cyber Threat Prevention, Business IT Security, TechBliss Solutions",
    ogImage: "/assets/img/gallery/network-sequrity.png",
    ogTitle: "Network Security Solutions | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Network Security Solutions | TechBliss",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "TechBliss offers enterprise-grade network security — firewall setup, intrusion prevention, VPN, endpoint security, and real-time monitoring.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Network Security Solutions | TechBliss",
        url: "https://techbliss.in/network-security",
        description: "TechBliss offers enterprise-grade network security — firewall setup, intrusion prevention, VPN, endpoint security, and real-time monitoring.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Why is Network Security important for businesses?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It's the layer everything else runs on top of — even well-secured accounts and encrypted data are exposed if the underlying network lets an attacker move freely once they're in.",
            },
          },
          {
            "@type": "Question",
            name: "Can you secure remote access for employees?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — we set up VPN access paired with multi-factor authentication so remote connections are both reliable and properly authenticated, not just password-protected.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer real-time network monitoring services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, intrusion detection and traffic monitoring are configured to flag unusual activity, so a problem gets noticed early instead of during an after-the-fact investigation.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Network Security",
      href: "/network-security",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "This is the layer most businesses never look at until something goes wrong with it — the firewall rules, the office Wi-Fi that hasn't been re-configured since it was installed, the VPN that half the remote team can't reliably connect through. We configure firewalls and network segmentation so a compromised device in one part of the network can't freely reach everything else, set up intrusion detection to flag unusual traffic, and build VPN access that's actually reliable for remote and hybrid staff instead of the flaky connection most teams learn to work around.",
    "additionalInfo": "Network configurations drift — a firewall rule gets added for a one-off project and never removed, a guest Wi-Fi network ends up on the same segment as internal systems. Periodic review catches that drift before it becomes the gap an attacker finds first.",
    "keyFeatures": [
      "Firewall Deployment & Network Segmentation",
      "Intrusion Detection & Prevention Systems (IDS/IPS)",
      "Virtual Private Network (VPN) & Remote Access Security",
      "Endpoint Security & Secure Wi-Fi Configuration",
      "24/7 Network Monitoring & Threat Intelligence"
    ]
  },
  hero: {
    image: "/assets/img/gallery/network-sequrity.png",
    imageAlt: "Network Security - TechBliss",
    eyebrow: "Network Security by TechBliss",
    titleHtml: "Network Security",
    subheading: "TechBliss offers enterprise-grade network security — firewall setup, intrusion prevention, VPN, endpoint security, and real-time monitoring.",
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
    title: "Network Security Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Robust Network Protection",
        text: "Ensure business continuity with proactive threat detection and secure network infrastructure.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Network Security Support",
        text: "Get expert assistance to monitor, detect, and mitigate security threats in real-time.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Network Security?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Advanced Threat Protection",
        text: "Advanced Threat Protection – Detect and prevent cyber threats in real-time",
      },
      {
        icon: "fas fa-cloud",
        title: "Secure Remote Access",
        text: "Secure Remote Access – Implement VPNs and access controls for remote workforce security",
      },
      {
        icon: "fas fa-sync",
        title: "Firewall & Intrusion Prevention",
        text: "Firewall & Intrusion Prevention – Block unauthorized access and malicious attacks",
      },
      {
        icon: "fas fa-users",
        title: "Continuous Monitoring",
        text: "Continuous Monitoring – 24/7 network surveillance to prevent data breaches",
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
    title: "Frequently Asked Questions about Network Security",
    items: [
      {
        question: "Why is Network Security important for businesses?",
        answer: "It's the layer everything else runs on top of — even well-secured accounts and encrypted data are exposed if the underlying network lets an attacker move freely once they're in.",
      },
      {
        question: "Can you secure remote access for employees?",
        answer: "Yes — we set up VPN access paired with multi-factor authentication so remote connections are both reliable and properly authenticated, not just password-protected.",
      },
      {
        question: "Do you offer real-time network monitoring services?",
        answer: "Yes, intrusion detection and traffic monitoring are configured to flag unusual activity, so a problem gets noticed early instead of during an after-the-fact investigation.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Network Security Journey Today",
    text: "Let our certified experts handle your Network Security implementation end-to-end.",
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
