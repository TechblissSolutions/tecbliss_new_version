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
        label: "Ai Solution",
        href: "/ai-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "AI Services | Machine Learning &amp; Automation by TechBliss",
      body: "T h e",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Ai Solution Services",
      items: [
        {
          icon: "cog",
          title: "AI-Powered Chatbots & Virtual Assistants",
          body: "AI-Powered Chatbots & Virtual Assistants",
        },
        {
          icon: "cog",
          title: "Machine Learning & Predictive Analytics",
          body: "Machine Learning & Predictive Analytics",
        },
        {
          icon: "cog",
          title: "Natural Language Processing (NLP) & Speech Recognition",
          body: "Natural Language Processing (NLP) & Speech Recognition",
        },
        {
          icon: "cog",
          title: "AI Integration with CRM, ERP & SaaS Solutions",
          body: "AI Integration with CRM, ERP & SaaS Solutions",
        },
        {
          icon: "cog",
          title: "24/7 AI Monitoring & Support",
          body: "24/7 AI Monitoring & Support",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Ai Solution?",
      items: [
        {
          icon: "check",
          title: "Intelligent Automation",
          body: "Intelligent Automation – Automate repetitive tasks and streamline workflows",
        },
        {
          icon: "check",
          title: "Predictive Analytics",
          body: "Predictive Analytics – Gain business insights through AI-powered data analysis",
        },
        {
          icon: "check",
          title: "Enhanced Customer Experience",
          body: "Enhanced Customer Experience – Implement AI chatbots and virtual assistants",
        },
        {
          icon: "check",
          title: "Scalable AI Models",
          body: "Scalable AI Models – Tailored AI solutions that grow with your business",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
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
  };
