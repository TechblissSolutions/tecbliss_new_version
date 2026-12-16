/**
 * Service hub content for /branding-o-r-m
 * Source: techbliss_v1/assets/data/services/branding-o-r-m.json
 * Legacy canonical: https://techbliss.in/branding-o-r-m.html
 * New canonical:    https://techbliss.in/branding-o-r-m
 */
import type { LandingPageData } from "@/types/landing";

export const brandingORMData: LandingPageData = {
  meta: {
    title: "Branding O R M | TechBliss",
    description: "Establish a strong brand identity with TechBliss — logo design, brand strategy, visual identity, and complete branding solutions.",
    canonical: "https://techbliss.in/branding-o-r-m",
    ogImage: "/assets/img/gallery/work.png",
    ogTitle: "Branding O R M | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Branding O R M | TechBliss",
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
        name: "Branding O R M | TechBliss",
        url: "https://techbliss.in/branding-o-r-m",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Why is Online Reputation Management (ORM) important?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most customers check reviews before making a decision — an unaddressed negative review sitting at the top of search results costs more business than the original complaint did.",
            },
          },
          {
            "@type": "Question",
            name: "How can branding improve my business growth?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A consistent, well-defined brand identity makes a business more memorable and trustworthy at first glance, which matters most when a prospective customer is comparing you against competitors.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide crisis management for negative reviews?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, including monitoring for new negative mentions and drafting professional responses quickly, since how fast and how well a business responds matters as much as the response itself.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Branding & Online Reputation Management (ORM)",
      href: "/branding-o-r-m",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "Branding is what you build proactively; reputation management is what protects it when something goes wrong — a bad review left unanswered, a customer complaint that goes viral, a competitor spreading misinformation. We handle both sides: developing a coherent brand identity from the start, and monitoring mentions and reviews afterward so a problem gets a response within hours, not discovered weeks later when it's already done damage.",
    "additionalInfo": "Responding to a negative review well often does more for trust than the review itself does harm — a thoughtful, professional reply signals a business that takes feedback seriously, which prospective customers reading reviews notice as much as the complaint itself.",
    "keyFeatures": [
      "Brand Strategy & Positioning",
      "Logo Design & Brand Identity Development",
      "Social Media Reputation Management",
      "Online Review & Feedback Monitoring",
      "Crisis Management & Damage Control"
    ]
  },
  hero: {
    image: "/assets/img/gallery/work.png",
    imageAlt: "Branding & Online Reputation Management (ORM) - TechBliss",
    eyebrow: "Branding & Online Reputation Management (ORM) by TechBliss",
    titleHtml: "Build Your Brand Shine Bright",
    subheading: "TechBliss delivers end-to-end Branding & Online Reputation Management (ORM) — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Branding & Online Reputation Management (ORM) Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Brand Visibility Enhancement",
        text: "Strengthen brand recognition through strategic branding and reputation management.",
      },
      {
        icon: "fas fa-headset",
        title: "Trust & Credibility Building",
        text: "Manage online conversations to maintain a positive brand perception and customer trust.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Branding & Online Reputation Management (ORM)?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Strong Brand Identity",
        text: "Strong Brand Identity – Develop a recognizable and impactful brand presence.",
      },
      {
        icon: "fas fa-cloud",
        title: "Reputation Protection",
        text: "Reputation Protection – Proactively manage online reviews and feedback.",
      },
      {
        icon: "fas fa-sync",
        title: "Crisis Management",
        text: "Crisis Management – Address negative publicity and protect brand image.",
      },
      {
        icon: "fas fa-users",
        title: "Increased Customer Trust",
        text: "Increased Customer Trust – Build credibility with a positive online reputation.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Multi-Platform Monitoring",
        text: "Multi-Platform Monitoring – Track brand mentions across social media and search engines.",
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
    title: "Frequently Asked Questions about Branding & Online Reputation Management (ORM)",
    items: [
      {
        question: "Why is Online Reputation Management (ORM) important?",
        answer: "Most customers check reviews before making a decision — an unaddressed negative review sitting at the top of search results costs more business than the original complaint did.",
      },
      {
        question: "How can branding improve my business growth?",
        answer: "A consistent, well-defined brand identity makes a business more memorable and trustworthy at first glance, which matters most when a prospective customer is comparing you against competitors.",
      },
      {
        question: "Do you provide crisis management for negative reviews?",
        answer: "Yes, including monitoring for new negative mentions and drafting professional responses quickly, since how fast and how well a business responds matters as much as the response itself.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Branding & Online Reputation Management (ORM) Journey Today",
    text: "Let our certified experts handle your Branding & Online Reputation Management (ORM) implementation end-to-end.",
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
