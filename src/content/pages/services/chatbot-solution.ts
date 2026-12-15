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
      canonical: "https://techbliss.in/chatbot-solution",
      ogImage: "assets/img/products/chatbot.jpeg",
      ogTitle: "Chatbot Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Chatbot Solution",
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
          name: "Chatbot Solution",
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
        label: "Chatbot Solution",
        href: "/chatbot-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Chatbot Solution | TechBliss",
      body: "A   s",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Chatbot Solution Services",
      items: [
        {
          icon: "cog",
          title: "AI & NLP-Based Chatbot Development",
          body: "AI & NLP-Based Chatbot Development",
        },
        {
          icon: "cog",
          title: "Website, WhatsApp, and Social Media Integration",
          body: "Website, WhatsApp, and Social Media Integration",
        },
        {
          icon: "cog",
          title: "Lead Generation & Customer Support Automation",
          body: "Lead Generation & Customer Support Automation",
        },
        {
          icon: "cog",
          title: "Multi-Language Support & Custom Responses",
          body: "Multi-Language Support & Custom Responses",
        },
        {
          icon: "cog",
          title: "24/7 Monitoring & Optimization",
          body: "24/7 Monitoring & Optimization",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Chatbot Solution?",
      items: [
        {
          icon: "check",
          title: "24/7 Customer Engagement",
          body: "24/7 Customer Engagement – Provide instant responses anytime",
        },
        {
          icon: "check",
          title: "Automation & Efficiency",
          body: "Automation & Efficiency – Reduce manual workload with AI-driven support",
        },
        {
          icon: "check",
          title: "Multi-Platform Integration",
          body: "Multi-Platform Integration – Deploy chatbots on websites, WhatsApp, Facebook, and more",
        },
        {
          icon: "check",
          title: "Personalized Interactions",
          body: "Personalized Interactions – AI-powered chatbots that adapt to user behavior",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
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
  };
