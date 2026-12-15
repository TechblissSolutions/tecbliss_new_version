/**
 * Service hub content for /zoho-mail
 * Source: techbliss_v1/assets/data/services/zoho-mail.json
 * Legacy canonical: https://techbliss.in/zoho-mail.html
 * New canonical:    https://techbliss.in/zoho-mail
 */
import type { LandingPageData } from "@/types/landing";

export const zohoMailData: LandingPageData = {
  meta: {
    title: "Zoho Mail Solutions | TechBliss",
    description: "Secure your business communication with Zoho Mail. TechBliss offers domain setup, data migration, and email security for professional email.",
    canonical: "https://techbliss.in/zoho-mail",
    keywords: "Zoho Mail, Business Email, Zoho Mail Setup, Zoho Migration, Zoho Mail Security, Zoho Workplace, TechBliss Solutions, Corporate Email, Email Hosting, Zoho Mail Training",
    ogImage: "assets/img/products/zoho-mail.jpeg",
    ogTitle: "Zoho Mail Solutions | Business Email Setup & Migration - TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Zoho Mail Solutions | Business Email Setup & Migration - TechBliss",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "Secure your business communication with Zoho Mail. TechBliss offers domain setup, data migration, and email security for professional email.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Zoho Mail Solutions | Business Email Setup & Migration - TechBliss",
        url: "https://techbliss.in/zoho-mail",
        description: "Secure your business communication with Zoho Mail. TechBliss offers domain setup, data migration, and email security for professional email.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How is Zoho Mail different from other email services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Unlike ad-supported free email, Zoho Mail runs on a paid, ad-free model built specifically for business use — custom domains, admin-level control over mailboxes, and native integration with the rest of Zoho Workplace instead of relying on third-party add-ons.",
            },
          },
          {
            "@type": "Question",
            name: "Can you migrate our existing emails to Zoho Mail?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — we migrate existing mail, contacts, and folder structure from your current provider, and confirm mail delivery is working correctly before considering the switch complete.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer technical support for Zoho Mail?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, our team is reachable for mailbox setup, delivery troubleshooting, and admin panel configuration after the initial rollout.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Zoho Mail",
      href: "/zoho-mail",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/zoho-mail.jpeg",
    imageAlt: "Zoho Mail - TechBliss",
    eyebrow: "Zoho Mail by TechBliss",
    titleHtml: "Zoho Mail",
    subheading: "Secure your business communication with Zoho Mail. TechBliss offers domain setup, data migration, and email security for professional email.",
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
    title: "Zoho Mail Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Secure & Reliable",
        text: "Enjoy encrypted and ad-free email hosting for business communication.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Technical Support",
        text: "Expert assistance for setup, troubleshooting, and Zoho Mail management.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Zoho Mail?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Ad-Free Email",
        body: "Ad-Free Email – Secure, encrypted, and professional email experience",
      },
      {
        icon: "fas fa-cloud",
        title: "Seamless Collaboration",
        body: "Seamless Collaboration – Integrated with Zoho Workplace apps for productivity",
      },
      {
        icon: "fas fa-sync",
        title: "Advanced Security",
        body: "Advanced Security – Two-factor authentication, encryption, and anti-spam filters",
      },
      {
        icon: "fas fa-users",
        title: "Mobile & Web Access",
        body: "Mobile & Web Access – Work from any device with a cloud-based interface",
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
        text: "TechBliss handled our Zoho Mail rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Zoho Mail saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Zoho Mail",
    items: [
      {
        question: "How is Zoho Mail different from other email services?",
        answer: "Unlike ad-supported free email, Zoho Mail runs on a paid, ad-free model built specifically for business use — custom domains, admin-level control over mailboxes, and native integration with the rest of Zoho Workplace instead of relying on third-party add-ons.",
      },
      {
        question: "Can you migrate our existing emails to Zoho Mail?",
        answer: "Yes — we migrate existing mail, contacts, and folder structure from your current provider, and confirm mail delivery is working correctly before considering the switch complete.",
      },
      {
        question: "Do you offer technical support for Zoho Mail?",
        answer: "Yes, our team is reachable for mailbox setup, delivery troubleshooting, and admin panel configuration after the initial rollout.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Zoho Mail Journey Today",
    text: "Let our certified experts handle your Zoho Mail implementation end-to-end.",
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
