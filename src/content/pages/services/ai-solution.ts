/**
 * Service hub content for /ai-solution
 * Source: techbliss_v1/assets/data/services/ai-solution.json
 * Legacy canonical: https://techbliss.in/ai-solution.html
 * New canonical:    https://techbliss.in/ai-solution
 */
import type { LandingPageData } from "@/types/landing";

export const aiSolutionData: LandingPageData = {
  meta: {
    title: "AI Services | Machine Learning &amp; Automation by TechBliss",
    description: "Transform your business with AI services by TechBliss — machine learning, NLP, automation, and predictive analytics for smarter decisions.",
    canonical: "https://techbliss.in/ai-solution",
    keywords: "AI services, machine learning, NLP, AI automation, predictive analytics, chatbot development, AI integration, TechBliss AI solutions",
    ogImage: "/assets/img/gallery/ai-solution.png",
    ogTitle: "AI Solutions | Artificial Intelligence Services by TechBliss Solution",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "AI Solutions | Artificial Intelligence Services by TechBliss Solution",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "Transform your business with AI services by TechBliss — machine learning, NLP, automation, and predictive analytics for smarter decisions.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "AI Solutions | Artificial Intelligence Services by TechBliss Solution",
        url: "https://techbliss.in/ai-solution",
        description: "Transform your business with AI services by TechBliss — machine learning, NLP, automation, and predictive analytics for smarter decisions.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How can AI benefit my business?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The clearest wins are on repetitive, high-volume tasks — answering the same customer questions, compiling recurring reports — where automation frees up staff time rather than replacing judgment calls that still need a person.",
            },
          },
          {
            "@type": "Question",
            name: "Can AI be integrated with our existing IT infrastructure?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — automation is built to plug into whatever CRM, ERP, or SaaS tools you already use, rather than requiring a parallel system nobody else touches.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer AI development and customization?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, and we start by checking whether the underlying data is actually clean enough to train on — a chatbot or model built on inconsistent data won't perform well regardless of how it's built.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "AI Solution",
      href: "/ai-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    lastUpdated: "16 July 2026",
    "overview": "The useful AI projects are rarely the flashy ones — they're a support inbox that auto-drafts replies to the ten questions that come up every week, or a report that used to take someone half a day to compile now generated in minutes. We start by identifying which repetitive tasks in your business are actually worth automating (not every process is), then build that specific automation, chatbot, or predictive model rather than deploying generic AI tooling and hoping it finds a use.",
    "additionalInfo": "AI implementations that stall usually do so because the underlying data was never structured for it — a chatbot trained on inconsistent or outdated information isn't going to perform well no matter how good the model is. We address data quality as part of the project, not as someone else's problem discovered after launch. We're based in East Delhi and build AI automation for businesses across Delhi NCR, Ghaziabad, and Noida.",
    "keyFeatures": [
      "AI-Powered Chatbots & Virtual Assistants",
      "Machine Learning & Predictive Analytics",
      "Natural Language Processing (NLP) & Speech Recognition",
      "AI Integration with CRM, ERP & SaaS Solutions",
      "24/7 AI Monitoring & Support"
    ],
    "comparisonTable": {
      "headers": [
        "Automation type",
        "What it replaces",
        "Best for"
      ],
      "rows": [
        [
          "AI Chatbot",
          "Repeating the same answers to common customer questions manually",
          "Support teams fielding high volumes of similar queries"
        ],
        [
          "Predictive Analytics",
          "Manual spreadsheet analysis and gut-feel forecasting",
          "Businesses that want data-driven demand or churn forecasting"
        ],
        [
          "Workflow Automation",
          "Repetitive manual data entry between systems",
          "Teams re-typing the same information into multiple tools"
        ],
        [
          "AI Agents",
          "Multi-step manual tasks like lookups and follow-ups",
          "Businesses with a recurring task that spans several systems"
        ]
      ]
    }
  },
  hero: {
    image: "/assets/img/gallery/ai-solution.png",
    imageAlt: "AI Solution - TechBliss",
    eyebrow: "AI Solution by TechBliss",
    titleHtml: "AI Solution",
    subheading: "Transform your business with AI services by TechBliss — machine learning, NLP, automation, and predictive analytics for smarter decisions.",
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
    title: "AI Solution Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Smart Business Automation",
        text: "Optimize workflows with AI-powered automation for enhanced productivity.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 AI Support",
        text: "Expert assistance to manage and optimize AI-driven business solutions.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for AI Solution?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Intelligent Automation",
        text: "Intelligent Automation – Automate repetitive tasks and streamline workflows",
      },
      {
        icon: "fas fa-cloud",
        title: "Predictive Analytics",
        text: "Predictive Analytics – Gain business insights through AI-powered data analysis",
      },
      {
        icon: "fas fa-sync",
        title: "Enhanced Customer Experience",
        text: "Enhanced Customer Experience – Implement AI chatbots and virtual assistants",
      },
      {
        icon: "fas fa-users",
        title: "Scalable AI Models",
        text: "Scalable AI Models – Tailored AI solutions that grow with your business",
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
    title: "Frequently Asked Questions about AI Solution",
    items: [
      {
        question: "How can AI benefit my business?",
        answer: "The clearest wins are on repetitive, high-volume tasks — answering the same customer questions, compiling recurring reports — where automation frees up staff time rather than replacing judgment calls that still need a person.",
      },
      {
        question: "Can AI be integrated with our existing IT infrastructure?",
        answer: "Yes — automation is built to plug into whatever CRM, ERP, or SaaS tools you already use, rather than requiring a parallel system nobody else touches.",
      },
      {
        question: "Do you offer AI development and customization?",
        answer: "Yes, and we start by checking whether the underlying data is actually clean enough to train on — a chatbot or model built on inconsistent data won't perform well regardless of how it's built.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your AI Solution Journey Today",
    text: "Let our certified experts handle your AI Solution implementation end-to-end.",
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
