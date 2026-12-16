/**
 * Service hub content for /lead-generation-solution
 * Source: techbliss_v1/assets/data/services/lead-generation-solution.json
 * Legacy canonical: https://techbliss.in/lead-generation-solution.html
 * New canonical:    https://techbliss.in/lead-generation-solution
 */
import type { LandingPageData } from "@/types/landing";

export const leadGenerationSolutionData: LandingPageData = {
  meta: {
    title: "Lead Generation Solution | TechBliss",
    description: "TechBliss offers AI-powered lead generation using SEO, paid ads, social media, and email campaigns to drive high-quality leads and business growth.",
    canonical: "https://techbliss.in/lead-generation-solution",
    ogImage: "/assets/img/gallery/lead-gen.jpg",
    ogTitle: "Lead Generation Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Lead Generation Solution | TechBliss",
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
        name: "Lead Generation Solution | TechBliss",
        url: "https://techbliss.in/lead-generation-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How does TechBliss generate leads for businesses?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Through landing pages, targeted campaigns, and lead scoring that qualifies contacts as they come in — the emphasis is on lead quality reaching sales, not just raw volume hitting a spreadsheet.",
            },
          },
          {
            "@type": "Question",
            name: "Can you help with B2B and B2C lead generation?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, though the approach differs significantly — B2B lead generation is usually slower and more qualification-heavy, while B2C leans more on volume and speed to follow-up.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide CRM integration for lead management?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — leads flow directly into Zoho, HubSpot, Salesforce, or whichever CRM you already use, scored and routed so sales knows which contacts to prioritize first.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Lead Generation",
      href: "/lead-generation-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "Generating leads is easy if quality doesn't matter — the harder problem is building a pipeline of people who actually fit your business and are worth a salesperson's time to follow up with. We build the full path: landing pages designed to qualify visitors as they convert, lead scoring so sales knows which contacts to prioritize, and automated follow-up sequences that keep a lead warm until they're ready to talk to a person, rather than treating volume alone as the goal.",
    "additionalInfo": "The handoff between marketing and sales is where a lot of lead generation effort gets wasted — a qualified lead sitting in a CRM for a week before anyone follows up. We connect the lead flow directly into your CRM with scoring and alerts, so a hot lead gets attention while they're still actively interested.",
    "keyFeatures": [
      "AI-Powered Lead Scoring & Segmentation",
      "Google Ads & Social Media Lead Campaigns",
      "Landing Page Optimization for Higher Conversions",
      "Email & WhatsApp Marketing for Personalized Outreach",
      "CRM Integration & Automated Follow-Ups"
    ]
  },
  hero: {
    image: "/assets/img/gallery/lead-gen.jpg",
    imageAlt: "Lead Generation - TechBliss",
    eyebrow: "Lead Generation by TechBliss",
    titleHtml: "Lead Generation",
    subheading: "TechBliss delivers end-to-end Lead Generation — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Lead Generation Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Scalable Growth",
        text: "Generate consistent, high-quality leads to fuel your business expansion.",
      },
      {
        icon: "fas fa-headset",
        title: "Optimized Conversion",
        text: "Leverage AI-driven insights to improve lead conversion rates and maximize ROI.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Lead Generation?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "AI-Driven Lead Targeting",
        text: "AI-Driven Lead Targeting – Identify and engage potential customers with precision.",
      },
      {
        icon: "fas fa-cloud",
        title: "Multi-Channel Lead Generation",
        text: "Multi-Channel Lead Generation – Capture leads through SEO, PPC, social media, and email marketing.",
      },
      {
        icon: "fas fa-sync",
        title: "Automated Lead Nurturing",
        text: "Automated Lead Nurturing – Convert prospects into customers with AI-powered workflows.",
      },
      {
        icon: "fas fa-users",
        title: "High-Quality Lead Acquisition",
        text: "High-Quality Lead Acquisition – Focus on highly engaged leads that boost conversion rates.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Data-Backed Strategies",
        text: "Data-Backed Strategies – Optimize campaigns with real-time analytics and performance tracking.",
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
    title: "Frequently Asked Questions about Lead Generation",
    items: [
      {
        question: "How does TechBliss generate leads for businesses?",
        answer: "Through landing pages, targeted campaigns, and lead scoring that qualifies contacts as they come in — the emphasis is on lead quality reaching sales, not just raw volume hitting a spreadsheet.",
      },
      {
        question: "Can you help with B2B and B2C lead generation?",
        answer: "Yes, though the approach differs significantly — B2B lead generation is usually slower and more qualification-heavy, while B2C leans more on volume and speed to follow-up.",
      },
      {
        question: "Do you provide CRM integration for lead management?",
        answer: "Yes — leads flow directly into Zoho, HubSpot, Salesforce, or whichever CRM you already use, scored and routed so sales knows which contacts to prioritize first.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Lead Generation Journey Today",
    text: "Let our certified experts handle your Lead Generation implementation end-to-end.",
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
