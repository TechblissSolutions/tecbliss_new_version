/**
 * Service hub content for /chatbot-solution
 * Source: techbliss_v1/assets/data/services/chatbot-solution.json
 * Legacy canonical: https://techbliss.in/chatbot-solution.html
 * New canonical:    https://techbliss.in/chatbot-solution
 */
import type { LandingPageData } from "@/types/landing";

export const chatbotSolutionData: LandingPageData = {
  meta: {
    title: "Chatbot Solution | TechBliss",
    description: "TechBliss builds AI-powered chatbots that automate responses and improve engagement, integrating with your website and messaging platforms.",
    canonical: "https://techbliss.in/chatbot-solution",
    ogImage: "/assets/img/gallery/chatbot.jpg",
    ogTitle: "Chatbot Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Chatbot Solution | TechBliss",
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
        name: "Chatbot Solution | TechBliss",
        url: "https://techbliss.in/chatbot-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What platforms can your chatbot be integrated with?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Website, WhatsApp, Facebook Messenger, and Instagram — deployed on whichever channels your customers actually use to reach you, not all of them by default.",
            },
          },
          {
            "@type": "Question",
            name: "Can the chatbot handle complex queries?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It's trained specifically on your common questions and workflows, and hands off to a human the moment a query goes beyond that — we don't try to make it pretend to handle everything.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide chatbot customization?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, both the conversation flow and the tone are built around your specific business and brand voice, not a generic script with your logo added.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Chatbot",
      href: "/chatbot-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "A support team answering the same handful of questions dozens of times a day — order status, business hours, how to book an appointment — is spending time on repetition instead of the conversations that actually need a person. We build chatbots trained specifically on your business's common questions, deployed on your website, WhatsApp, or Facebook, with a clear handoff to a human the moment a question goes beyond what the bot can confidently answer.",
    "additionalInfo": "A chatbot that pretends to understand everything and gives wrong answers does more damage to customer trust than no chatbot at all. We'd rather build one that knows its limits and escalates cleanly, since a bad automated answer costs more goodwill than a slightly slower human one.",
    "keyFeatures": [
      "AI & NLP-Based Chatbot Development",
      "Website, WhatsApp, and Social Media Integration",
      "Lead Generation & Customer Support Automation",
      "Multi-Language Support & Custom Responses",
      "24/7 Monitoring & Optimization"
    ]
  },
  hero: {
    image: "/assets/img/gallery/chatbot.jpg",
    imageAlt: "Chatbot - TechBliss",
    eyebrow: "Chatbot by TechBliss",
    titleHtml: "Chatbot",
    subheading: "TechBliss delivers end-to-end Chatbot — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Chatbot Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "AI-Powered Assistance",
        text: "Enhance customer experience with smart, interactive chatbots.",
      },
      {
        icon: "fas fa-headset",
        title: "Seamless Integration",
        text: "Deploy across multiple platforms for a unified customer experience.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Chatbot?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "24/7 Customer Engagement",
        text: "24/7 Customer Engagement – Provide instant responses anytime",
      },
      {
        icon: "fas fa-cloud",
        title: "Automation & Efficiency",
        text: "Automation & Efficiency – Reduce manual workload with AI-driven support",
      },
      {
        icon: "fas fa-sync",
        title: "Multi-Platform Integration",
        text: "Multi-Platform Integration – Deploy chatbots on websites, WhatsApp, Facebook, and more",
      },
      {
        icon: "fas fa-users",
        title: "Personalized Interactions",
        text: "Personalized Interactions – AI-powered chatbots that adapt to user behavior",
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
    title: "Frequently Asked Questions about Chatbot",
    items: [
      {
        question: "What platforms can your chatbot be integrated with?",
        answer: "Website, WhatsApp, Facebook Messenger, and Instagram — deployed on whichever channels your customers actually use to reach you, not all of them by default.",
      },
      {
        question: "Can the chatbot handle complex queries?",
        answer: "It's trained specifically on your common questions and workflows, and hands off to a human the moment a query goes beyond that — we don't try to make it pretend to handle everything.",
      },
      {
        question: "Do you provide chatbot customization?",
        answer: "Yes, both the conversation flow and the tone are built around your specific business and brand voice, not a generic script with your logo added.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Chatbot Journey Today",
    text: "Let our certified experts handle your Chatbot implementation end-to-end.",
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
