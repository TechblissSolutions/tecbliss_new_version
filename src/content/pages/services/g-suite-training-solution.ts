/**
 * Service hub content for /g-suite-training-solution
 * Source: techbliss_v1/assets/data/services/g-suite-training-solution.json
 * Legacy canonical: https://techbliss.in/g-suite-training-solution.html
 * New canonical:    https://techbliss.in/g-suite-training-solution
 */
import type { LandingPageData } from "@/types/landing";

export const gSuiteTrainingSolutionData: LandingPageData = {
    meta: {
      title: "G Suite Training Solution | TechBliss",
      canonical: "https://techbliss.in/g-suite-training-solution",
      ogImage: "assets/img/products/g-suite-training.jpeg",
      ogTitle: "G Suite Training Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "G Suite Training Solution",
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
          name: "G Suite Training Solution",
          url: "https://techbliss.in/g-suite-training-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What does the G-Suite training program cover?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The deeper features of Gmail, Drive, Docs, Sheets, and Meet that most self-taught users never find on their own — advanced formulas, workflow automation within Docs and Sheets, and Meet's less obvious controls.",
              },
            },
            {
              "@type": "Question",
              name: "Is the training suitable for beginners?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "This program assumes basic familiarity already exists — for teams brand new to Google Workspace, general onboarding under our Employee Training service is the better starting point.",
              },
            },
            {
              "@type": "Question",
              name: "Can the training be customized for our business needs?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, sessions are organized by department and role, since a sales team and an accounting team get value out of very different parts of the same toolset.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "G Suite Training Solution",
        href: "/g-suite-training-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "G Suite Training Solution | TechBliss",
      body: "G e n",
    },
    services: {
      eyebrow: "What We Offer",
      title: "G Suite Training Solution Services",
      items: [
        {
          icon: "cog",
          title: "Comprehensive Google Workspace Training",
          body: "Comprehensive Google Workspace Training – 60+ Modules",
        },
        {
          icon: "cog",
          title: "Gmail, Google Drive, Docs, Sheets, and Meet Training",
          body: "Gmail, Google Drive, Docs, Sheets, and Meet Training",
        },
        {
          icon: "cog",
          title: "Security & Compliance Best Practices",
          body: "Security & Compliance Best Practices",
        },
        {
          icon: "cog",
          title: "Customized Learning Paths for Different Roles",
          body: "Customized Learning Paths for Different Roles",
        },
        {
          icon: "cog",
          title: "24/7 Support & Assistance for Users",
          body: "24/7 Support & Assistance for Users",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for G Suite Training Solution?",
      items: [
        {
          icon: "check",
          title: "Boost Productivity",
          body: "Boost Productivity – Train employees to maximize Google Workspace tools.",
        },
        {
          icon: "check",
          title: "Customized Training",
          body: "Customized Training – Tailored sessions to fit your business needs.",
        },
        {
          icon: "check",
          title: "Enhanced Collaboration",
          body: "Enhanced Collaboration – Learn how to efficiently use Docs, Sheets, and Meet.",
        },
        {
          icon: "check",
          title: "Improved Security",
          body: "Improved Security – Train teams on Google Workspace security best practices.",
        },
        {
          icon: "check",
          title: "Flexible Learning",
          body: "Flexible Learning – Online, on-premise, and hybrid training options available.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What does the G-Suite training program cover?",
          answer: "The deeper features of Gmail, Drive, Docs, Sheets, and Meet that most self-taught users never find on their own — advanced formulas, workflow automation within Docs and Sheets, and Meet's less obvious controls.",
        },
        {
          question: "Is the training suitable for beginners?",
          answer: "This program assumes basic familiarity already exists — for teams brand new to Google Workspace, general onboarding under our Employee Training service is the better starting point.",
        },
        {
          question: "Can the training be customized for our business needs?",
          answer: "Yes, sessions are organized by department and role, since a sales team and an accounting team get value out of very different parts of the same toolset.",
        },
      ],
    },
  };
