/**
 * Service hub content for /cyber-security
 * Source: techbliss_v1/assets/data/services/cyber-security.json
 * Legacy canonical: https://techbliss.in/cyber-security.html
 * New canonical:    https://techbliss.in/cyber-security
 */
import type { LandingPageData } from "@/types/landing";

export const cyberSecurityData: LandingPageData = {
  meta: {
    title: "Cyber Security | TechBliss",
    canonical: "https://techbliss.in/cyber-security",
    ogImage: "assets/img/products/cyber-security.jpeg",
    ogTitle: "Cyber Security | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Cyber Security | TechBliss",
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
        name: "Cyber Security | TechBliss",
        url: "https://techbliss.in/cyber-security",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Why is Cyber Security important for my business?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most attacks target people, not just infrastructure — a convincing phishing email or a reused password is usually enough. Layered protection across email, endpoints, and account access closes the gaps a single tool can't cover on its own.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide Cyber Security solutions for cloud platforms?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — we configure security settings within Google Workspace, Microsoft 365, and similar platforms directly, since cloud account takeovers are one of the more common attack paths now.",
            },
          },
          {
            "@type": "Question",
            name: "Can you help with compliance and security audits?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, we run security posture assessments and identify gaps against relevant compliance standards, then prioritize fixes by actual risk rather than a generic checklist.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Cyber Security",
      href: "/cyber-security",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/cyber-security.jpeg",
    imageAlt: "Cyber Security - TechBliss",
    eyebrow: "Cyber Security by TechBliss",
    titleHtml: "Cyber Security",
    subheading: "TechBliss delivers end-to-end Cyber Security — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Cyber Security Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Comprehensive Protection",
        text: "Advanced security measures to protect against cyber threats and data breaches.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Cyber Support",
        text: "Expert assistance for security monitoring, threat mitigation, and IT protection.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Cyber Security?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Advanced Threat Protection",
        body: "Advanced Threat Protection – AI-driven security solutions to detect and mitigate risks",
      },
      {
        icon: "fas fa-cloud",
        title: "Data Encryption & Compliance",
        body: "Data Encryption & Compliance – Secure sensitive business data and meet industry standards",
      },
      {
        icon: "fas fa-sync",
        title: "Email & Network Security",
        body: "Email & Network Security – Protect corporate email and IT networks from phishing & malware",
      },
      {
        icon: "fas fa-users",
        title: "24/7 Monitoring",
        body: "24/7 Monitoring – Continuous security monitoring to prevent cyber attacks",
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
        text: "TechBliss handled our Cyber Security rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Cyber Security saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Cyber Security",
    items: [
      {
        question: "Why is Cyber Security important for my business?",
        answer: "Most attacks target people, not just infrastructure — a convincing phishing email or a reused password is usually enough. Layered protection across email, endpoints, and account access closes the gaps a single tool can't cover on its own.",
      },
      {
        question: "Do you provide Cyber Security solutions for cloud platforms?",
        answer: "Yes — we configure security settings within Google Workspace, Microsoft 365, and similar platforms directly, since cloud account takeovers are one of the more common attack paths now.",
      },
      {
        question: "Can you help with compliance and security audits?",
        answer: "Yes, we run security posture assessments and identify gaps against relevant compliance standards, then prioritize fixes by actual risk rather than a generic checklist.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Cyber Security Journey Today",
    text: "Let our certified experts handle your Cyber Security implementation end-to-end.",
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
