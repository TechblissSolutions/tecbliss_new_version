/**
 * Service hub content for /ai-agents-solution
 * Source: techbliss_v1/assets/data/services/ai-agents-solution.json
 * Legacy canonical: https://techbliss.in/ai-agents-solution.html
 * New canonical:    https://techbliss.in/ai-agents-solution
 */
import type { LandingPageData } from "@/types/landing";

export const aiAgentsSolutionData: LandingPageData = {
    meta: {
      title: "Ai Agents Solution | TechBliss",
      canonical: "https://techbliss.in/ai-agents-solution",
      ogImage: "assets/img/products/ai-agents.jpeg",
      ogTitle: "Ai Agents Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Ai Agents Solution",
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
          name: "Ai Agents Solution",
          url: "https://techbliss.in/ai-agents-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What industries can benefit from AI agents?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Any business with a repetitive, multi-step task that currently requires manual effort — the specific industry matters less than whether that kind of task actually exists in your workflow.",
              },
            },
            {
              "@type": "Question",
              name: "Can AI agents be customized for my business needs?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — the agent is built around the specific task and systems you need it to interact with, not a generic assistant retrofitted to your business.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide ongoing support and training for AI agents?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, including monitoring the agent's actions early on and adjusting its scope over time as it proves reliable on the tasks it's handling.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Ai Agents Solution",
        href: "/ai-agents-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Ai Agents Solution | TechBliss",
      body: "A   c",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Ai Agents Solution Services",
      items: [
        {
          icon: "cog",
          title: "AI & Machine Learning-Based Virtual Assistants",
          body: "AI & Machine Learning-Based Virtual Assistants",
        },
        {
          icon: "cog",
          title: "Automated Customer Support & Sales Assistance",
          body: "Automated Customer Support & Sales Assistance",
        },
        {
          icon: "cog",
          title: "AI-Driven Data Analysis & Insights",
          body: "AI-Driven Data Analysis & Insights",
        },
        {
          icon: "cog",
          title: "Integration with Business Software & Cloud Platforms",
          body: "Integration with Business Software & Cloud Platforms",
        },
        {
          icon: "cog",
          title: "24/7 Performance Monitoring & Optimization",
          body: "24/7 Performance Monitoring & Optimization",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Ai Agents Solution?",
      items: [
        {
          icon: "check",
          title: "24/7 Automation",
          body: "24/7 Automation – AI agents work round the clock to handle tasks efficiently",
        },
        {
          icon: "check",
          title: "Smart Decision-Making",
          body: "Smart Decision-Making – AI-driven insights for improved business operations",
        },
        {
          icon: "check",
          title: "Seamless Integration",
          body: "Seamless Integration – Connect AI agents with CRMs, ERPs, and communication platforms",
        },
        {
          icon: "check",
          title: "Personalized Customer Interactions",
          body: "Personalized Customer Interactions – AI adapts to user behavior and preferences",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What industries can benefit from AI agents?",
          answer: "Any business with a repetitive, multi-step task that currently requires manual effort — the specific industry matters less than whether that kind of task actually exists in your workflow.",
        },
        {
          question: "Can AI agents be customized for my business needs?",
          answer: "Yes — the agent is built around the specific task and systems you need it to interact with, not a generic assistant retrofitted to your business.",
        },
        {
          question: "Do you provide ongoing support and training for AI agents?",
          answer: "Yes, including monitoring the agent's actions early on and adjusting its scope over time as it proves reliable on the tasks it's handling.",
        },
      ],
    },
  };
