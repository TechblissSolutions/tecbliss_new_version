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
    ogImage: "assets/img/products/ai-solution.jpeg",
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
  variant: "hub",
  hero: {
    image: "assets/img/products/ai-solution.jpeg",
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
        body: "Intelligent Automation – Automate repetitive tasks and streamline workflows",
      },
      {
        icon: "fas fa-cloud",
        title: "Predictive Analytics",
        body: "Predictive Analytics – Gain business insights through AI-powered data analysis",
      },
      {
        icon: "fas fa-sync",
        title: "Enhanced Customer Experience",
        body: "Enhanced Customer Experience – Implement AI chatbots and virtual assistants",
      },
      {
        icon: "fas fa-users",
        title: "Scalable AI Models",
        body: "Scalable AI Models – Tailored AI solutions that grow with your business",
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
        text: "TechBliss handled our AI Solution rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in AI Solution saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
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
